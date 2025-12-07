# Broadcast People: Project Overview & Component Library

## 1. Executive Summary

Broadcast People is a sophisticated web platform designed as a directory for discovering and connecting with filmmakers, primarily in the Asia-Pacific region. While its public-facing identity is that of a curated, non-commercial directory for local cinema, its core strategic purpose is to function as an automated, agentic system for generating a valuable, proprietary machine learning dataset.

### The Strategic Formula

The project follows a specific formula for creating a unique dataset from the ground up:

1.  **Identify a Niche:** Target a domain where valuable data is scattered and unstructured (independent filmmakers' portfolios, projects, and contact information).
2.  **Create a "Honeypot" Application:** Build a compelling platform that provides immediate value to the target community (a beautiful discovery directory), incentivizing them to submit their data.
3.  **Define a "Golden Record":** Use rigorous schemas (Zod) to define the ideal structure for data points like `Filmmaker`, `Film`, and `RFP`.
4.  **Multi-Channel Ingestion:**
    *   **User Submissions:** The primary engine is direct user input via submission forms, providing high-quality, self-reported data.
    *   **AI-Powered Crawling:** A catalyst to bootstrap the dataset by using AI agents to crawl external URLs (e.g., film festival sites), extract relevant filmmaker data, and structure it according to the predefined schemas.
5.  **Build a Structured Database:** All ingested data is cleaned, structured, and saved to Firestore, creating a grounded, relational dataset that serves as the foundation for future machine learning models.

The ultimate goal is to leverage this dataset to power an AI recommendation engine capable of intelligently matching creative talent to projects, free from external manipulation and grounded in factual, curated data.

**Authors:**
- Gwendalynn Lim Wan Ting (Elara)
- Gemini, AI Collaborator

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

| Path                           | File Location                    | Description                                                                                                                              |
| ------------------------------ | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                            | `src/app/page.tsx`               | **Homepage:** The main landing page. Features a hero section, search bar, a grid of featured films, and three main interactive CTAs: submitting work (RFP/Film/Screening), discovering filmmakers via AI crawling, and creating AI-curated collections. |
| `/agencies`                    | `src/app/agencies/page.tsx`      | **Agency Directory:** Displays a list of marketing, PR, and advertising agencies that specialize in the film industry.                          |
| `/filmmakers`                  | `src/app/filmmakers/page.tsx`    | **Filmmaker Directory:** The main directory page, listing all filmmakers with a brief profile, location, and featured works.                     |
| `/filmmakers/[id]`             | `src/app/filmmakers/[id]/page.tsx` | **Filmmaker Profile:** A detailed page for a single filmmaker, showcasing their portrait, bio, location, and a grid of their films.            |
| `/films/[id]`                  | `src/app/films/[id]/page.tsx`    | **Film Details:** A detailed page for a single film. Includes an embedded video player, synopsis, credits, and a full discussion/comment section. |
| `/partners`                    | `src/app/partners/page.tsx`      | **Partners & Sponsors:** Highlights existing partners and outlines opportunities for new partners or sponsors to get involved.                 |
| `/resources`                   | `src/app/resources/page.tsx`     | **Filmmaking Resources:** A collection of articles and guides explaining various roles and stages in film production.                        |
| `/screenings`                  | `src/app/screenings/page.tsx`    | **Local Screenings:** A page listing upcoming screenings of films from the directory, including venue, date, time, and a link to buy tickets. |
| `/submit`                      | `src/app/submit/page.tsx`        | **Submission Page:** A standalone page containing the tabbed submission form for Films, RFPs, and Screenings. Serves as a direct link target.   |

---

## 4. Components

This section details the reusable React components that form the building blocks of the UI.

### 4.1. Layout Components

| Component      | File Location                   | Description                                                                          |
| -------------- | ------------------------------- | ------------------------------------------------------------------------------------ |
| `Header`       | `src/components/layout/header.tsx`  | The main site navigation bar, including the logo, directory dropdown, and other links. |
| `Footer`       | `src/components/layout/footer.tsx`  | The site footer, containing branding, navigation links, and copyright information.   |

### 4.2. Feature Components

| Component                  | File Location                                     | Description                                                                                                                                                                                                                                               |
| -------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `CommentSection`           | `src/components/comments/comment-section.tsx`   | Found on the film details page. Allows users to view existing comments, post new ones, and share the film. Uses `framer-motion` for animations.                                                                                                                   |
| `CuratedCollection`        | `src/components/curated-collections/curated-collection.tsx` | An AI-powered feature on the homepage. Users can input a topic, and it calls the `generateCollectionAction` to create a thematic film collection with a title and description.                                                                    |
| `DiscoverFilmmakers`       | `src/components/filmmakers/discover-filmmakers.tsx` | The UI for the AI-powered crawling feature. Users submit a URL, which triggers the `crawlFilmmakersAction`. It displays loading states and presents the discovered filmmakers in a "Discovery Report."                                                       |
| `FilmCard`                 | `src/components/films/film-card.tsx`              | A reusable card for displaying a single film's poster, title, year, and genre. Used in grids across the site.                                                                                                                                                 |
| `FilmGrid`                 | `src/components/films/film-grid.tsx`              | A component that displays a 3x3 grid of film posters. Clicking a poster opens a dialog (`Dialog`) with more details about the selected film.                                                                                                                 |
| `SearchBar`                | `src/components/search/search-bar.tsx`            | The main search input component on the homepage.                                                                                                                                                                                                          |
| `SearchSuggestions`        | `src/components/search/search-suggestions.tsx`    | Displays a list of clickable `Badge` components with search suggestions (e.g., genres, themes) below the `SearchBar`.                                                                                                                                       |
| `SubmitFlow`               | `src/components/submit/submit-flow.tsx`           | A key component on the homepage that triggers a modal dialog for submissions. It contains a tabbed interface (`Tabs`) for submitting an RFP, a Film, or a Screening. Manages form state and handles submissions via server actions.                         |
| `SubmitRfp`                | `src/components/submit/submit-rfp.tsx`            | **(Legacy/Alternative)** A simple CTA card for submitting an RFP. Replaced by the more comprehensive `SubmitFlow` component on the homepage.                                                                                                                  |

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

| Flow                            | File Location                                       | Description                                                                                                                                                                                                                                  |
| ------------------------------- | --------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `crawlFilmmakerDataFlow`        | `src/ai/flows/crawl-filmmaker-data.ts`      | **Core "Secret Sauce":** Defines the AI agent for discovering filmmakers. It uses a tool (`fetchWebsiteContent`) to get a webpage's content, then passes it to an LLM with instructions to extract filmmaker data matching the `FilmmakerSchema`, filter for the APAC region, and save it to Firestore via the `addFilmmakers` function. Contains extensive internal documentation on the project's strategic vision. |
| `generateCuratedCollectionsFlow` | `src/ai/flows/generate-curated-collections.ts` | Defines an AI flow that takes a topic and generates a thematically related collection of films, including a creative collection name, a list of film titles, and a descriptive summary.                                                          |

### 5.2. Server Actions (`src/app/actions.ts`)

These are the secure functions exposed to the client to interact with the server-side logic (AI flows and database).

| Action                         | Description                                                                                                     |
| ------------------------------ | --------------------------------------------------------------------------------------------------------------- |
| `generateCollectionAction`     | Validates input and calls the `generateCuratedCollections` flow. Triggered by the `CuratedCollection` component.    |
| `crawlFilmmakersAction`        | Validates the URL and calls the `crawlFilmmakerData` flow. Triggered by the `DiscoverFilmmakers` component.         |
| `submitFilmAction`             | Validates a film submission and saves it to the `filmSubmissions` collection in Firestore.                        |
| `submitRfpAction`              | Validates an RFP submission and saves it to the `rfpSubmissions` collection in Firestore.                           |
| `submitScreeningAction`        | Validates a screening submission and saves it to the `screeningSubmissions` collection in Firestore.                |

### 5.3. Firebase Services (`src/lib/firebase/`)

| File             | Description                                                                                                                                                            |
| ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `firestore.ts`   | Contains functions for interacting with Firestore: `addFilmmakers`, `addFilmSubmission`, `addRfpSubmission`, and `addScreeningSubmission`. Handles database writes.        |
| `firebase.ts`    | Contains the Firebase project configuration and initializes the Firebase app instance.                                                                                   |
| `types.ts`       | Defines the TypeScript types for the different submission forms (`FilmSubmission`, `RfpSubmission`, `ScreeningSubmission`), ensuring data consistency.                     |
