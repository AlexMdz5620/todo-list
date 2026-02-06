/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as _utils_withUser from "../_utils/withUser.js";
import type * as functions_auth from "../functions/auth.js";
import type * as functions_plans from "../functions/plans.js";
import type * as functions_stripe from "../functions/stripe.js";
import type * as functions_todo from "../functions/todo.js";
import type * as functions_user from "../functions/user.js";
import type * as http from "../http.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  "_utils/withUser": typeof _utils_withUser;
  "functions/auth": typeof functions_auth;
  "functions/plans": typeof functions_plans;
  "functions/stripe": typeof functions_stripe;
  "functions/todo": typeof functions_todo;
  "functions/user": typeof functions_user;
  http: typeof http;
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
