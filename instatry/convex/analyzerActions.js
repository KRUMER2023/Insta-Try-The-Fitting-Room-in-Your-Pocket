"use node";

import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AI_CONFIG, resolveApiKey } from "./aiConfig";

/**
 * Sanitizes and validates the raw JSON response from Gemini into the expected OutfitAnalysis schema.
 */
function sanitizeAnalysisResult(rawJson) {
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

  // 1. Score: clamped 0-100 (supports score, outfit_score, overall_score, outfitScore)
  let rawScore =
    parsed.score ??
    parsed.outfit_score ??
    parsed.outfitScore ??
    parsed.overall_score ??
    75;
  let score = typeof rawScore === "number" ? Math.round(rawScore) : parseInt(rawScore, 10) || 75;
  score = Math.max(0, Math.min(100, score));

  // 2. Style: string representation
  let style = "Casual";
  const rawStyle = parsed.style ?? parsed.style_classification ?? parsed.styleClassification;
  if (typeof rawStyle === "string" && rawStyle.trim()) {
    style = rawStyle.trim();
  } else if (rawStyle && typeof rawStyle === "object") {
    const primary = rawStyle.primary_style || rawStyle.primaryStyle || rawStyle.primary || "Casual";
    const secondary = rawStyle.secondary_style || rawStyle.secondaryStyle || rawStyle.secondary || "";
    style = secondary ? `${primary} / ${secondary}` : primary;
  }

  // 3. Colors: array of string names
  let colors = [];
  const rawColors =
    parsed.colors ??
    parsed.color_analysis?.main_colors ??
    parsed.color_analysis?.dominant_colors ??
    parsed.colorAnalysis?.mainColors ??
    parsed.color_analysis;
  if (Array.isArray(rawColors)) {
    colors = rawColors.map((c) => (typeof c === "string" ? c : String(c.name || c))).filter(Boolean);
  } else if (typeof rawColors === "string") {
    colors = [rawColors];
  }
  if (colors.length === 0) colors = ["Neutral"];

  // 4. Clothing Items: array of { name, category?, color?, description? }
  let clothingItems = [];
  const rawItems = parsed.clothingItems ?? parsed.clothing_items ?? parsed.clothingItemsList ?? parsed.items;
  if (Array.isArray(rawItems)) {
    clothingItems = rawItems.map((item) => {
      if (typeof item === "string") {
        return { name: item.trim() };
      }
      return {
        name: String(item.name || item.item || item.type || "Item"),
        category: item.category ? String(item.category) : undefined,
        color: item.color ? String(item.color) : undefined,
        description: item.description ? String(item.description) : undefined,
      };
    });
  }
  if (clothingItems.length === 0) {
    clothingItems = [{ name: "Outfit" }];
  }

  // 5. Strengths: array of strings
  let strengths = [];
  const rawStrengths = parsed.strengths ?? parsed.key_strengths ?? parsed.keyStrengths;
  if (Array.isArray(rawStrengths)) {
    strengths = rawStrengths.map(String).filter(Boolean);
  }
  if (strengths.length === 0) {
    strengths = ["Cohesive overall styling"];
  }

  // 6. Improvements: array of strings
  let improvements = [];
  const rawImprovements = parsed.improvements ?? parsed.areas_for_improvement ?? parsed.areasForImprovement;
  if (Array.isArray(rawImprovements)) {
    improvements = rawImprovements.map(String).filter(Boolean);
  }
  if (improvements.length === 0) {
    improvements = ["Consider adding subtle accessories for visual interest"];
  }

  // 7. Occasions: array of strings
  let occasions = [];
  const rawOccasions =
    parsed.occasions ??
    parsed.occasion_suitability ??
    parsed.occasionSuitability ??
    parsed.suitable_occasions;
  if (Array.isArray(rawOccasions)) {
    occasions = rawOccasions.map(String).filter(Boolean);
  }
  if (occasions.length === 0) {
    occasions = ["Casual outing", "Everyday wear"];
  }

  // 8. Suggestions: array of strings
  let suggestions = [];
  const rawSuggestions =
    parsed.suggestions ??
    parsed.styling_suggestions ??
    parsed.stylingSuggestions ??
    parsed.recommendations;
  if (Array.isArray(rawSuggestions)) {
    suggestions = rawSuggestions.map(String).filter(Boolean);
  }
  if (suggestions.length === 0) {
    suggestions = ["Experiment with layered textures to elevate the look"];
  }

  return {
    score,
    style,
    colors,
    clothingItems,
    strengths,
    improvements,
    occasions,
    suggestions,
  };
}

