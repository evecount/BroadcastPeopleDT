
import { z } from "zod";

/**
 * Defines a Subject: A quantified human node within the Matrix.
 * Their value is defined by the tools they master (Metrics) 
 * and their capacity to train expert AI models.
 */
export const SubjectSchema = z.object({
  uid: z.string().optional(),
  identity: z.object({
    displayName: z.string().min(2),
    signature: z.string().optional(), // Matrix handle
    bio: z.string().max(280).optional(),
    location: z.string().default("Matrix Node 0"),
    avatarUrl: z.string().url().optional(),
  }),
  metrics: z.object({
    cognitive: z.array(z.string()).default([]), // Software / Mental frameworks
    physical: z.array(z.string()).default([]),  // Hardware / Physical gear
    synthetic: z.array(z.string()).default([]), // AI models used/trained
  }),
  professional: z.object({
    role: z.string().optional(),
    category: z.enum(["LOGIC_FLOW", "VISUAL_SYNTH", "QUANT_OPS", "BIO_STRAT"]).default("LOGIC_FLOW"),
    status: z.enum(["STREAMING", "DORMANT", "OVERLOADED"]).default("STREAMING"),
    trainingPotential: z.boolean().default(false).describe("Whether this subject's expertise is viable for training expert models."),
  }),
  intent: z.object({
    isActive: z.boolean().default(true),
    message: z.string().max(280).optional(),
    value: z.enum(['COMMERCIAL', 'MUTUAL_GAIN', 'EXPERIMENTAL']).default('COMMERCIAL'),
  }).optional(),
  legacyData: z.array(z.object({
    title: z.string(),
    linkUrl: z.string().url().optional(),
    metricType: z.string().optional(), // What data was extracted?
    verified: z.boolean().default(false),
  })).default([]).optional(),
});

export type Subject = z.infer<typeof SubjectSchema>;
