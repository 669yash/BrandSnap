'use server';

/**
 * @fileOverview AI image generation flow for content calendar posts.
 *
 * - generateAIImages - A function that generates AI images for content calendar posts.
 * - GenerateAIImagesInput - The input type for the generateAIImages function.
 * - GenerateAIImagesOutput - The return type for the generateAIImages function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateAIImagesInputSchema = z.object({
  postDescription: z.string().describe('The description of the content calendar post.'),
  campaignDescription: z.string().describe('The overall campaign description.'),
  desiredTone: z.string().describe('The desired tone for the campaign.'),
});
export type GenerateAIImagesInput = z.infer<typeof GenerateAIImagesInputSchema>;

const GenerateAIImagesOutputSchema = z.object({
  imageUrl: z.string().describe('The generated image URL as a data URI.'),
});
export type GenerateAIImagesOutput = z.infer<typeof GenerateAIImagesOutputSchema>;

export async function generateAIImages(input: GenerateAIImagesInput): Promise<GenerateAIImagesOutput> {
  return generateAIImagesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateAIImagesPrompt',
  input: {schema: GenerateAIImagesInputSchema},
  output: {schema: GenerateAIImagesOutputSchema},
  prompt: `You are an AI image generation expert. Your task is to create a visual representation of a social media post based on the provided description, campaign context, and desired tone.

  Post Description: {{{postDescription}}}
  Campaign Description: {{{campaignDescription}}}
  Desired Tone: {{{desiredTone}}}

  Generate a compelling image that captures the essence of the post and aligns with the overall campaign strategy. The image should be visually appealing and suitable for use on social media platforms.

  Ensure the generated image URL is properly encoded as a data URI.
  `,
});

const generateAIImagesFlow = ai.defineFlow(
  {
    name: 'generateAIImagesFlow',
    inputSchema: GenerateAIImagesInputSchema,
    outputSchema: GenerateAIImagesOutputSchema,
  },
  async input => {
    const {media} = await ai.generate({
      // IMPORTANT: ONLY the googleai/gemini-2.0-flash-preview-image-generation model is able to generate images. You MUST use exactly this model to generate images.
      model: 'googleai/gemini-2.0-flash-preview-image-generation',

      prompt: input.postDescription + ". " + input.campaignDescription + ". The tone is " + input.desiredTone + ".",

      config: {
        responseModalities: ['TEXT', 'IMAGE'], // MUST provide both TEXT and IMAGE, IMAGE only won't work
      },
    });

    return {imageUrl: media!.url!};
  }
);
