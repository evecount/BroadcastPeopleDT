import { config } from 'dotenv';
config();

import '@/ai/flows/generate-curated-collections.ts';
import '@/ai/flows/quantify-model-flow.ts';
import '@/ai/flows/crawl-filmmaker-data.ts';
