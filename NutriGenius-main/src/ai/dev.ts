import { config } from 'dotenv';
config();

import '@/ai/flows/generate-recipe-from-ingredients.ts';
import '@/ai/flows/tailor-recipes-to-weight-goals.ts';
import '@/ai/flows/generate-diet-plan.ts';
import '@/ai/flows/nutrition-assistant-flow.ts';
