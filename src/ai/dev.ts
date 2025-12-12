import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-uploaded-medical-image.ts';
import '@/ai/flows/diagnose-symptoms-with-pdf-context.ts';