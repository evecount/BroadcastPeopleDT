# Broadcast People: The Intent-Based Network

> **"Turning the ancient term 'Broadcast' on its head."**

**Broadcast People** is a next-generation professional network for the creative industries. We are moving away from the static "Directory" model (a museum of past work) to build a **Creator Signal Tower** (a network of active intent).

## 1. The Core Philosophy

The traditional industry connects people based on *who they worked for* (credits). We connect people based on **what they use** (Tools/Stack) and **what they are building now** (Intent).

### The 3 Pillars

1.  **Intent Over History:** We connect collaborators based on what they want to build *tomorrow* (e.g., "I want to make a Sci-Fi short"), not just what they did *yesterday*.
2.  **The "Stack" as Identity:** In the modern creative world, your tools define you. A "Prompt Engineer using Midjourney v6" is distinct from a "VFX Artist using Nuke." We treat tools as primary search terms.
3.  **Legacy Recovery ("The Time Machine"):** We acknowledge that many creators lost their digital history. We use **AI + The Internet Archive** to restore their past credits, validating their experience instantly.

-----

## 2. Key Features

### 🕰️ The Time Machine (Legacy Recovery)

  * **Problem:** Creators lose portfolios to lapsed domains, wiping out their "Proof of Work."
  * **Solution:** A recovery engine that hits the **Wayback Machine API** to find the last working snapshot of a user's dead URL.
  * **AI Agent:** Scrapes the archived HTML to extract "Legacy Skills" and "Credits" automatically.

### 📡 Project Beacons (The Live Feed)

  * **Problem:** "Job Boards" are static and slow.
  * **Solution:** A "Live Signal" feed. Creators broadcast a **Beacon** (e.g., *"Need Sound Designer for Cyberpunk Short"*).
  * **Mechanic:** Beacons expire after 14 days to ensure urgency. Status indicators pulse Green for "Active."

### 🛠️ The Stack Search

  * **Problem:** You can't search LinkedIn for "Someone who owns a Red Komodo."
  * **Solution:** A structured database of Hardware, Software, and AI Models. Producers filter talent by the *exact* tools required for the shoot.

-----

## 3. Tech Architecture

  * **Frontend:** Next.js 15 (App Router), Tailwind CSS, Framer Motion.
  * **UI Library:** ShadCN UI (Radix Primitives).
  * **Backend:** Firebase (Firestore, Auth, Hosting).
  * **AI Engine:** Google Genkit (for intelligent scraping and parsing).
  * **Data Validation:** Zod (Strict typing for "Golden Record" data).

-----

## 4. File Structure Map

Key files created for this pivot:

```bash
src/
├── app/
│   ├── actions.ts                 # Server Actions (Wayback Check, AI Trigger, Firestore Write)
│   ├── page.tsx                   # Homepage (Live Signal Feed)
│   ├── onboarding/
│   │   ├── page.tsx               # "Time Machine" UI (Enter URL)
│   │   └── review/
│   │       └── page.tsx           # "Console" (Edit AI results before saving)
│   └── creators/                  # Directory (Search by Stack)
│
├── ai/
│   └── flows/
│       └── crawl-filmmaker-data.ts # Genkit Flow (The "Archaeologist" Agent)
│
├── components/
│   ├── feed/
│   │   └── beacon-card.tsx        # The "Mission Brief" UI Card
│   └── ui/                        # ShadCN components (Card, Button, Tabs, etc.)
│
├── lib/
│   ├── firebase/
│   │   └── firestore.ts           # Database logic (saveCreatorProfile)
│   ├── schemas/
│   │   └── creator.ts             # Zod Schema (The "Golden Record" definition)
│   └── utils/
│       └── wayback.ts             # Availability API helper function
```

-----

## 5. Data Models (JSON Schemas)

### The Creator Profile (`users` collection)

Defines a user not by a generic "Bio" but by **Stack** and **Intent**.

```typescript
// See src/lib/schemas/creator.ts for full Zod definition
{
  "identity": { "displayName": "Alex", "location": "Singapore" },
  "professional": { 
    "category": "INTERACTIVE_TECH", 
    "workStatus": "HYBRID" 
  },
  "stack": {
    "hardware": ["Sony FX6", "Mac Studio"],
    "software": ["Unreal Engine 5", "DaVinci Resolve"],
    "aiModels": ["Midjourney v6"]
  },
  "portfolio": [
    { "title": "Old Showreel", "isLegacyRecovered": true }
  ]
}
```

### The Project Beacon (`beacons` collection)

Defines a temporary signal for collaboration.

```typescript
// See src/lib/schemas/beacon.ts for full Zod definition
{
  "status": "ACTIVE",
  "project": {
    "title": "Neon Horizon",
    "compensation": "COLLAB"
  },
  "requirements": {
    "roles": ["Sound Designer"],
    "stack": ["FMOD", "Ableton"]
  }
}
```

-----

## 6. Getting Started

1.  **Install Dependencies:**
    ```bash
    npm install
    ```
2.  **Environment Variables:**
    Create a `.env.local` file:
    ```bash
    NEXT_PUBLIC_FIREBASE_API_KEY=...
    GOOGLE_GENAI_API_KEY=...  # For the AI Agent
    ```
3.  **Run Development Server:**
    ```bash
    npm run dev
    ```

-----

### Next Step for Deployment

**Firebase:** Since the schema is new, ensure you create the basic **Firestore Indexes** if you plan to query by "Stack" arrays (e.g., `stack.software array-contains 'Unreal Engine'`). The Firebase console will prompt you to create these indexes automatically when you run your first complex search.

**Let's Broadcast.**
