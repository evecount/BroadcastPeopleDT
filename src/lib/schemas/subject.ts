
import { z } from "zod";

export const SubjectSchema = z.object({
  uid: z.string(),
  identity: z.object({
    displayName: z.string().min(2),
    signature: z.string().optional(),
    bio: z.string().max(280).optional(),
    location: z.string().default("Matrix Node 0"),
    avatarUrl: z.string().url().optional(),
  }),
  metrics: z.object({
    cognitive: z.array(z.string()).default([]), // Software
    physical: z.array(z.string()).default([]),  // Hardware
    synthetic: z.array(z.string()).default([]), // AI
  }),
  professional: z.object({
    role: z.string().optional(),
    category: z.enum(["LOGIC_FLOW", "VISUAL_SYNTH", "QUANT_OPS", "BIO_STRAT"]).default("LOGIC_FLOW"),
    status: z.enum(["STREAMING", "DORMANT", "OVERLOADED"]).default("STREAMING"),
  }),
});

export type Subject = z.infer<typeof SubjectSchema>;
