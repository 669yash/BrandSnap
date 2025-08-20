import { config } from 'dotenv';
config();

import '@/ai/flows/generate-ai-images.ts';
import '@/ai/flows/generate-content-calendar.ts';
import '@/ai/flows/generate-captions-and-hashtags.ts';
import '@/ai/flows/generate-image-prompt.ts';