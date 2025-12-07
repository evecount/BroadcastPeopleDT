
import { z } from 'zod';

// Defines the data structure for the "Live Feed" on the homepage.
export const BeaconSchema = z.object({
  id: z.string(),
  status: z.enum(['ACTIVE', 'EXPIRED']), // Signals last 14 days by default
  createdAt: z.string(), // ISO String
  expiresAt: z.string(), // ISO String

  // The Broadcaster's Identity
  broadcaster: z.object({
      id: z.string(),
      name: z.string(),
      role: z.string(),
      avatarUrl: z.string().url().optional(),
  }),
  
  // The Project's Intent
  project: z.object({
      title: z.string(),
      description: z.string(),
      compensation: z.enum(['COMMERCIAL', 'COLLAB', 'HYBRID']), // The "Contract"
  }),

  // The Specific Needs
  requirements: z.object({
      roles: z.array(z.string()), // Roles needed (e.g., Sound Designer)
      stack: z.array(z.string()), // Specific tools required (e.g., Unreal Engine)
  }),
});

export type Beacon = z.infer<typeof BeaconSchema>;
