"use server";

import { db } from "@/db";
import { sponsorship } from "@/db/schema";
import {
  SponsorshipResponseType,
  SponsorshipInputType,
  sponsorshipSchema,
} from "@/types/sponsorship/sponsorship.types";
import z from "zod";

export async function createSponsorship(
  data: SponsorshipInputType,
): Promise<SponsorshipResponseType> {
  const validateFields = sponsorshipSchema.safeParse(data);
  if (!validateFields.success) {
    const tree = z.treeifyError(validateFields.error).properties;
    return {
      success: false,
      message: "Invalid data",
      errors: {
        name: tree?.name?.errors,
        email: tree?.email?.errors,
        company: tree?.company?.errors,
        message: tree?.message?.errors,
      },
    };
  }

  const { name, email, company, message } = validateFields.data;

  try {
    await db.insert(sponsorship).values({ name, email, company, message });
    return {
      success: true,
      message: "Sponsorship created successfully",
    };
  } catch (error) {
    console.error("[Sponsorship] Error creating sponsorship", error);
    return {
      success: false,
      message: "Error creating sponsorship",
      errors: {},
    };
  }
}
