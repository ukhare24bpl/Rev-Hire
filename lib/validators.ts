import * as z from "zod";

export const jobFormSchema = z.object({
  title: z.string().min(3),
  company: z.string().min(2),

  jobType: z.enum([
    "Full-time",
    "Part-time",
    "Contract",
    "Internship",
  ]),

  location: z.string().min(2),

  experienceLevel: z.enum([
    "Entry-Level",   // ✅ ONLY this (NO "Entry Level")
    "Mid-Level",
    "Senior",
    "Manager",
  ]),

  salary: z.string().optional(),

  description: z.string().min(50),

  applicationUrl: z
    .string()
    .url()
    .optional()
    .or(z.literal("")),
});

export type JobFormValues = z.infer<typeof jobFormSchema>;