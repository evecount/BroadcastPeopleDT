
import { z } from "zod";

/**
 * A Pulse: A live intent signal broadcasted into the matrix.
 */
export const PulseSchema = z.object({
  id: z.string(),
  status: z.enum(['ACTIVE', 'DECAYED']),
  timestamp: z.string(),
  origin: z.object({
    subjectId: z.string(),
    name: z.string(),
    avatarUrl: z.string().url().optional(),
  }),
  intent: z.object({
    title: z.string(),
    payload: z.string(),
    value: z.enum(['COMMERCIAL', 'MUTUAL_GAIN', 'EXPERIMENTAL']),
    requiredMetrics: z.array(z.string()).optional(), // What skills are needed for this pulse?
  }),
});

export type Pulse = z.infer<typeof PulseSchema>;
