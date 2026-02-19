'use server';
/**
 * @fileOverview The "Legacy Signal Recoverer" AI Agent.
 * 
 * Mission: Quantify professional history from legacy archives (Wayback Machine)
 * and convert it into high-fidelity signals for expert AI training.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Model, ModelSchema } from '@/lib/schemas/model';

const CrawlModelInputSchema = z.object({
  url: z.string().optional(),
  name: z.string().optional(),
  mode: z.enum(['LIVE', 'LEGACY', 'DETECTIVE']).default('LIVE'),
});

export type CrawlModelInput = z.infer<typeof CrawlModelInputSchema>;

const crawlPrompt = ai.definePrompt({
  name: 'crawlModelPrompt',
  input: {
    schema: z.object({
      mode: z.string(),
      pageContent: z.string(),
    }),
  },
  output: { schema: ModelSchema },
  prompt: `
You are a Digital Archaeologist and Broadcast Data Analyst. Your goal is to recover and quantify a human "Model" based on archived professional proof-of-work.

Mode: {{{mode}}}

### 1. METRIC EXTRACTION
- **COGNITIVE:** Software frameworks, proprietary mental models, system logic.
- **PHYSICAL:** Hardware proficiency, spatial skills.
- **SYNTHETIC:** AI tool usage, engineered prompts.

### 2. CLASSIFICATION
- **LOGIC_FLOW**, **VISUAL_SYNTH**, **QUANT_OPS**, or **BIO_STRAT**.

### 3. SYNTHETIC TRAINING POTENTIAL
Set \`trainingPotential\` to \`true\` if the source indicates deep domain expertise valuable for training expert AI agents.

### 4. OUTPUT PROTOCOL
Return strictly formatted JSON matching the Model schema.

### DATA CONTEXT:
{{{pageContent}}}
`,
});

export async function crawlModelData(input: CrawlModelInput): Promise<Model> {
  return crawlModelFlow(input);
}

const crawlModelFlow = ai.defineFlow(
  {
    name: 'crawlModelFlow',
    inputSchema: CrawlModelInputSchema,
    outputSchema: ModelSchema,
  },
  async ({ url, name, mode }) => {
    const pageContent = `Recovering historical signals for ${name || url} via ${mode} protocol... [Simulated Scan Result]`;

    const { output } = await crawlPrompt({ mode, pageContent });

    if (!output) throw new Error("Recovery failure: Signal lost.");
    return output as Model;
  }
);
