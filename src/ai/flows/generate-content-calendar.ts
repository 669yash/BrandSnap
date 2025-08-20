'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a 7-day content calendar with post ideas, captions, and visuals tailored to campaign goals.
 *
 * - generateContentCalendar - A function that generates a 7-day content calendar.
 * - GenerateContentCalendarInput - The input type for the generateContentCalendar function.
 * - GenerateContentCalendarOutput - The return type for the generateContentCalendar function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateContentCalendarInputSchema = z.object({
  companyName: z.string().describe('The name of the company.'),
  productDetails: z.string().describe('Details about the product or service.'),
  campaignSpecifics: z.string().describe('Specific details about the campaign.'),
  desiredTone: z.string().describe('The desired tone of the content (e.g., funny, serious, professional).'),
  targetAudience: z.string().describe('Description of the target audience.'),
});

export type GenerateContentCalendarInput = z.infer<typeof GenerateContentCalendarInputSchema>;

const ContentCalendarDaySchema = z.object({
  day: z.string().describe('Day of the week'),
  postIdea: z.string().describe('Idea for the social media post.'),
  caption: z.string().describe('Suggested caption for the post.'),
  visualDescription: z.string().describe('Description of the visual for the post.'),
});

const GenerateContentCalendarOutputSchema = z.object({
  calendar: z.array(ContentCalendarDaySchema).describe('A 7-day content calendar.'),
});

export type GenerateContentCalendarOutput = z.infer<typeof GenerateContentCalendarOutputSchema>;

export async function generateContentCalendar(input: GenerateContentCalendarInput): Promise<GenerateContentCalendarOutput> {
  return generateContentCalendarFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateContentCalendarPrompt',
  input: {schema: GenerateContentCalendarInputSchema},
  output: {schema: GenerateContentCalendarOutputSchema},
  prompt: `You are a social media marketing expert. Generate a 7-day content calendar tailored to the following campaign goals.

  Company Name: {{{companyName}}}
  Product Details: {{{productDetails}}}
  Campaign Specifics: {{{campaignSpecifics}}}
  Desired Tone: {{{desiredTone}}}
  Target Audience: {{{targetAudience}}}

  Each day should include a post idea, a suggested caption, and a description of the visual.

  The output should be a JSON object with a "calendar" field, which is an array of 7 objects.  Each object in the calendar array has these fields:
  - day: Day of the week.
  - postIdea: Idea for the social media post.
  - caption: Suggested caption for the post.
  - visualDescription: Description of the visual for the post.`,
});

const generateContentCalendarFlow = ai.defineFlow(
  {
    name: 'generateContentCalendarFlow',
    inputSchema: GenerateContentCalendarInputSchema,
    outputSchema: GenerateContentCalendarOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
