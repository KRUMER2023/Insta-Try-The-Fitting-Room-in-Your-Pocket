"use node";

import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AI_CONFIG, resolveApiKey } from "./aiConfig";

/**
 * Action: Main Assistant Chat Pipeline.
 *
 * Executes:
 *   1. Identity verification
 *   2. Request claim and single-active-request lock
 *   3. Atomic usage quota reservation
 *   4. Bounded Context assembly (summaries + recent raw messages)
 *   5. Multimodal image preparation (if image attached)
 *   6. Gemini 3.1 Flash-Lite execution with specialized fashion prompt
 *   7. Atomic database persistence mutation (conversation + user message + assistant response + completion)
 *   8. Usage reservation consumption
 *   9. Asynchronous 30-message summary scheduling
 *
 * Terminal Failure Path:
 *   - Rolls back usage reservation
 *   - Marks request failed
 *   - Deletes uncommitted temporary storage images
 *   - Returns safe, user-friendly error message
 */
export const sendMessage = action({
  args: {
    content: v.string(),
    storageId: v.optional(v.id("_storage")),
    requestId: v.string(),
  },
  handler: async (ctx, args) => {
    let reservation = null;

    try {
      // 1. Strict Server-Side Authentication
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        throw new Error("Unauthenticated: valid Clerk session required.");
      }

      // 2. Request Idempotency & Active Generation Check
      const claimResult = await ctx.runMutation(api.assistant.claimRequest, {
        requestId: args.requestId,
      });

      if (claimResult.isCompleted) {
        return {
          success: true,
          message: claimResult.responseContent,
        };
      }

      // 3. Centralized Quota Reservation
      reservation = await ctx.runMutation(api.usage.reserveUsage, {
        feature: "assistant",
      });

      // 4. Retrieve Bounded Context
      const context = await ctx.runQuery(api.assistant.getConversationContext, {});

      // 5. Formulate System Instruction with Bounded Summaries
      const assistantConfig = AI_CONFIG.features.assistant;
      let systemInstruction = assistantConfig.prompt;

      if (context.summaries && context.summaries.length > 0) {
        const summarySections = context.summaries
          .map(
            (s, idx) =>
              `[Summary #${idx + 1} (Messages ${s.messageStart}-${s.messageEnd})]:\n${s.summary}`
          )
          .join("\n\n");

        systemInstruction += `\n\n=== USER FASHION PROFILE & PAST CONVERSATION SUMMARY ===\n${summarySections}`;
      }

      // 6. Build Multi-Turn History Payload for Gemini
      const contents = [];

      // Add recent raw messages
      if (context.recentMessages && context.recentMessages.length > 0) {
        for (const msg of context.recentMessages) {
          contents.push({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }],
          });
        }
      }

      // 7. Prepare Current User Turn (with optional multimodal image)
      const currentParts = [];

      if (args.storageId) {
        const imageBlob = await ctx.storage.get(args.storageId);
        if (!imageBlob) {
          throw new Error("Failed to retrieve attached image from storage.");
        }

        const imageBuffer = await imageBlob
          .arrayBuffer()
          .then((ab) => Buffer.from(ab));
        const imageBase64 = imageBuffer.toString("base64");
        const mimeType = imageBlob.type || "image/jpeg";

        currentParts.push({
          inlineData: {
            data: imageBase64,
            mimeType,
          },
        });
      }

      currentParts.push({ text: args.content });

      contents.push({
        role: "user",
        parts: currentParts,
      });

      // 8. Resolve Gemini API Key & Execute
      const geminiApiKey = resolveApiKey(assistantConfig);
      if (!geminiApiKey) {
        throw new Error(
          `${assistantConfig.apiKeyEnv} is not configured on the server. Please check your environment variables.`
        );
      }

      const genAI = new GoogleGenerativeAI(geminiApiKey);
      const model = genAI.getGenerativeModel({
        model: assistantConfig.model,
        systemInstruction,
        generationConfig: assistantConfig.generationConfig,
      });

      const apiResult = await model.generateContent({
        contents,
      });

      const response = await apiResult.response;
      const assistantText = response.text();

      if (!assistantText || !assistantText.trim()) {
        const blockReason =
          response?.candidates?.[0]?.finishReason || "No response text";
        throw new Error(`Gemini did not return response text (${blockReason}).`);
      }

      const cleanAssistantMessage = assistantText.trim();

      // 9. Atomic Persistence Mutation (writes conversation + messages + request completion in 1 transaction)
      const persistResult = await ctx.runMutation(
        api.assistant.persistChatExchange,
        {
          requestId: args.requestId,
          userContent: args.content,
          storageId: args.storageId,
          assistantContent: cleanAssistantMessage,
        }
      );

      // 10. Finalize Usage Reservation Idempotently
      if (reservation?.reservationId) {
        await ctx.runMutation(api.usage.consumeReservation, {
          reservationId: reservation.reservationId,
        });
      }

      // 11. Milestone Check: Asynchronously schedule 30-message summary
      if (persistResult.newMessageCount % 30 === 0) {
        const messageStart = persistResult.newMessageCount - 29;
        const messageEnd = persistResult.newMessageCount;

        await ctx.scheduler.runAfter(
          0,
          api.assistantActions.generateSummaryAction,
          {
            conversationId: persistResult.conversationId,
            messageStart,
            messageEnd,
          }
        );
      }

      return {
        success: true,
        message: cleanAssistantMessage,
      };
    } catch (err) {
      console.error("Fashion Assistant action error:", err);

      // Terminal Failure Step A: Rollback quota reservation
      if (reservation?.reservationId) {
        try {
          await ctx.runMutation(api.usage.rollbackReservation, {
            reservationId: reservation.reservationId,
          });
        } catch (rollbackErr) {
          console.error("Failed to rollback usage reservation:", rollbackErr);
        }
      }

      // Terminal Failure Step B: Mark request as failed
      try {
        await ctx.runMutation(api.assistant.markRequestFailed, {
          requestId: args.requestId,
        });
      } catch (failedErr) {
        console.error("Failed to mark request as failed:", failedErr);
      }

      // Terminal Failure Step C: Clean up uncommitted storage image
      if (args.storageId) {
        try {
          await ctx.storage.delete(args.storageId);
        } catch (cleanupErr) {
          console.error("Failed to delete uncommitted storage image:", cleanupErr);
        }
      }

      // Format clean, user-friendly error string
      let errorMessage = "Fashion Assistant request failed. Please try again.";
      if (err instanceof Error) {
        if (
          err.message.includes("429") ||
          err.message.includes("Quota exceeded") ||
          err.message.includes("rate-limits")
        ) {
          errorMessage =
            "Gemini API Quota Exceeded. Please retry in a moment.";
        } else if (
          err.message.includes("Usage limit reached") ||
          err.message.includes("Usage limit exceeded")
        ) {
          errorMessage = err.message;
        } else if (
          err.message.includes("Another generation is currently in progress")
        ) {
          errorMessage = err.message;
        } else if (err.message.includes("is not configured on the server")) {
          errorMessage = err.message;
        } else {
          errorMessage = err.message;
        }
      }

      return {
        success: false,
        error: errorMessage,
      };
    }
  },
});

