'use server';

/**
 * @fileOverview AI-powered restaurant and dish recommendations based on current trends.
 *
 * - getTrendingRecommendations - A function that generates trending restaurant and dish recommendations.
 * - TrendingRecommendationsInput - The input type for the getTrendingRecommendations function.
 * - TrendingRecommendationsOutput - The return type for the getTrendingRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrendingRecommendationsInputSchema = z.object({
  userPreferences: z
    .string()
    .optional()
    .describe('Optional user preferences to tailor recommendations.'),
});
export type TrendingRecommendationsInput = z.infer<typeof TrendingRecommendationsInputSchema>;

const TrendingRecommendationsOutputSchema = z.object({
  trendingRestaurants: z
    .array(z.string())
    .describe('A list of trending restaurants.'),
  trendingDishes: z.array(z.string()).describe('A list of trending dishes.'),
  category: z.string().describe('Category of trending food.'),
});
export type TrendingRecommendationsOutput = z.infer<typeof TrendingRecommendationsOutputSchema>;

export async function getTrendingRecommendations(
  input: TrendingRecommendationsInput
): Promise<TrendingRecommendationsOutput> {
  return trendingRecommendationsFlow(input);
}

const trendingRecommendationsPrompt = ai.definePrompt({
  name: 'trendingRecommendationsPrompt',
  input: {schema: TrendingRecommendationsInputSchema},
  output: {schema: TrendingRecommendationsOutputSchema},
  prompt: `You are a food trend expert. Provide a list of trending restaurants and dishes, and the category of trending food.

  Consider user preferences if provided: {{{userPreferences}}}

  Format your response as a JSON object.
  Restaurants should be restaurant names, not locations or cuisine types.
  Dishes should be specific dishes, not ingredients or general types of food.`,
});

const trendingRecommendationsFlow = ai.defineFlow(
  {
    name: 'trendingRecommendationsFlow',
    inputSchema: TrendingRecommendationsInputSchema,
    outputSchema: TrendingRecommendationsOutputSchema,
  },
  async input => {
    const {output} = await trendingRecommendationsPrompt(input);
    return output!;
  }
);
