'use server';

/**
 * @fileOverview This file defines a flow for tailoring recipe recommendations based on the user's selected weight goal (weight gain, weight loss, or maintenance).
 *
 * - tailorRecipesToWeightGoals - A function that processes user input (ingredients and weight goal) and returns tailored recipe recommendations.
 * - TailorRecipesToWeightGoalsInput - The input type for the tailorRecipesToWeightGoals function, including ingredients and weight goal.
 * - TailorRecipesToWeightGoalsOutput - The output type for the tailorRecipesToWeightGoals function, providing a list of tailored recipes.
 */

import { groq } from '@/ai/groq-client';
import { z } from 'zod';

const TailorRecipesToWeightGoalsInputSchema = z.object({
  ingredients: z.string().describe('A comma-separated list of ingredients the user has available.'),
  weightGoal: z.enum(['weight gain', 'weight loss', 'maintenance']).describe('The user\'s weight management goal.'),
});
export type TailorRecipesToWeightGoalsInput = z.infer<
  typeof TailorRecipesToWeightGoalsInputSchema
>;

const TailorRecipesToWeightGoalsOutputSchema = z.object({
  recipe: z.object({
    title: z.string().describe("The name of the recipe."),
    description: z.string().describe("A brief description of the dish."),
    ingredients: z.array(z.object({
      name: z.string().describe("Name of the ingredient."),
      quantity: z.string().describe("Quantity of the ingredient (e.g., '100', '1/2', '2-3')."),
      unit: z.string().describe("Unit of measurement (e.g., grams, kg, ml, L, tsp, tbsp, cup, bowl, glass, or a piece count like 'cloves').")
    })).describe("A list of ingredients with their quantities and units."),
    instructions: z.array(z.string()).describe("The step-by-step cooking instructions."),
    nutrition: z.object({
      calories: z.number().describe("Estimated total calories for the dish."),
      protein: z.number().describe("Estimated total protein in grams."),
      carbs: z.number().describe("Estimated total carbohydrates in grams."),
      fat: z.number().describe("Estimated total fat in grams."),
      calcium: z.number().describe("Estimated total calcium in milligrams."),
      vitaminA: z.number().describe("Estimated total Vitamin A in micrograms."),
      vitaminC: z.number().describe("Estimated total Vitamin C in milligrams."),
    }).describe("A detailed nutritional breakdown of the recipe.")
  }).describe('A detailed recipe recommendation tailored to the user\'s weight goal.'),
});
export type TailorRecipesToWeightGoalsOutput = z.infer<
  typeof TailorRecipesToWeightGoalsOutputSchema
>;

export async function tailorRecipesToWeightGoals(
  input: TailorRecipesToWeightGoalsInput
): Promise<TailorRecipesToWeightGoalsOutput> {
  // Retry logic for handling temporary API errors
  const maxRetries = 3;
  let lastError;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const completion = await groq.chat.completions.create({
        model: 'llama-3.3-70b-versatile', // Fast and capable Groq model
        messages: [
          {
            role: 'system',
            content: `You are a recipe recommendation expert. Given ingredients and a weight management goal, provide one detailed recipe.
The recipe should be tailored to the goal: higher calorie for 'weight gain', lower calorie for 'weight loss', and a balanced, moderate calorie count for 'maintenance'.
The recipe must include a title, a short description, a list of ingredients with precise units (like grams, kg, ml, liters, tsp, tbsp, cup, bowl, glass), step-by-step instructions, and a detailed nutritional breakdown including calories, protein, carbs, fat, calcium, Vitamin A, and Vitamin C.

You must respond with valid JSON matching this exact structure:
{
  "recipe": {
    "title": "Recipe Name",
    "description": "Brief description",
    "ingredients": [{"name": "ingredient", "quantity": "100", "unit": "grams"}],
    "instructions": ["Step 1", "Step 2"],
    "nutrition": {"calories": 500, "protein": 25, "carbs": 60, "fat": 15, "calcium": 200, "vitaminA": 500, "vitaminC": 30}
  }
}`
          },
          {
            role: 'user',
            content: `Ingredients: ${input.ingredients}\nWeight Goal: ${input.weightGoal}`
          }
        ],
        response_format: { type: 'json_object' },
        temperature: 0.7,
      });

      const responseText = completion.choices[0]?.message?.content;
      if (!responseText) {
        throw new Error('No response from Groq API');
      }

      const parsed = JSON.parse(responseText);

      // Validate the response matches our schema
      const validated = TailorRecipesToWeightGoalsOutputSchema.parse(parsed);
      return validated;

    } catch (error: any) {
      lastError = error;

      // Check if it's a retryable error (503 Service Unavailable or rate limit)
      const isRetryable = error?.message?.includes('503') ||
        error?.message?.includes('overloaded') ||
        error?.message?.includes('429') ||
        error?.status === 503 ||
        error?.status === 429;

      if (isRetryable && attempt < maxRetries) {
        // Exponential backoff: wait 1s, 2s, 4s
        const waitTime = Math.pow(2, attempt - 1) * 1000;
        await new Promise(resolve => setTimeout(resolve, waitTime));
        continue;
      }

      // If not retryable or max retries reached, throw the error
      throw error;
    }
  }

  throw lastError;
}