/**
 * Action: Executes the Google Gemini 3.1 Flash-Lite AI Outfit Analyzer pipeline.
 * Runs in Convex Node.js environment ("use node").
 */
export const analyzeOutfit = action({
  args: {
    storageId: v.id("_storage"),
  },
  handler: async (ctx, args) => {
    let reservation = null;

    try {
      // 1. Atomic Quota Reservation: verify user quota before external Gemini call
      reservation = await ctx.runMutation(api.usage.reserveUsage, {
        feature: "analyzer",
      });

      // 2. Fetch image blob from Convex Storage
      const imageBlob = await ctx.storage.get(args.storageId);
      if (!imageBlob) {
        throw new Error("Failed to retrieve uploaded image from Convex Storage.");
      }

      // 3. Convert image blob to Base64 in Node runtime
      const imageBuffer = await imageBlob.arrayBuffer().then((ab) => Buffer.from(ab));
      const imageBase64 = imageBuffer.toString("base64");
      const mimeType = imageBlob.type || "image/jpeg";

      // 4. Resolve Analyzer configuration from canonical AI_CONFIG
      const analyzerConfig = AI_CONFIG.features.analyzer;
      const geminiApiKey = resolveApiKey(analyzerConfig);

      if (!geminiApiKey) {
        throw new Error(
          `${analyzerConfig.apiKeyEnv} is not configured on the server. Please check your environment variables.`
        );
      }

      // 5. Initialize Google Generative AI SDK client
      const genAI = new GoogleGenerativeAI(geminiApiKey);

      const model = genAI.getGenerativeModel({
        model: analyzerConfig.model,
        generationConfig: analyzerConfig.generationConfig,
      });

      const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType,
        },
      };

      // 6. Execute Gemini Generation with canonical prompt & image
      const apiResult = await model.generateContent([
        analyzerConfig.prompt,
        imagePart,
      ]);

      const response = await apiResult.response;
      const textOutput = response.text();

      if (!textOutput || !textOutput.trim()) {
        const blockReason = response?.candidates?.[0]?.finishReason || "No analysis text returned";
        throw new Error(`Gemini did not return analysis data (${blockReason}). Please try again with a clearer image.`);
      }

      // 7. Parse & Validate structured JSON
      const validatedResult = sanitizeAnalysisResult(textOutput);

      // 8. Commit validated analysis to Convex database
      const analysisId = await ctx.runMutation(api.outfitAnalyses.saveAnalysisResult, {
        image: args.storageId,
        result: validatedResult,
      });

      // 9. Finalize / Consume usage reservation
      if (reservation?.reservationId) {
        await ctx.runMutation(api.usage.consumeReservation, {
          reservationId: reservation.reservationId,
        });
      }

      // 10. Resolve public image URL for immediate frontend display
      const imageUrl = await ctx.storage.getUrl(args.storageId);

      return {
        success: true,
        analysisId,
        result: validatedResult,
        imageUrl,
      };
    } catch (err) {
      console.error("AI Outfit Analyzer action error:", err);

      // Rollback reservation so user is not penalized for failures
      if (reservation?.reservationId) {
        try {
          await ctx.runMutation(api.usage.rollbackReservation, {
            reservationId: reservation.reservationId,
          });
        } catch (rollbackErr) {
          console.error("Failed to rollback usage reservation:", rollbackErr);
        }
      }

      let errorMessage = "AI Outfit Analysis failed. Please try again.";
      if (err instanceof Error) {
        if (err.message.includes("429") || err.message.includes("Quota exceeded") || err.message.includes("rate-limits")) {
          errorMessage = "Gemini API Quota Exceeded (Rate Limit). Please retry in a moment.";
        } else if (err.message.includes("Usage limit reached") || err.message.includes("Usage limit exceeded")) {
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
 * Action: Executes the Analyzer pipeline specifically for Assistant Analyze mode.
 *
 * Reuses the EXACT same Analyzer Gemini model, generationConfig, prompt, and sanitizer.
 * Accepts an optional user prompt that provides additional direction to the analysis.
 * Stores the analysis in `outfitAnalyses` and persists the chat exchange (with `analysisId`)
 * in the user's Assistant conversation.
 */
export const analyzeOutfitForAssistant = action({
  args: {
    storageId: v.id("_storage"),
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

      // 3. Centralized Quota Reservation for "analyzer" feature
      reservation = await ctx.runMutation(api.usage.reserveUsage, {
        feature: "analyzer",
      });

      // 4. Fetch image blob from Convex Storage
      const imageBlob = await ctx.storage.get(args.storageId);
      if (!imageBlob) {
        throw new Error("Failed to retrieve uploaded outfit image from storage.");
      }

      // 5. Convert image blob to Base64 in Node runtime
      const imageBuffer = await imageBlob.arrayBuffer().then((ab) => Buffer.from(ab));
      const imageBase64 = imageBuffer.toString("base64");
      const mimeType = imageBlob.type || "image/jpeg";

      // 6. Resolve Analyzer configuration from canonical AI_CONFIG
      const analyzerConfig = AI_CONFIG.features.analyzer;
      const geminiApiKey = resolveApiKey(analyzerConfig);

      if (!geminiApiKey) {
        throw new Error(
          `${analyzerConfig.apiKeyEnv} is not configured on the server. Please check your environment variables.`
        );
      }

      // 7. Compose Analyzer Prompt + Optional User Direction
      let promptText = analyzerConfig.prompt;
      const trimmedUserPrompt = (args.userPrompt || "").trim();
      if (trimmedUserPrompt) {
        promptText += `\n\n==================================================\nADDITIONAL USER ANALYSIS DIRECTION:\n"${trimmedUserPrompt}"\nFocus especially on addressing this specific request in your assessment while strictly maintaining the required structured JSON output schema.\n==================================================`;
      }

      // 8. Execute Gemini with Analyzer config & prompt
      const genAI = new GoogleGenerativeAI(geminiApiKey);
      const model = genAI.getGenerativeModel({
        model: analyzerConfig.model,
        generationConfig: analyzerConfig.generationConfig,
      });

      const imagePart = {
        inlineData: {
          data: imageBase64,
          mimeType,
        },
      };

      const apiResult = await model.generateContent([
        promptText,
        imagePart,
      ]);

      const response = await apiResult.response;
      const textOutput = response.text();

      if (!textOutput || !textOutput.trim()) {
        const blockReason = response?.candidates?.[0]?.finishReason || "No analysis text returned";
        throw new Error(`Gemini did not return analysis data (${blockReason}). Please try again with a clearer image.`);
      }

      // 9. Parse & Validate structured JSON using existing sanitizer
      const validatedResult = sanitizeAnalysisResult(textOutput);

      // 10. Commit validated analysis to outfitAnalyses table
      const analysisId = await ctx.runMutation(api.outfitAnalyses.saveAnalysisResult, {
        image: args.storageId,
        result: validatedResult,
      });

      // 11. Persist Chat Exchange in Assistant Conversation with analysisId
      const userDisplayContent = trimmedUserPrompt || "Analyze this outfit";
      const persistResult = await ctx.runMutation(
        api.assistant.persistChatExchange,
        {
          requestId: args.requestId,
          userContent: userDisplayContent,
          storageId: args.storageId,
          assistantContent: "Here is your outfit analysis:",
          analysisId,
        }
      );

      // 12. Finalize / Consume usage reservation for "analyzer"
      if (reservation?.reservationId) {
        await ctx.runMutation(api.usage.consumeReservation, {
          reservationId: reservation.reservationId,
        });
      }

      // 13. Milestone Check for Summaries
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

      const imageUrl = await ctx.storage.getUrl(args.storageId);

      return {
        success: true,
        analysisId,
        result: validatedResult,
        imageUrl,
      };
    } catch (err) {
      console.error("Assistant Analyze mode action error:", err);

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
          console.error("Failed to delete uncommitted storage image:", cleanupErr);
        }
      }

      let errorMessage = "I couldn't analyze that image. Please try again.";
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
