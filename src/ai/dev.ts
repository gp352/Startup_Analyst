import { config } from 'dotenv';
config();

// All AI flows are defined here
import '@/ai/flows/generate-deal-notes.ts';
import '@/ai/flows/benchmark-against-peers.ts';
import '@/ai/flows/flag-risk-indicators.ts';
import '@/ai/flows/summarize-growth-potential.ts';
