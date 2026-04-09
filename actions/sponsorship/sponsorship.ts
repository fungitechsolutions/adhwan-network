"use server";

import { db } from "@/db";
import { sponsorship } from "@/db/schema";
import {
  SponsorshipResponseType,
  SponsorshipInputType,
  sponsorshipSchema,
  DeleteSponsorshipInputType,
  DeleteSponsorshipResponseType,
  deleteSponsorshipSchema,
} from "@/types/sponsorship/sponsorship.types";
import { getCurrentAdmin } from "@/utils/get-current-admin";
import { eq, desc } from "drizzle-orm";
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

export async function getSponsorships() {
  const result = await getCurrentAdmin();
  if (!result.success) {
    return {
      success: false,
      message: result.message,
    };
  }

  try {
    const results = await db
      .select()
      .from(sponsorship)
      .orderBy(desc(sponsorship.createdAt));
    return { success: true as const, data: results };
  } catch (error) {
    console.error("[Sponsorship] Error fetching sponsorships", error);
    return {
      success: false as const,
      data: [],
      message: "Error fetching sponsorships",
    };
  }
}

export async function deleteSponsorship(
  data: DeleteSponsorshipInputType,
): Promise<DeleteSponsorshipResponseType> {
  const result = await getCurrentAdmin();
  if (!result.success) {
    return {
      success: false,
      message: result.message,
    };
  }

  const validateFields = deleteSponsorshipSchema.safeParse(data);
  if (!validateFields.success) {
    return {
      success: false,
      message: "Invalid sponsorship id",
    };
  }

  const { id } = validateFields.data;

  try {
    await db.delete(sponsorship).where(eq(sponsorship.id, id));
    return { success: true, message: "Sponsorship deleted" };
  } catch (error) {
    console.error("[Sponsorship] Error deleting sponsorship", error);
    return { success: false, message: "Error deleting sponsorship" };
  }
}
