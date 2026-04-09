"use server";

import { auth } from "@/lib/auth/auth";
import { headers } from "next/headers";
import z from "zod";

const currentAdminResponseSchema = z.discriminatedUnion("success", [
  z.object({
    success: z.literal(true),
    user: z.object({
      role: z.enum(["admin"]),
      id: z.string(),
    }),
  }),
  z.object({
    success: z.literal(false),
    message: z.string(),
  }),
]);

type GetCurrentAdmin = z.infer<typeof currentAdminResponseSchema>;
export async function getCurrentAdmin(): Promise<GetCurrentAdmin> {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) {
    return {
      success: false,
      message: "UNAUTHENTICATED",
    };
  }

  if (!session.user || session.user.role !== "admin") {
    return {
      success: false,
      message: "UNAUTHORIZED",
    };
  }

  return {
    success: true,
    user: {
      role: session.user.role,
      id: session.user.id,
    },
  };
}
