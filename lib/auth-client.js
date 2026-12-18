"use client";
import { createAuthClient } from "better-auth/react";
import { jwtClient, inferAdditionalFields } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  baseURL: process.env.NEXT_PUBLIC_APP_URL || undefined,
  plugins: [jwtClient(), inferAdditionalFields({ user: { role: { type: "string" }, status: { type: "string" }, phone: { type: "string" }, bio: { type: "string" } } })],
});
export const { signIn, signUp, signOut, useSession } = authClient;
