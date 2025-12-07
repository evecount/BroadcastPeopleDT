# Broadcast People: Project Overview & Component Library

## 1. Executive Summary: The Intent-Based Network

**Broadcast People** is pivoting from a passive "Film Directory" to an active **"Creator Signal Tower."**

The traditional industry is opaque: it connects people based on *who they worked for* (credits). We are building the first network that connects people based on **what they use** (Tools/Stack) and **what they are building now** (Intent).

### The Core Philosophy

We are redefining "Broadcast." It is no longer about TV stations; it is about the **act of transmission**. Whether you are a prompt engineer, a Foley artist, or a colorist, you are "Broadcasting" your creative signal. Our platform helps others tune in.

### The "Signal" vs. The "Resume"

  * **Old Way (Resume):** "I worked at Netflix in 2021." (Backward-looking, often irrelevant).
  * **Our Way (Signal):** "I am building a Sci-Fi short using *Unreal Engine 5* and *Runway Gen-3*. I need a Sound Designer." (Forward-looking, actionable).

### The 3 Pillars of Data

1.  **The Stack (Searchable Competency):** We index the *exact tools* creators use (e.g., "Sony FX6," "Davinci Resolve," "Midjourney v6"). This allows producers to search for specific technical capabilities, not just vague job titles.
2.  **The Intent (The Beacon):** A real-time status indicator. Are you `Open to Collab`, `Commercial Only`, or `Broadcasting a Project`?
3.  **The Proof (Verified Credits):** We value *output* over *credentials*. A link to a 10-second video you made is worth more than a degree.

---

## 2. Project Architecture

-   **Framework:** Next.js 15 (App Router)
-   **Language:** TypeScript
-   **Styling:** Tailwind CSS with `globals.css` for theming.
-   **UI Components:** ShadCN UI
-   **Database:** Firebase Firestore for storing filmmaker data and user submissions.
-   **AI/Generative:** Google's Genkit for AI flows (crawling, content generation).
-   **State Management:** React Hooks (`useState`, `useReducer`), supplemented by server actions for mutations.
-   **Forms:** React Hook Form with Zod for validation.

---

## 3. Pages

This section details all the primary pages (routes) in the application.

| Path | File Location | Description |
| --- | --- | --- |
| `/` | `src/app/page.tsx` | **Homepage:** The main landing page, now focused on the "Legacy Recovery" feature. It presents a clear call-to-action for users to recover their old portfolios. |
| `/filmmakers` | `src/app/filmmakers/page.tsx` | **Filmmaker Directory:** The main directory page, listing all filmmakers with a brief profile, location, and featured works. |
| `/filmmakers/[id]` | `src/app/filmmakers/[id]/page.tsx` | **Filmmaker Profile:** A detailed page for a single filmmaker, showcasing their portrait, bio, location, and a grid of their films. |
| `/films/[id]` | `src/app/films/[id]/page.tsx` | **Film Details:** A detailed page for a single film. Includes an embedded video player, synopsis, credits, and a full discussion/comment section. |
| `/recover` | `src/app/recover/page.tsx` | **Legacy Recovery Page:** The core of the new user experience. Provides the "Time Machine" UI for users to input their old portfolio URL, initiate the recovery process, and see the resurrected profile. |
| `/screenings` | `src/app/screenings/page.tsx` | **Local Screenings:** A page listing upcoming screenings of films from the directory, including venue, date, time, and a link to buy tickets. |

---

## 4. Components

This section details the reusable React components that form the building blocks of the UI.

### 4.1. Layout Components

| Component | File Location | Description |
| --- | --- | --- |
| `Header` | `src/components/layout/header.tsx` | The main site navigation bar, simplified to focus on the core user journey of discovery and recovery. |
| `Footer` | `src/components/layout/footer.tsx` | The site footer, containing branding and simplified navigation links. |

### 4.2. Feature Components

| Component | File Location | Description |
| --- | --- | --- |
| `CommentSection` | `src/components/comments/comment-section.tsx` | Found on the film details page. Allows users to view existing comments, post new ones, and share the film. Uses `framer-motion` for animations. |
| `FilmCard` | `src/components/films/film-card.tsx` | A reusable card for displaying a single film's poster, title, year, and genre. Used in grids across the site. |
| `FilmGrid` | `src/components/films/film-grid.tsx` | A component that displays a 3x3 grid of film posters. Clicking a poster opens a dialog (`Dialog`) with more details about the selected film. |
| `RecoveryFlow` | `src/app/recover/page.tsx` | The UI for the AI-powered "Legacy Recovery". Users submit a URL, which triggers the `crawlFilmmakersAction` in 'LEGACY' mode. It displays loading states and presents the discovered creator profile. |
| `SearchBar` | `src/components/search/search-bar.tsx` | The main search input component on the homepage. |
| `SearchSuggestions` | `src/components/search/search-suggestions.tsx` | Displays a list of clickable `Badge` components with search suggestions (e.g., genres, themes) below the `SearchBar`. |

### 4.3. UI Primitives (from ShadCN)

The project makes extensive use of pre-built, unstyled components from `shadcn/ui`, located in `src/components/ui`. These are the foundational elements for building the application's UI. Key components used include:

-   `Accordion`
-   `AlertDialog`
-   `Avatar`
-   `Badge`
-   `Button`
-   `Card` (and its sub-components: `CardHeader`, `CardTitle`, `CardContent`, etc.)
-   `Dialog` (for modals)
-   `DropdownMenu`
-   `Form` (wrapper around React Hook Form)
-   `Input`
-   `Label`
-   `Separator`
-   `Tabs` (for the submission forms)
-   `Textarea`
-   `Toast` & `Toaster` (for notifications)

---

## 5. AI Flows & Server Actions

This section details the backend logic that powers the dynamic and agentic features of the application.

### 5.1. Genkit AI Flows (`src/ai/flows/`)

| Flow | File Location | Description |
| --- | --- | --- |
| `crawlFilmmakerDataFlow` | `src/ai/flows/crawl-filmmaker-data.ts` | **Core "Secret Sauce":** Defines the AI agent for discovering filmmakers. It now includes a `mode` ('LIVE' or 'LEGACY'). In 'LEGACY' mode, it uses a specialized prompt to act as a "Digital Archaeologist", recovering a creator's profile from an archived URL. In 'LIVE' mode, it extracts data from a current website. It uses tools to fetch content and saves the structured output to Firestore. |

### 5.2. Server Actions (`src/app/actions.ts`)

These are the secure functions exposed to the client to interact with the server-side logic (AI flows and database).

| Action | Description |
| --- | --- |
| `crawlFilmmakersAction` | Validates the URL and calls the `crawlFilmmakerData` flow, passing the appropriate `mode`. This is the single entry point for all creator discovery, both live and legacy. |

### 5.3. Firebase Services (`src/lib/firebase/`)

| File | Description |
| --- | --- |
| `firestore.ts` | Contains functions for interacting with Firestore, primarily `addFilmmakers`. Handles database writes. |
| `firebase.ts` | Contains the Firebase project configuration and initializes the Firebase app instance. |
| `types.ts` | Defines legacy TypeScript types which are being phased out in favor of Zod schemas. |
