'use server';
/**
 * @fileOverview Generates social media captions and hashtags for a campaign.
 *
 * - generateCaptionsAndHashtags - A function that generates social media captions and hashtags.
 * - GenerateCaptionsAndHashtagsInput - The input type for the generateCaptionsAndHashtags function.
 * - GenerateCaptionsAndHashtagsOutput - The return type for the generateCaptionsAndHashtags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCaptionsAndHashtagsInputSchema = z.object({
  campaignDescription: z.string().describe('The description of the campaign.'),
  tone: z.string().describe('The desired tone of the captions and hashtags.'),
  platform: z.string().describe('The social media platform for which the content is being generated.'),
  productDetails: z.string().describe('Details of the product features to weave into the captions.'),
});
export type GenerateCaptionsAndHashtagsInput = z.infer<typeof GenerateCaptionsAndHashtagsInputSchema>;

const GenerateCaptionsAndHashtagsOutputSchema = z.object({
  captions: z.array(z.string()).describe('An array of social media captions.'),
  hashtags: z.array(z.string()).describe('An array of relevant hashtags.'),
});
export type GenerateCaptionsAndHashtagsOutput = z.infer<typeof GenerateCaptionsAndHashtagsOutputSchema>;

export async function generateCaptionsAndHashtags(input: GenerateCaptionsAndHashtagsInput): Promise<GenerateCaptionsAndHashtagsOutput> {
  return generateCaptionsAndHashtagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCaptionsAndHashtagsPrompt',
  input: {schema: GenerateCaptionsAndHashtagsInputSchema},
  output: {schema: GenerateCaptionsAndHashtagsOutputSchema},
  prompt: `You are a social media expert. Generate social media captions and hashtags appropriate to the campaign, tone, and platform, leveraging details of product features.

Campaign Description: {{{campaignDescription}}}
Tone: {{{tone}}}
Platform: {{{platform}}}
Product Details: {{{productDetails}}}

Captions:
Hashtags:`, // Use generic names that apply to all platforms
});

const generateCaptionsAndHashtagsFlow = ai.defineFlow(
  {
    name: 'generateCaptionsAndHashtagsFlow',
    inputSchema: GenerateCaptionsAndHashtagsInputSchema,
    outputSchema: GenerateCaptionsAndHashtagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
