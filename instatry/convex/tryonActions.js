"use node";

import { v } from "convex/values";
import { action } from "./_generated/server";
import { api } from "./_generated/api";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { AI_CONFIG, resolveApiKey } from "./aiConfig";

/**
 * Extracts base64 image data from Gemini candidate response across all supported payload formats.
 */
function extractBase64Image(response) {
  const candidate = response?.candidates?.[0];
  if (!candidate) return null;

  const parts = candidate?.content?.parts || [];

  for (const part of parts) {
    // 1. Direct inline data part
    if (part.inlineData?.data) {
      return {
        base64: part.inlineData.data,
        mimeType: part.inlineData.mimeType || "image/png",
      };
    }

    // 2. Data URL / Raw Base64 string in text fallback
    if (part.text && typeof part.text === "string") {
      const trimmed = part.text.trim();
      const dataUrlMatch = trimmed.match(/^data:(image\/[a-zA-Z+]+);base64,(.+)$/);
      if (dataUrlMatch) {
        return {
          mimeType: dataUrlMatch[1],
          base64: dataUrlMatch[2],
        };
      }
      if (trimmed.length > 500 && /^[A-Za-z0-9+/=]+$/.test(trimmed)) {
        return {
          mimeType: "image/png",
          base64: trimmed,
        };
      }
    }
  }

  // 3. Vertex AI style predictions fallback
  if (Array.isArray(response?.predictions) && response.predictions[0]?.bytesBase64Encoded) {
    return {
      mimeType: "image/png",
      base64: response.predictions[0].bytesBase64Encoded,
    };
  }

  return null;
}

/**
 * Action: Executes the Google Gemini Flash Image Try-On pipeline.
 * Runs in Convex Node.js environment ("use node").
 *
 * Model, prompt, generation config, and API key environment references are
 * dynamically resolved from canonical AI_CONFIG.
 */
export const generateResult = action({
  args: {
    tryOnId: v.id("tryOns"),
  },
  handler: async (ctx, args) => {
    let reservation = null;

    try {
      // 1. Fetch try-on record details
      const tryOn = await ctx.runQuery(api.tryOns.getTryOn, {
        tryOnId: args.tryOnId,
      });

      if (!tryOn) {
        throw new Error("Try-On record not found or unauthorized.");
      }

      // 2. Atomic Quota Reservation: check and reserve quota before external AI call
      reservation = await ctx.runMutation(api.usage.reserveUsage, {
        feature: "tryOn",
      });

      // 3. Fetch both images in parallel from Convex Storage
      const [personBlob, garmentBlob] = await Promise.all([
        ctx.storage.get(tryOn.personImage),
        ctx.storage.get(tryOn.garmentImage),
      ]);

      if (!personBlob || !garmentBlob) {
        throw new Error("Failed to retrieve source images from Convex Storage.");
      }

      // 4. Convert image buffers to Base64 in Node runtime
      const [personBuffer, garmentBuffer] = await Promise.all([
        personBlob.arrayBuffer().then((ab) => Buffer.from(ab)),
        garmentBlob.arrayBuffer().then((ab) => Buffer.from(ab)),
      ]);

      const personBase64 = personBuffer.toString("base64");
      const garmentBase64 = garmentBuffer.toString("base64");

      // 5. Resolve Try-On configuration from canonical AI_CONFIG
      const tryOnConfig = AI_CONFIG.features.tryOn;
      const geminiApiKey = resolveApiKey(tryOnConfig);

      if (!geminiApiKey) {
        throw new Error(
          `${tryOnConfig.apiKeyEnv} is not configured on the server. Please check your environment variables.`
        );
      }

      // 6. Initialize Google Generative AI SDK client using central config
      const genAI = new GoogleGenerativeAI(geminiApiKey);

      const model = genAI.getGenerativeModel({
        model: tryOnConfig.model,
        generationConfig: tryOnConfig.generationConfig,
      });

      const userImagePart = {
        inlineData: {
          data: personBase64,
          mimeType: personBlob.type || "image/jpeg",
        },
      };

      const garmentImagePart = {
        inlineData: {
          data: garmentBase64,
          mimeType: garmentBlob.type || "image/jpeg",
        },
      };

      // 7. Execute Gemini Generation with centralized prompt & multimodal inputs
      const apiResult = await model.generateContent([
        tryOnConfig.prompt,
        userImagePart,
        garmentImagePart,
      ]);

      const response = await apiResult.response;

      // 8. Universal Response Parsing
      const extractedImage = extractBase64Image(response);

      if (!extractedImage || !extractedImage.base64) {
        const blockReason = response?.candidates?.[0]?.finishReason || "No image generated";
        throw new Error(
          `Gemini did not return image data (${blockReason}). Please verify your input images and retry.`
        );
      }

      // 9. Store generated output image in Convex Storage
      const outputBuffer = Buffer.from(extractedImage.base64, "base64");
      const outputBlob = new Blob([outputBuffer], {
        type: extractedImage.mimeType || "image/png",
      });

      const outputStorageId = await ctx.storage.store(outputBlob);

      // 10. Commit status: "completed" to database
      await ctx.runMutation(api.tryOns.updateTryOnStatus, {
        tryOnId: args.tryOnId,
        status: "completed",
        resultImage: outputStorageId,
      });

      // 11. Finalize / Consume the usage reservation idempotently
      if (reservation?.reservationId) {
        await ctx.runMutation(api.usage.consumeReservation, {
          reservationId: reservation.reservationId,
        });
      }

      return {
        success: true,
        tryOnId: args.tryOnId,
        outputStorageId,
      };
    } catch (err) {
      console.error("Virtual Try-On generation error:", err);

      // Rollback reservation so user is not penalized for system/API errors
      if (reservation?.reservationId) {
        try {
          await ctx.runMutation(api.usage.rollbackReservation, {
            reservationId: reservation.reservationId,
          });
        } catch (rollbackErr) {
          console.error("Failed to rollback usage reservation:", rollbackErr);
        }
      }

      let errorMessage = "Virtual Try-On generation failed.";
      if (err instanceof Error) {
        if (err.message.includes("429") || err.message.includes("Quota exceeded") || err.message.includes("rate-limits")) {
          errorMessage = "Gemini API Quota Exceeded (Rate Limit). Please check your Gemini API plan / billing or retry in a minute.";
        } else if (err.message.includes("is not configured on the server")) {
          errorMessage = err.message;
        } else if (err.message.includes("Usage limit reached") || err.message.includes("Usage limit exceeded")) {
          errorMessage = err.message;
        } else {
          errorMessage = err.message;
        }
      }

      // Mark TryOn record as failed with the clear error reason
      await ctx.runMutation(api.tryOns.updateTryOnStatus, {
        tryOnId: args.tryOnId,
        status: "failed",
        error: errorMessage,
      });

      return {
        success: false,
        error: errorMessage,
      };
    }
  },
});
