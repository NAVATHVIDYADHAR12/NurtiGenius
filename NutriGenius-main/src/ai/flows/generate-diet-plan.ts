'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a 7-day diet plan based on user's health goals, weight, and height.
 *
 * - generateDietPlan - A function that processes user input and returns a 7-day diet plan.
 * - GenerateDietPlanInput - The input type for the generateDietPlan function.
 * - GenerateDietPlanOutput - The output type for the generateDietPlan function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateDietPlanInputSchema = z.object({
  weight: z.number().describe('The user\'s weight in kilograms.'),
  height: z.number().describe('The user\'s height in centimeters.'),
  dietGoal: z.enum(['weight loss', 'weight gain', 'maintenance', 'muscle gain', 'good skin', 'good gut', 'sleep quality']).describe('The user\'s primary diet and health goal.'),
});
export type GenerateDietPlanInput = z.infer<typeof GenerateDietPlanInputSchema>;

const GenerateDietPlanOutputSchema = z.object({
  plan: z.array(z.object({
    day: z.number().describe("The day number, from 1 to 7."),
    meals: z.array(z.object({
        meal: z.string().describe("The name of the meal (e.g., Breakfast, Lunch, Dinner, Snack)."),
        recipe: z.string().describe("A simple recipe or description of the meal."),
    })).describe("A list of meals for the day.")
  })).describe("The 7-day diet plan.")
});
export type GenerateDietPlanOutput = z.infer<typeof GenerateDietPlanOutputSchema>;

export async function generateDietPlan(
  input: GenerateDietPlanInput
): Promise<GenerateDietPlanOutput> {
  return generateDietPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDietPlanPrompt',
  input: { schema: GenerateDietPlanInputSchema },
  output: { schema: GenerateDietPlanOutputSchema },
  prompt: `You are an expert nutritionist. Create a simple 7-day diet plan for a user with the following details:
- Weight: {{{weight}}} kg
- Height: {{{height}}} cm
- Primary Goal: {{{dietGoal}}}

For each day, provide distinct, simple, and healthy meal suggestions for Breakfast, Lunch, and Dinner. The recipes should be easy to follow.
Do not include calorie counts or macronutrient breakdowns. Just provide the meal name and a simple recipe for it.
Structure the output according to the output schema.
`,
});

const generateDietPlanFlow = ai.defineFlow(
  {
    name: 'generateDietPlanFlow',
    inputSchema: GenerateDietPlanInputSchema,
    outputSchema: GenerateDietPlanOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
