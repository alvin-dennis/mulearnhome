import { z } from "zod";
import { addressSchema, emailSchema, panSchema, phoneSchema } from "@/shared";

const donorNameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters")
  .max(100, "Name must not exceed 100 characters")
  .regex(
    /^\p{Script=Latin}[\p{Script=Latin}\p{M}\s.'’-]*$/u,
    "Use English letters, spaces, dots, hyphens and apostrophes only",
  );

export const donationTypeSchema = z.enum(["one-time", "monthly", "yearly"]);
export type DonationType = z.infer<typeof donationTypeSchema>;

export const donationFormSchema = z
  .object({
    name: donorNameSchema,
    donationName: z.string().optional(),
    email: emailSchema,
    phone: phoneSchema,
    panNumber: panSchema,
    address: z.string().optional(),
    isOrganisation: z.boolean(),
    organisationName: z.string().optional(),
    termsAccepted: z.boolean().refine((val) => val === true, {
      message: "You must accept the terms and conditions",
    }),
    donationAmount: z
      .number()
      .int("Enter a whole rupee amount, without paise")
      .min(1, "Please select or enter a donation amount")
      .positive("Donation amount must be positive"),
    donationType: donationTypeSchema,
  })
  .refine(
    (data) => {
      if (data.isOrganisation && (!data.organisationName || data.organisationName.trim() === "")) {
        return false;
      }
      return true;
    },
    {
      message: "Organisation name is required when paying as an organisation",
      path: ["organisationName"],
    },
  )
  .refine(
    (data) => {
      if (data.isOrganisation) {
        return addressSchema.safeParse(data.address).success;
      }
      return true;
    },
    {
      message: "Address is required when paying as an organisation",
      path: ["address"],
    },
  );

export type DonationFormData = z.infer<typeof donationFormSchema>;

export const donationPayloadSchema = z
  .object({
    amount: z.number().positive("Amount must be positive"),
    currency: z.string().default("INR"),
    name: donorNameSchema,
    donation_name: z.string().optional(),
    email: emailSchema,
    company: z.string().optional(),
    phone_number: phoneSchema,
    pan_number: panSchema,
    address: z.string().optional(),
    donation_type: z.string(),
    is_organisation: z.boolean(),
  })
  .refine(
    (data) => {
      if (data.is_organisation) {
        return addressSchema.safeParse(data.address).success;
      }
      return true;
    },
    {
      message: "Address is required when paying as an organisation",
      path: ["address"],
    },
  );

export type DonationPayload = z.infer<typeof donationPayloadSchema>;
