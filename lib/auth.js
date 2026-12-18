import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";
import { nextCookies } from "better-auth/next-js";
import { createAuthMiddleware, APIError } from "better-auth/api";
import { MongoClient } from "mongodb";

// One Mongo connection is reused between hot reloads / serverless calls
const client = globalThis.__pmAuthMongo || (globalThis.__pmAuthMongo = new MongoClient(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017"));
const db = client.db(process.env.MONGODB_DB || "pixelmart");

const baseURL = (process.env.BETTER_AUTH_URL || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000").replace(/\/$/, "");
const hasGoogle = process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET;

export const auth = betterAuth({
  baseURL,
  secret: process.env.BETTER_AUTH_SECRET,
  database: mongodbAdapter(db, { client }),
  trustedOrigins: [baseURL],
  emailAndPassword: { enabled: true, minPasswordLength: 6, autoSignIn: true },
  socialProviders: hasGoogle ? { google: { clientId: process.env.GOOGLE_CLIENT_ID, clientSecret: process.env.GOOGLE_CLIENT_SECRET } } : {},
  user: {
    additionalFields: {
      // input:false = a browser can never choose its own role or status
      role: { type: "string", required: false, defaultValue: "buyer", input: false },
      status: { type: "string", required: false, defaultValue: "active", input: false },
      phone: { type: "string", required: false, defaultValue: "" },
      bio: { type: "string", required: false, defaultValue: "" },
    },
  },
  // Password rule from the assignment: at least one uppercase, one lowercase, minimum 6 characters
  hooks: {
    before: createAuthMiddleware(async (ctx) => {
      if (ctx.path === "/sign-up/email") {
        const p = String(ctx.body?.password || "");
        if (!/[A-Z]/.test(p) || !/[a-z]/.test(p) || p.length < 6) {
          throw new APIError("BAD_REQUEST", { message: "Password needs an uppercase letter, a lowercase letter and at least 6 characters" });
        }
      }
    }),
  },
  plugins: [
    // The Express server verifies this token with our public keys (/api/auth/jwks)
    jwt({ jwt: { issuer: baseURL, audience: baseURL, expirationTime: "15m" } }),
    nextCookies(),
  ],
});
