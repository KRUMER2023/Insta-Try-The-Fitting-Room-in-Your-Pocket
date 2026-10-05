"use node";

import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AI_CONFIG, resolveApiKey } from "./aiConfig";

/**
 * Sanitizes and validates the raw JSON response from Gemini into the expected Recommendation array schema.
 */
function sanitizeRecommendationResult(rawJson) {
  let parsed;
  if (typeof rawJson === "string") {
    // Strip any unexpected markdown code fence wrappers if present
    const cleaned = rawJson
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```\s*$/i, "")
      .trim();
    parsed = JSON.parse(cleaned);
  } else {
    parsed = rawJson;
  }

  // Handle either an array directly or an object containing recommendations/results list
  let rawList = [];
  if (Array.isArray(parsed)) {
    rawList = parsed;
  } else if (parsed && typeof parsed === "object") {
    if (Array.isArray(parsed.recommendations)) {
      rawList = parsed.recommendations;
    } else if (Array.isArray(parsed.results)) {
      rawList = parsed.results;
    } else if (Array.isArray(parsed.looks)) {
      rawList = parsed.looks;
    } else if (Array.isArray(parsed.outfits)) {
      rawList = parsed.outfits;
    } else {
      rawList = [parsed];
    }
  }

  if (rawList.length === 0) {
    rawList = [{}];
  }

  const sanitized = rawList.map((rec, index) => {
    const title =
      (typeof rec.title === "string" && rec.title.trim()) ||
      (typeof rec.name === "string" && rec.name.trim()) ||
      `Recommended Look ${index + 1}`;

    const description =
      (typeof rec.description === "string" && rec.description.trim()) ||
      (typeof rec.overview === "string" && rec.overview.trim()) ||
      "Curated outfit recommendation tailored to your preferences.";

    // Items
    let items = [];
    const rawItems =
      rec.items || rec.clothingItems || rec.pieces || rec.garments;
    if (Array.isArray(rawItems)) {
      items = rawItems.map((item) => {
        if (typeof item === "string") {
          return { name: item.trim() };
        }
        return {
          name: String(item.name || item.item || item.title || "Garment piece"),
          category: item.category ? String(item.category) : undefined,
          color: item.color ? String(item.color) : undefined,
          description: item.description ? String(item.description) : undefined,
        };
      });
    }
    if (items.length === 0) {
      items = [{ name: "Curated Outfit Piece" }];
    }

    // Styling Tips
    let stylingTips = [];
    const rawTips =
      rec.stylingTips || rec.tips || rec.styling_tips || rec.suggestions;
    if (Array.isArray(rawTips)) {
      stylingTips = rawTips.map(String).filter(Boolean);
    } else if (typeof rawTips === "string" && rawTips.trim()) {
      stylingTips = [rawTips.trim()];
    }
    if (stylingTips.length === 0) {
      stylingTips = ["Pair with confident posture and clean accessories."];
    }

    // Suitable For
    let suitableFor = [];
    const rawOccasions =
      rec.suitableFor || rec.occasions || rec.suitable_for || rec.events;
    if (Array.isArray(rawOccasions)) {
      suitableFor = rawOccasions.map(String).filter(Boolean);
    } else if (typeof rawOccasions === "string" && rawOccasions.trim()) {
      suitableFor = [rawOccasions.trim()];
    }
    if (suitableFor.length === 0) {
      suitableFor = ["Casual Outing", "Smart Everyday"];
    }

    return {
      title,
      description,
      items,
      stylingTips,
      suitableFor,
    };
  });

  return sanitized;
}

/**
 * Action: Executes the Recommendation pipeline specifically for Assistant Recommend mode.
 *
 * Uses AI_CONFIG.features.recommendations.
 * Supports:
 *   - Case A: Prompt only
 *   - Case B: Image only
 *   - Case C: Image + prompt
 *
 * Persists recommendation in `recommendations` and the chat exchange (with `recommendationId`)
 * in the user's Assistant conversation.
 */
export const recommendOutfitForAssistant = action({
  args: {
    storageId: v.optional(v.id("_storage")),
    userPrompt: v.optional(v.string()),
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

      // 3. Centralized Quota Reservation for "recommendations" feature
      reservation = await ctx.runMutation(api.usage.reserveUsage, {
        feature: "recommendations",
      });

      // 4. Resolve Image if attached
      let imagePart = null;
      let imageBlob = null;
      if (args.storageId) {
        imageBlob = await ctx.storage.get(args.storageId);
        if (!imageBlob) {
          throw new Error("Failed to retrieve uploaded image from storage.");
        }

        const imageBuffer = await imageBlob
          .arrayBuffer()
          .then((ab) => Buffer.from(ab));
        const imageBase64 = imageBuffer.toString("base64");
        const mimeType = imageBlob.type || "image/jpeg";

        imagePart = {
          inlineData: {
            data: imageBase64,
            mimeType,
          },
        };
      }

      // 5. Resolve Recommendation configuration from canonical AI_CONFIG
      const recConfig = AI_CONFIG.features.recommendations;
      const geminiApiKey = resolveApiKey(recConfig);

      if (!geminiApiKey) {
        throw new Error(
          `${recConfig.apiKeyEnv} is not configured on the server. Please check your environment variables.`
        );
      }

      // 6. Compose Recommendation System Prompt & Output Schema
      let promptText = `${recConfig.prompt}

==================================================
OUTPUT FORMAT INSTRUCTIONS:
==================================================
You MUST return a valid JSON array of 1 to 3 curated outfit recommendations.
Each recommendation object MUST follow this schema strictly:
[
  {
    "title": "Title of the look (e.g. Polished Business Casual)",
    "description": "Comprehensive explanation of why this outfit works and how it complements the user's styling goals.",
    "items": [
      {
        "name": "Item name (e.g. Charcoal Wool Trousers)",
        "category": "top | bottom | footwear | outerwear | accessory",
        "color": "Color name",
        "description": "Brief description of silhouette, texture, or fit"
      }
    ],
    "stylingTips": [
      "Actionable tip on layering, tucking, or accessorizing",
      "Proportion and color coordination advice"
    ],
    "suitableFor": [
      "Target occasion 1 (e.g. Business Meeting)",
      "Target occasion 2 (e.g. Professional Interview)"
    ]
  }
]

RULES:
- Return ONLY the raw JSON array.
- No markdown wrappers, no commentary outside the JSON array.`;

      const trimmedUserPrompt = (args.userPrompt || "").trim();
      if (trimmedUserPrompt) {
        promptText += `\n\n==================================================\nUSER REQUEST / OCCASION & STYLING DIRECTION:\n"${trimmedUserPrompt}"\nTailor your recommendations specifically to address this request while strictly maintaining the required JSON schema.\n==================================================`;
      }

      if (args.storageId) {
        promptText += `\n\n==================================================\nREFERENCE IMAGE ATTACHED:\nAnalyze the outfit in the attached image and recommend cohesive upgrades, matching pieces, or elevated outfit combinations built around or complementing this style.\n==================================================`;
      }

      // 7. Execute Gemini
      const genAI = new GoogleGenerativeAI(geminiApiKey);
      const model = genAI.getGenerativeModel({
        model: recConfig.model,
        generationConfig: recConfig.generationConfig,
      });

      const contents = imagePart ? [promptText, imagePart] : [promptText];
      const apiResult = await model.generateContent(contents);

      const response = await apiResult.response;
      const textOutput = response.text();

      if (!textOutput || !textOutput.trim()) {
        const blockReason =
          response?.candidates?.[0]?.finishReason || "No recommendation text returned";
        throw new Error(
          `Gemini did not return recommendation data (${blockReason}). Please try again with a clearer request.`
        );
      }

      // 8. Parse & Validate structured JSON
      const validatedResult = sanitizeRecommendationResult(textOutput);

      // 9. Commit validated recommendation to recommendations table
      const recommendationId = await ctx.runMutation(
        api.recommendations.saveRecommendationResult,
        {
          input: {
            additionalContext: trimmedUserPrompt || undefined,
            image: args.storageId || undefined,
          },
          result: validatedResult,
        }
      );

      // 10. Persist User & Assistant Messages in the active conversation
      const userDisplayContent =
        trimmedUserPrompt ||
        (args.storageId
          ? "Recommend outfits based on this reference photo."
          : "Recommend an outfit.");

      const persistResult = await ctx.runMutation(
        api.assistant.persistChatExchange,
        {
          requestId: args.requestId,
          userContent: userDisplayContent,
          storageId: args.storageId,
          assistantContent: "Here are your personalized outfit recommendations:",
          recommendationId,
        }
      );

      // 11. Finalize / Consume usage reservation for "recommendations"
      if (reservation?.reservationId) {
        await ctx.runMutation(api.usage.consumeReservation, {
          reservationId: reservation.reservationId,
        });
      }

      // 12. Milestone Check for Summaries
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

      let imageUrl = null;
      if (args.storageId) {
        imageUrl = await ctx.storage.getUrl(args.storageId);
      }

      return {
        success: true,
        recommendationId,
        result: validatedResult,
        imageUrl,
      };
    } catch (err) {
      console.error("Assistant Recommend mode action error:", err);

      // Rollback reservation
      if (reservation?.reservationId) {
        try {
          await ctx.runMutation(api.usage.rollbackReservation, {
            reservationId: reservation.reservationId,
          });
        } catch (rollbackErr) {
          console.error("Failed to rollback usage reservation:", rollbackErr);
        }
      }

      // Mark request failed
      try {
        await ctx.runMutation(api.assistant.markRequestFailed, {
          requestId: args.requestId,
        });
      } catch (failedErr) {
        console.error("Failed to mark request as failed:", failedErr);
      }

      // Clean up uncommitted storage image on failure
      if (args.storageId) {
        try {
          await ctx.storage.delete(args.storageId);
        } catch (cleanupErr) {
          console.error(
            "Failed to delete uncommitted storage image:",
            cleanupErr
          );
        }
      }

      let errorMessage =
        "I couldn't generate recommendations for that. Please try again.";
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