/**
 * Action: Background Asynchronous 30-Message Summary Generation.
 * Internal AI operation that does NOT consume user-facing assistant quota.
 */
export const generateSummaryAction = action({
  args: {
    conversationId: v.id("conversations"),
    messageStart: v.number(),
    messageEnd: v.number(),
  },
  handler: async (ctx, args) => {
    try {
      // 1. Authentication & Ownership Verification
      const identity = await ctx.auth.getUserIdentity();
      if (!identity) {
        return { success: false, message: "Unauthenticated" };
      }

      // 2. Retrieve messages for the specified 30-message chunk
      const messages = await ctx.runQuery(
        api.assistant.getMessagesForSummary,
        {
          conversationId: args.conversationId,
          messageStart: args.messageStart,
          messageEnd: args.messageEnd,
        }
      );

      if (!messages || messages.length === 0) {
        return { success: false, message: "No messages found for summary chunk." };
      }

      const dialogue = messages
        .map(
          (m) => `${m.role === "assistant" ? "Assistant" : "User"}: ${m.content}`
        )
        .join("\n");

      // 3. Resolve API Key & Initialize Gemini
      const assistantConfig = AI_CONFIG.features.assistant;
      const geminiApiKey = resolveApiKey(assistantConfig);
      if (!geminiApiKey) return { success: false, message: "Missing API key" };

      const genAI = new GoogleGenerativeAI(geminiApiKey);
      const model = genAI.getGenerativeModel({
        model: assistantConfig.model,
        systemInstruction: assistantConfig.summaryPrompt,
      });

      const result = await model.generateContent([
        `Please summarize the fashion preferences and context from this dialogue block:\n\n${dialogue}`,
      ]);

      const response = await result.response;
      const summaryText = response.text()?.trim();

      if (!summaryText) {
        return { success: false, message: "Empty summary returned" };
      }

      // 4. Idempotently Save Summary
      await ctx.runMutation(api.assistant.saveSummaryIdempotent, {
        conversationId: args.conversationId,
        messageStart: args.messageStart,
        messageEnd: args.messageEnd,
        summary: summaryText,
      });

      return { success: true };
    } catch (err) {
      console.error("Background summary generation error:", err);
      return { success: false, error: String(err) };
    }
  },
});
