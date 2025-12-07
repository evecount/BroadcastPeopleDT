
import { z } from "zod";

// 1. THE CHARACTERS (Role Categories)
// We group roles so the UI can have nice filters (e.g. "Show me only Audio people")
export const RoleCategoryEnum = z.enum([
  "VIDEO_AUDIO",          // Camera, Lighting, Grip, Sound Mixers, Boom Ops, Editors, Colorists
  "INTERACTIVE_TECH",     // The "New Gen": AI, Virtual Prod, Code, Developers
  "DESIGN_VISUAL",        // Graphic Designers, Illustrators, UI/UX
  "STRATEGY_OPS",         // Producers, Founders, Consultants, Agents
  "KNOWLEDGE_EDUCATION"   // Educators, Lecturers, Researchers, Scientists
]);


// 2. THE STATUS (The "Traffic Light" System)
// This solves the "Can you do this for free?" awkwardness before it starts.
export const WorkStatusEnum = z.enum([
  "COMMERCIAL_ONLY",  // "I am a pro, pay me rates."
  "OPEN_TO_COLLAB",   // "I want to make cool stuff, money is secondary."
  "HYBRID",           // "I do both."
  "UNAVAILABLE",      // "Booked solid."
  "LEGACY_ARCHIVED"   // For historical figures who are no longer active
]);

// 3. THE STACK (The Search Engine)
// This is the most valuable part of your database.
// It allows queries like: "Find me an Editor who uses Premiere AND After Effects"
const StackSchema = z.object({
  hardware: z.array(z.string()).default([]).optional(), 
  // e.g., ["Sony FX6", "Mac Studio", "Wacom Intuos"]
  
  software: z.array(z.string()).default([]).optional(), 
  // e.g., ["DaVinci Resolve", "Blender", "Unreal Engine 5"]
  
  aiModels: z.array(z.string()).default([]).optional(), 
  // e.g., ["Midjourney v6", "Runway Gen-3", "Claude 3.5"]
});

// 4. THE PORTFOLIO ITEM (Proof of Work)
const PortfolioItemSchema = z.object({
  id: z.string().uuid().optional(), // Made optional as it may not exist for recovered data
  title: z.string().min(1, "Title is required"),
  thumbnailUrl: z.string().url().optional(), // Made optional
  linkUrl: z.string().url().optional(), // Vimeo, YouTube, GitHub, ArtStation
  
  // Critical: What exactly did you do?
  // "I didn't just 'make' it, I did the Prompt Engineering and the Color Grade"
  rolesPerformed: z.array(z.string()).optional(), 
  
  // Verification System
  verifiedByOwner: z.boolean().default(false),
});

// --- MASTER USER SCHEMA ---
export const CreatorSchema = z.object({
  uid: z.string().optional(), // Matches Firebase Auth ID - optional for now
  
  identity: z.object({
    displayName: z.string().min(2),
    handle: z.string().min(2).regex(/^[a-z0-9_]+$/, "Handle must be lowercase/numbers only").optional(),
    bio: z.string().max(280).optional(), // Keep it short, like Twitter
    location: z.string().default("Global"),
    avatarUrl: z.string().url().optional(),
  }),

  // The "Magnet" - What defines them professionally
  professional: z.object({
    primaryRole: z.string().optional(), // e.g., "Director of Photography"
    secondaryRoles: z.array(z.string()).optional(), // e.g., ["Drone Pilot", "Editor"]
    category: RoleCategoryEnum.optional(), 
    yearsExperience: z.number().min(0).optional(),
    workStatus: WorkStatusEnum.optional(),
    isOpenToMentoring: z.boolean().default(false).optional(), // Can we list them as a mentor?
  }),

  // The Searchable "Stack"
  stack: StackSchema,

  // The "Beacon" - What they are looking for RIGHT NOW
  intent: z.object({
    isActive: z.boolean().default(true),
    message: z.string().max(100).optional(), 
    // e.g., "Building a horror short. Need Unreal Engine expert."
    lookingForRoles: z.array(z.string()).optional(),
  }).optional(),

  // The Evidence
  portfolio: z.array(PortfolioItemSchema).default([]).optional(),
  portfolioLinks: z.array(z.string().url()).optional(), // For simple link extraction
});

export type Creator = z.infer<typeof CreatorSchema>;
