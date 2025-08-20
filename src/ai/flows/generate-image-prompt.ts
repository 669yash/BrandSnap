'use server';

/**
 * @fileOverview Image prompt generation flow.
 *
 * - generateImagePrompt - A function that generates image prompts based on the campaign description and selected tone.
 * - GenerateImagePromptInput - The input type for the generateImagePrompt function.
 * - GenerateImagePromptOutput - The return type for the generateImagePrompt function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImagePromptInputSchema = z.object({
  campaignDescription: z
    .string()
    .describe('The description of the social media campaign.'),
  selectedTone: z.string().describe('The desired tone for the campaign.'),
});
export type GenerateImagePromptInput = z.infer<typeof GenerateImagePromptInputSchema>;

const GenerateImagePromptOutputSchema = z.object({
  imagePrompt: z.string().describe('The generated image prompt.'),
});
export type GenerateImagePromptOutput = z.infer<typeof GenerateImagePromptOutputSchema>;

export async function generateImagePrompt(input: GenerateImagePromptInput): Promise<GenerateImagePromptOutput> {
  return generateImagePromptFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImagePromptPrompt',
  input: {schema: GenerateImagePromptInputSchema},
  output: {schema: GenerateImagePromptOutputSchema},
  prompt: `You are an AI assistant specialized in generating image prompts for social media campaigns.

  Based on the following campaign description and selected tone, generate a detailed and creative image prompt that can be used to create visuals for the campaign.

  Campaign Description: {{{campaignDescription}}}
  Selected Tone: {{{selectedTone}}}

  Image Prompt:`, 
});

const generateImagePromptFlow = ai.defineFlow(
  {
    name: 'generateImagePromptFlow',
    inputSchema: GenerateImagePromptInputSchema,
    outputSchema: GenerateImagePromptOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
