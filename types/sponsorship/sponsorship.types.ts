import z from "zod";
import { baseResponseSchema } from "../auth/auth.types";

export const sponsorshipSchema = z.object({
  name: z.string().min(1, { message: "Name is required" }).trim(),
  email: z.email({ message: "Invalid email address" }).trim().toLowerCase(),
  company: z.string().min(1, { message: "Company is required" }).trim(),
  message: z.string().min(1, { message: "Message is required" }).trim(),
});

export const deleteSponsorshipSchema = z.object({
  id: z.uuid().nonempty(),
});

export type SponsorshipInputType = z.infer<typeof sponsorshipSchema>;
export type DeleteSponsorshipInputType = z.infer<
  typeof deleteSponsorshipSchema
>;

export const sponsorshipResponseSchema = z.discriminatedUnion("success", [
  baseResponseSchema.extend({
    success: z.literal(true),
  }),
  baseResponseSchema.extend({
    success: z.literal(false),
    errors: z.object({
      name: z.array(z.string()).optional(),
      email: z.array(z.string()).optional(),
      company: z.array(z.string()).optional(),
      message: z.array(z.string()).optional(),
    }),
  }),
]);

export const deleteSponsorshipResponseSchema = baseResponseSchema;

export type DeleteSponsorshipResponseType = z.infer<
  typeof deleteSponsorshipResponseSchema
>;
export type SponsorshipResponseType = z.infer<typeof sponsorshipResponseSchema>;
