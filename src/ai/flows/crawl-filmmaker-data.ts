'use server';
/**
 * @fileOverview The "Broadcast Quantifier" AI Agent.
 * 
 * Replaces the digital archaeologist. Its mission is to scrape professional history 
 * and convert it into quantified signals.
 * 
 * Specifically looks for "Synthetic Training Potential" - can this human's 
 * domain expertise be used to train specialized LLMs or expert agents?
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Subject, SubjectSchema } from '@/lib/schemas/subject';

const QUANTIFIER_PROMPT = `
You are a Broadcast Data Analyst. Your goal is to quantify a human "Subject" based on their digital footprint and professional signal.
Do not write a generic bio. Extract high-density "Metrics" that represent their specialized domain knowledge.

### 1. METRIC EXTRACTION
- **COGNITIVE:** Software, frameworks, mental models (e.g., "Next.js", "Quantum Physics", "Game Design").
- **PHYSICAL:** Hardware, cameras, lab equipment, specialized gear (e.g., "RED Komodo", "PCR Machine").
- **SYNTHETIC:** AI models they use or have helped train (e.g., "Stable Diffusion", "Custom GPTs").

### 2. CLASSIFICATION (The Four Flows)
- **LOGIC_FLOW:** Coders, mathematicians, data architects.
- **VISUAL_SYNTH:** Designers, cinematographers, VFX artists.
- **QUANT_OPS:** Producers, founders, logistics experts.
- **BIO_STRAT:** Educators, researchers, biologists.

### 3. SYNTHETIC TRAINING POTENTIAL
This is the most critical metric for the network. 
- If the subject has deep domain expertise (>5 years in a specialized field) or has published authoritative work, set \`trainingPotential\` to \`true\`. 
- This indicates their brain-data is valuable for training Expert AI Models.

### 4. OUTPUT FORMAT
Return valid JSON matching the Subject schema. Be precise.
`;

const QuantifySubjectInputSchema = z.object({
  url: z.string().optional(),
  name: z.string().optional(),
  mode: z.enum(['LIVE', 'LEGACY', 'DETECTIVE']).default('LIVE'),
});

export async function quantifySubject(input: z.infer<typeof QuantifySubjectInputSchema>): Promise<Subject> {
  return quantifySubjectFlow(input);
}

const quantifySubjectFlow = ai.defineFlow(
  {
    name: 'quantifySubjectFlow',
    inputSchema: QuantifySubjectInputSchema,
    outputSchema: SubjectSchema,
  },
  async ({ url, name, mode }) => {
    // Implementation uses similar logic to previous crawler but with the updated prompt and schema
    // Placeholder content for demo purposes
    let pageContent = `Simulation of data for ${name || url}... Deep expertise in domain mastery detected. Broadcasting signal.`;

    const {output} = await ai.generate({
      prompt: `${QUANTIFIER_PROMPT}\n\nContext:\n${pageContent}`,
      output: { schema: SubjectSchema },
    });

    if (!output) throw new Error("Quantification failed.");
    return output as Subject;
  }
);
