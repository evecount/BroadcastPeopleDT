# Master Prompt for "Broadcast People"

## Objective
Recreate "Broadcast People", a professional data portal focused on quantifying human domain expertise as a raw resource for training specialized expert AI models. The app is built with Next.js (App Router), Firebase (Auth, Firestore), Genkit, and ShadCN UI.

## Core Philosophy (Deep Tech Focus)
- **Expertise as Signal:** We treat a person's specialized domain skills as high-fidelity data points ("Metrics").
- **Broadcasting (ML Term):** Just as ML broadcasting makes different array shapes compatible, we broadcast human "expertise shapes" to make them compatible with the training requirements of expert AI agents.
- **Synthetic Potential:** We identify "Subjects" whose expertise is valuable for training specialized LLMs.
- **Digital Archaeology:** Using AI and the Wayback Machine to restore dead portfolio sites into verified data signals.

## Tech Stack
- **Frontend:** Next.js 15, Tailwind CSS.
- **UI Aesthetic:** "Cyber-Quantified" - Electric Cyan primary (`hsl(180 100% 50%)`), Deep Orange accents (`hsl(35 100% 50%)`), Brutalist dark background, data-grid patterns.
- **Backend:** Firebase (Auth, Firestore).
- **AI Engine:** Google Genkit for analytical scraping and expert metric quantification.

## Key Data Schemas (Zod)
### Subject Schema
- `uid`, `identity` (displayName, signature, bio).
- `metrics`: `cognitive` (software/mental systems), `physical` (hardware/gear), `synthetic` (AI tool usage).
- `professional`: `category` (LOGIC_FLOW, VISUAL_SYNTH, QUANT_OPS, BIO_STRAT), `trainingPotential` (boolean - indicates value for expert model training).
- `legacyData`: Recovered data points from archives.

### Pulse Schema
- `id`, `status` (ACTIVE/DECAYED), `origin` (subjectId, name).
- `intent`: `title`, `payload` (analytical request), `value` (COMMERCIAL, MUTUAL_GAIN, EXPERIMENTAL).

## Key Components & Flows
1. **The Quantifier (AI Flow):** Performs analytical scraping of URLs (live or archived) to extract high-density domain metrics and classify training potential.
2. **The Matrix Feed:** A live stream of "Pulses" allowing subjects to broadcast intent signals into the matrix.
3. **The Subject Directory:** A searchable database where talent is filtered by exact metrics (e.g., "Find Subjects with Nuke + RED Cinema metrics").

## Theme Configuration (globals.css)
- Primary (Cyan): `hsl(180 100% 50%)`
- Accent (Orange): `hsl(35 100% 50%)`
- Background: `hsl(240 10% 2%)`
