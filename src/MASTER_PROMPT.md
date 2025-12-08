
# Master Prompt for Regenerating "Broadcast People"

## Objective
Recreate the "Broadcast People" application, an intent-based professional network for creative industries. The app is built with Next.js (App Router), Firebase (Auth, Firestore), Genkit, and ShadCN UI.

## Core Philosophy & Features
- **Intent Over History:** Connect creators based on what they want to build now ("Project Beacons"), not just past credits.
- **Stack as Identity:** Make a creator's "stack" (hardware, software, AI models) a primary, searchable identity.
- **Legacy Recovery ("Time Machine"):** An onboarding feature that uses an AI agent to scrape a user's old (even dead) portfolio URLs via the Internet Archive's Wayback Machine to automatically extract their skills and credits.

## Tech Stack
- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS
- **UI Library:** ShadCN UI (with a dark theme)
- **Backend/DB:** Firebase (Firestore, Authentication)
- **AI Engine:** Google Genkit
- **Deployment:** Firebase App Hosting
- **Data Validation:** Zod

## Theme and Styling (globals.css)
Implement a dark theme using HSL CSS variables. The primary/accent color should be a vibrant amber/orange, with a dark charcoal/black background.

- `--background: 240 10% 3.9%`
- `--foreground: 0 0% 98%`
- `--primary: 34.9 98.6% 63.5%`
- `--accent: 34.9 98.6% 63.5%`
- `--card: 240 10% 3.9%`
- `--border: 240 3.7% 15.9%`
- `--input: 240 3.7% 15.9%`

## Data Schemas (Zod)

### Creator Schema (`src/lib/schemas/creator.ts`)
Defines the user profile. Must include:
- `uid`: Firebase Auth ID.
- `identity`: `displayName`, `bio`, `location`, `avatarUrl`.
- `professional`: `primaryRole`, `category` (enum: VIDEO_AUDIO, INTERACTIVE_TECH, etc.), `workStatus` (enum: COMMERCIAL_ONLY, etc.), `isOpenToMentoring`.
- `stack`: `hardware`, `software`, `aiModels` (all `string[]`).
- `intent`: `isActive`, `message`.
- `portfolio`: Array of objects with `title`, `linkUrl`, `rolesPerformed`.

### Beacon Schema (`src/lib/schemas/beacon.ts`)
Defines the "live signal" posts. Must include:
- `id`, `status` ('ACTIVE'/'EXPIRED').
- `broadcaster`: `id`, `name`, `role`, `avatarUrl`.
- `project`: `title`, `description`, `compensation` ('COMMERCIAL'/'COLLAB').
- `requirements`: `roles` (`string[]`), `stack` (`string[]`).

## Core AI Flow (`src/ai/flows/crawl-filmmaker-data.ts`)
- **Name:** `crawlFilmmakerData`.
- **Purpose:** The "Digital Archaeologist" AI agent for the Time Machine feature.
- **Input:** `{ url?: string, name?: string, mode: 'LIVE' | 'LEGACY' | 'DETECTIVE' }`.
- **Output:** A structured `Creator` object (conforming to the Zod schema).
- **Logic:**
    1.  **LIVE Mode:** Scrape the provided URL directly.
    2.  **LEGACY Mode:** If a direct scrape fails or is requested, query the Wayback Machine for a snapshot of the URL and scrape that.
    3.  **DETECTIVE Mode (Fallback):** If no URL is given, or if both LIVE and LEGACY modes fail, use the creator's name/query with a web search tool (`google.customsearch`) to find information and build the profile from search results.
- **Prompting:** The main prompt should instruct the LLM to act as a "Talent Scout" or "Digital Archaeologist," extracting the `Stack`, `Roles`, `Portfolio Items`, and inferring `workStatus` and `mentorship` potential. It must be universal and handle various professions (devs, designers, scientists), not just filmmakers.

## Key Pages and Components

### 1. Homepage (`src/app/page.tsx`)
- **Layout:** Hero section followed by a live feed of "Project Beacons".
- **Hero:** Big headline ("Your Legacy, Rediscovered."), description, and two main CTAs: "Broadcast Signal" (links to `/onboarding`) and "Recover Legacy Site" (links to `/onboarding?tab=legacy`).
- **Feed:** Display a list of `BeaconCard` components. Use dummy/static data for now.
- **Controls:** Include filter buttons ('All', 'Commercial', 'Collab') and a search bar for filtering beacons by stack.

### 2. Onboarding Flow
- **Start (`src/app/onboarding/page.tsx`):**
    - A three-tab interface: "AI Detective," "Legacy Site," and "Live Site."
    - Each tab has an input field (for a query, dead URL, or live URL respectively).
    - Submitting a tab triggers the `crawlFilmmakerData` AI flow via a Server Action (`extractProfileAction`).
    - On success, the resulting `Creator` JSON data is stored in `localStorage` and the user is redirected to `/onboarding/review`.
- **Review (`src/app/onboarding/review/page.tsx`):**
    - Loads the `Creator` data from `localStorage`.
    - Displays all the AI-extracted data in editable form fields (Identity, Bio, Stack, etc.).
    - Users can add/remove tags from their stack.
    - A final "Initialize Profile" button saves the final `Creator` object to Firestore in the `creators` collection, using the authenticated user's UID as the document ID.

### 3. Creator Profile & Directory
- **Directory (`src/app/creators/page.tsx`):**
    - Fetches all documents from the `creators` collection in Firestore.
    - Displays each creator in a `CreatorCard` component, showing their avatar, name, bio, and featured stack.
    - Links to the individual creator's page.
- **Profile Page (`src/app/creators/[id]/page.tsx`):**
    - A dynamic route that fetches and displays a single creator's data from Firestore based on the ID in the URL.
    - Shows all details: identity, bio, full stack, portfolio items.

### 4. Firebase Setup
- **Firestore Rules (`firestore.rules`):**
    - `creators` collection: Publicly readable, but only the owner (matching UID) can create, update, or delete their own document.
    - `beacons` collection: Publicly readable, writable by any authenticated user.
- **Admin SDK (`src/lib/firebase/admin.ts`):** Standard setup to initialize the admin SDK for server-side actions.
- **Client SDK (`src/firebase/` directory):**
    - Set up a `FirebaseProvider` to wrap the root layout.
    - Create `useFirebase`, `useAuth`, `useFirestore`, `useUser` hooks.
    - Implement `useDoc` and `useCollection` hooks with real-time listeners and proper error handling for permission errors.
    - `initializeFirebase` function should pull config from `process.env.NEXT_PUBLIC_FIREBASE_*`.

### 5. Deployment Configuration (`firebase-hosting.yaml`)
This is the most critical part for deployment. The file must contain:
- `serviceAccount`
- `buildConfig` with `buildCommand: npm run build`
- `runConfig` with `maxInstances: 2`
- **`env` section that explicitly provides ALL `NEXT_PUBLIC_FIREBASE_*` and `GOOGLE_API_KEY` variables to the build and runtime environments.**
```
      