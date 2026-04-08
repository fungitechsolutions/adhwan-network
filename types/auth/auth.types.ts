import z from "zod";

export const signupSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }).trim(),
  email: z.email({ message: "Invalid email address" }).trim().toLowerCase(),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(32, { message: "Password must be less than 32 characters long" }),
});

export const loginSchema = z.object({
  email: z.email({ message: "Invalid email address" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long" })
    .max(32, { message: "Password must be less than 32 characters long" }),
});

export type SignupInputType = z.infer<typeof signupSchema>;
export type LoginInputType = z.infer<typeof loginSchema>;

export const baseResponseSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});

export const signupResponseSchema = z.discriminatedUnion("success", [
  baseResponseSchema.extend({
    success: z.literal(true),
  }),
  baseResponseSchema.extend({
    success: z.literal(false),
    errors: z.object({
      name: z.array(z.string()).optional(),
      email: z.array(z.string()).optional(),
      password: z.array(z.string()).optional(),
    }),
  }),
]);

export const loginResponseSchema = z.discriminatedUnion("success", [
  baseResponseSchema.extend({
    success: z.literal(true),
  }),
  baseResponseSchema.extend({
    success: z.literal(false),
    errors: z.object({
      email: z.array(z.string()).optional(),
      password: z.array(z.string()).optional(),
    }),
  }),
]);

export type SignupResponseType = z.infer<typeof signupResponseSchema>;
export type LoginResponseType = z.infer<typeof loginResponseSchema>;
