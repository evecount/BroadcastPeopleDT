# Master Prompt for "Broadcast People"

## Objective
Recreate "Broadcast People", a professional network focused on quantifying domain expertise as a raw resource for training expert AI models. The app is built with Next.js (App Router), Firebase (Auth, Firestore), Genkit, and ShadCN UI.

## Core Philosophy
- **Expertise as Signal:** We treat a person's specialized skills as high-fidelity data points ("Metrics").
- **Broadcasting (ML Term):** Just as ML broadcasting makes different array shapes compatible, we broadcast human "data shapes" (expertise) to make them compatible with AI training requirements.
- **Synthetic Potential:** We identify "Subjects" whose expertise is valuable for training specialized LLMs or expert AI agents.
- **Digital Archaeology:** Using AI and the Wayback Machine to restore dead portfolio sites into verified data signals.

## Tech Stack
- **Frontend:** Next.js 15, Tailwind CSS.
- **UI Aesthetic:** "Cyber-Quantified" - Electric Cyan primary (`hsl(180 100% 50%)`), Deep Orange accents (`hsl(35 100% 50%)`), Brutalist dark background, data-grid patterns.
- **Backend:** Firebase (Auth, Firestore).
- **AI Engine:** Google Genkit for intelligent scraping and "Expert Metric" quantification.

## Key Data Schemas (Zod)
### Subject Schema
- `uid`, `identity` (displayName, signature, bio).
- `metrics`: `cognitive` (software/mental), `physical` (hardware), `synthetic` (AI tools).
- `professional`: `category` (LOGIC_FLOW, VISUAL_SYNTH, QUANT_OPS, BIO_STRAT), `trainingPotential` (boolean).
- `legacyData`: Recovered portfolio items.

### Pulse Schema
- `id`, `status` (ACTIVE/DECAYED), `origin` (subjectId, name).
- `intent`: `title`, `payload` (message), `value` (COMMERCIAL, MUTUAL_GAIN, EXPERIMENTAL).

## Key Components & Flows
1. **The Quantifier (AI Flow):** Scrapes a URL (live or archived) and extracts domain-specific metrics and classifies the subject's training potential.
2. **The Matrix Feed:** A live stream of "Pulses" allowing subjects to broadcast their current intent to the network.
3. **The Subject Directory:** A searchable database where talent is filtered by exact metrics (e.g., "Find Subjects with Nuke + RED Komodo metrics").

## Theme Configuration (globals.css)
- Primary (Cyan): `hsl(180 100% 50%)`
- Accent (Orange): `hsl(35 100% 50%)`
- Background: `hsl(240 10% 2%)`
