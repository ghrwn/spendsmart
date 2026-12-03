import { z } from "zod";

export const transactionInputSchema = z.object({
  description: z.string().trim().max(120).default(""),
  amountInMinorUnits: z.number().int().positive().max(100_000_000),
  type: z.enum(["income", "expense"]),
  category: z.string().trim().min(1).max(40),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

export const budgetInputSchema = z.object({
  category: z.string().trim().min(1).max(40),
  month: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/),
  limitInMinorUnits: z.number().int().positive().max(100_000_000),
});

export const profileInputSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
});

export const registrationSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.email().max(254),
  password: z.string().min(8).max(72),
});
