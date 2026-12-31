import { db } from "@/db";
import * as schema from "@/db/schema";
import { APIError } from "better-auth/api";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { admin } from "better-auth/plugins";
import { betterAuth } from "better-auth";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

/**
 * Off unless switched on, because nothing checks who owns an email address:
 * anyone who knew one from ADMIN_EMAILS could register it.
 */
export const signUpAllowed = process.env.ALLOW_SIGN_UP === "true";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema,
  }),
  user: {
    modelName: "users",
    additionalFields: {
      role: {
        type: ["user", "admin"],
        defaultValue: "user",
        required: false,
        input: false,
      },
    },
  },
  trustedOrigins: [APP_URL],
  baseURL: APP_URL,

  emailAndPassword: {
    enabled: true,
    disableSignUp: !signUpAllowed,
    autoSignIn: true,
  },

  plugins: [admin(), nextCookies()],
  databaseHooks: {
    user: {
      create: {
        before: async (user, ctx) => {
          const adminEmails = process.env.ADMIN_EMAILS?.split(",") || [];
          if (!adminEmails.includes(user.email)) {
            throw new APIError("UNPROCESSABLE_ENTITY", {
              message: "Only admin email addresses are allowed.",
            });
          }
          user.role = "admin";
          return { data: user };
        },
      },
    },
  },
});
