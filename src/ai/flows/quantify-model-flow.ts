'use server';
/**
 * @fileOverview The "Broadcast Quantifier" AI Agent.
 * 
 * Mission: Quantify professional history from diverse data modalities 
 * and convert it into high-fidelity signals for expert AI training.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Model, ModelSchema } from '@/lib/schemas/model';

const QuantifyModelInputSchema = z.object({
  url: z.string().optional(),
  name: z.string().optional(),
  mode: z.enum(['TEXT', 'AUDIO', 'VIDEO']).default('TEXT'),
});

export type QuantifyModelInput = z.infer<typeof QuantifyModelInputSchema>;

const quantifyPrompt = ai.definePrompt({
  name: 'quantifyModelPrompt',
  input: {
    schema: z.object({
      mode: z.string(),
      contextSignal: z.string(),
    }),
  },
  output: { schema: ModelSchema },
  prompt: `
You are a Broadcast Data Analyst. Your goal is to quantify a human "Model" based on a provided data feed (TEXT, AUDIO, or VIDEO).

Do not write a generic bio. Your output must be high-density, analytical metrics.

### MODALITY CONTEXT: {{{mode}}}
- If **TEXT**: Focus on software mastery, proprietary workflows, and logical frameworks.
- If **AUDIO**: Focus on communication domain, vocal-led expertise, and teaching capacity.
- If **VIDEO**: Focus on physical gear mastery, visual composition, spatial logic, and motion-based metrics.

### 1. METRIC EXTRACTION (The Metric Matrix)
- **COGNITIVE:** Software frameworks, proprietary mental models, system logic.
- **PHYSICAL:** Hardware proficiency (cameras, labs, robots), spatial skills.
- **SYNTHETIC:** AI tool usage, engineered prompts, curation datasets.

### 2. CLASSIFICATION (Data Alignment)
- **LOGIC_FLOW:** Systems architects, developers, mathematicians.
- **VISUAL_SYNTH:** Designers, cinematographers, VFX artists.
- **QUANT_OPS:** Logistics experts, production heads.
- **BIO_STRAT:** Educators, researchers, domain teachers.

### 3. SYNTHETIC TRAINING POTENTIAL
Set \`trainingPotential\` to \`true\` if the source indicates verifiable deep domain expertise valuable for training expert AI agents.

### 4. OUTPUT PROTOCOL
Return strictly formatted JSON matching the Model schema.

### DATA FEED CONTEXT:
{{{contextSignal}}}
`,
});

export async function quantifyModel(input: QuantifyModelInput): Promise<Model> {
  return quantifyModelFlow(input);
}

const quantifyModelFlow = ai.defineFlow(
  {
    name: 'quantifyModelFlow',
    inputSchema: QuantifyModelInputSchema,
    outputSchema: ModelSchema,
  },
  async ({ url, name, mode }) => {
    const contextSignal = `Uplink established for ${mode} feed at ${url || name}... Initiating deep scan of professional metrics.`;

    const { output } = await quantifyPrompt({ mode, contextSignal });

    if (!output) throw new Error("Quantification failure: Signal lost.");
    return output as Model;
  }
);
