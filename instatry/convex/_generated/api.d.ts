/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as admin from "../admin.js";
import type * as aiConfig from "../aiConfig.js";
import type * as analyzerActions from "../analyzerActions.js";
import type * as assistant from "../assistant.js";
import type * as assistantActions from "../assistantActions.js";
import type * as outfitAnalyses from "../outfitAnalyses.js";
import type * as recommendationActions from "../recommendationActions.js";
import type * as recommendations from "../recommendations.js";
import type * as tryOns from "../tryOns.js";
import type * as tryonActions from "../tryonActions.js";
import type * as usage from "../usage.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  admin: typeof admin;
  aiConfig: typeof aiConfig;
  analyzerActions: typeof analyzerActions;
  assistant: typeof assistant;
  assistantActions: typeof assistantActions;
  outfitAnalyses: typeof outfitAnalyses;
  recommendationActions: typeof recommendationActions;
  recommendations: typeof recommendations;
  tryOns: typeof tryOns;
  tryonActions: typeof tryonActions;
  usage: typeof usage;
  users: typeof users;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
