
'use server';
/**
 * @fileOverview The "Broadcast Quantifier" AI Agent.
 * 
 * mission is to quantify professional history 
 * and convert it into high-fidelity data signals for expert AI model training.
 * 
 * Focus: "Synthetic Training Potential" - extracting domain-specific metrics 
 * that indicate a model's value for specialized expert agents.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';
import { Model, ModelSchema } from '@/lib/schemas/model';

const QUANTIFIER_PROMPT = `
You are a Broadcast Data Analyst. Your goal is to quantify a human "Model" based on their digital footprint and professional proof-of-work.

Do not write a generic bio or marketing summary. Your output must be high-density, analytical data. 

### 1. METRIC EXTRACTION (The Metric Matrix)
- **COGNITIVE:** Extract software mastery, specific frameworks, proprietary workflows, and specialized mental models (e.g., "Deep Learning Architectures", "Nuke Composite Logic", "Game Design Systems").
- **PHYSICAL:** Extract hardware proficiency, cameras, laboratory equipment, or specialized physical gear (e.g., "RED Cinema Ecosystem", "CRISPR Kits", "Industrial Robotics").
- **SYNTHETIC:** Identify AI models they currently use, prompts they've engineered, or datasets they've helped curate (e.g., "Stable Diffusion fine-tuning", "Custom GPT Architecture").

### 2. CLASSIFICATION (Data Alignment)
- **LOGIC_FLOW:** Systems architects, developers, mathematicians, logic-based producers.
- **VISUAL_SYNTH:** High-end designers, cinematographers, VFX artists, spatial architects.
- **QUANT_OPS:** Logistics experts, production heads, quantitative researchers.
- **BIO_STRAT:** Educators, researchers, biologists, domain-specific teachers.

### 3. SYNTHETIC TRAINING POTENTIAL
This is the core signal for the network. 
- If the model demonstrates deep, verifiable domain expertise (>5 years) or has produced authoritative output in a specialized field, set \`trainingPotential\` to \`true\`. 
- High potential models possess "latent brain data" valuable for training the next generation of Expert AI Models.

### 4. OUTPUT PROTOCOL
Return a strictly formatted JSON object matching the Model schema. Ensure the bio is a concise, high-density professional signature.
`;

const QuantifyModelInputSchema = z.object({
  url: z.string().optional(),
  name: z.string().optional(),
  mode: z.enum(['LIVE', 'LEGACY', 'DETECTIVE']).default('LIVE'),
});

export async function quantifyModel(input: z.infer<typeof QuantifyModelInputSchema>): Promise<Model> {
  return quantifyModelFlow(input);
}

const quantifyModelFlow = ai.defineFlow(
  {
    name: 'quantifyModelFlow',
    inputSchema: QuantifyModelInputSchema,
    outputSchema: ModelSchema,
  },
  async ({ url, name, mode }) => {
    // Placeholder content for demo purposes
    let pageContent = `Uplink established for ${name || url}... Initiating deep scan of professional metrics. Domain-specific signals detected. Extracting high-fidelity expertise data.`;

    const {output} = await ai.generate({
      prompt: `${QUANTIFIER_PROMPT}\n\nContext:\n${pageContent}`,
      output: { schema: ModelSchema },
    });

    if (!output) throw new Error("Quantification failure: Signal lost.");
    return output as Model;
  }
);
