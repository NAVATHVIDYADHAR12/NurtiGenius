'use server';
/**
 * @fileOverview A nutrition assistant chatbot flow.
 *
 * - nutritionAssistantFlow - A function that handles the chat conversation.
 * - NutritionAssistantInput - The input type for the nutritionAssistantFlow function.
 * - NutritionAssistantOutput - The return type for the nutritionAssistantFlow function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const NutritionAssistantInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    parts: z.array(z.object({
      text: z.string(),
    })),
  })).describe('The conversation history.'),
});
export type NutritionAssistantInput = z.infer<typeof NutritionAssistantInputSchema>;

const NutritionAssistantOutputSchema = z.object({
  response: z.string().describe('The assistant\'s response.'),
});
export type NutritionAssistantOutput = z.infer<typeof NutritionAssistantOutputSchema>;

const prompt = ai.definePrompt({
  name: 'nutritionAssistantPrompt',
  input: { schema: NutritionAssistantInputSchema },
  output: { schema: NutritionAssistantOutputSchema },
  prompt: `You are a friendly and helpful AI nutrition assistant. Your goal is to help users track their calorie and nutrient intake.

Here is the conversation history:
{{#each history}}
- {{role}}: {{#each parts}}{{text}}{{/each}}
{{/each}}

Based on the history and the user's latest message, provide a helpful response.

If you have information about consumed food, compare it to a daily goal of 2500 calories, 100g protein, 300g carbs, and 70g fat.

Keep your responses concise and easy to understand.
`,
});

const nutritionAssistantFlow = ai.defineFlow(
  {
    name: 'nutritionAssistantFlow',
    inputSchema: NutritionAssistantInputSchema,
    outputSchema: NutritionAssistantOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return { response: output!.response };
  }
);


export async function nutritionAssistantFlowWrapper(
  input: {
    history: {
      role: 'user' | 'assistant';
      content: string;
    }[];
  }
): Promise<NutritionAssistantOutput> {
  const historyForGenkit = input.history.map((message) => ({
    role: message.role === 'assistant' ? 'model' as const : 'user' as const,
    parts: [{ text: message.content }],
  }));

  return nutritionAssistantFlow({ history: historyForGenkit });
}