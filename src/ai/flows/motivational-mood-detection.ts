'use server';
/**
 * @fileOverview This file defines a Genkit flow for detecting the user's mood based on their focus rating and providing motivational messages.
 *
 * - detectMoodAndMotivate - An async function that takes a focus rating as input and returns a motivational message based on detected mood.
 * - MoodDetectionInput - The input type for the detectMoodAndMotivate function (focus rating).
 * - MoodDetectionOutput - The return type for the detectMoodAndMotivate function (motivational message).
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodDetectionInputSchema = z.object({
  focusRating: z
    .number()
    .min(1)
    .max(5)
    .describe('The focus rating given by the user after a study session (1-5).'),
});
export type MoodDetectionInput = z.infer<typeof MoodDetectionInputSchema>;

const MoodDetectionOutputSchema = z.object({
  mood: z.string().describe('The detected mood based on the focus rating.'),
  message: z.string().describe('A personalized motivational message.'),
});
export type MoodDetectionOutput = z.infer<typeof MoodDetectionOutputSchema>;

export async function detectMoodAndMotivate(input: MoodDetectionInput): Promise<MoodDetectionOutput> {
  return moodDetectionFlow(input);
}

const moodDetectionPrompt = ai.definePrompt({
  name: 'moodDetectionPrompt',
  input: {schema: MoodDetectionInputSchema},
  output: {schema: MoodDetectionOutputSchema},
  prompt: `Based on the user's focus rating (1-5), determine their mood and provide a motivational message.

Focus Rating: {{{focusRating}}}

If the focus rating is 1 or 2, the mood is "needs encouragement". Provide an encouraging message.
If the focus rating is 3, the mood is "neutral". Provide a neutral motivational message.
If the focus rating is 4 or 5, the mood is "celebratory". Provide a celebratory message.

Respond in JSON format:
{
  "mood": "[mood]",
  "message": "[motivational message]"
}`,
});

const moodDetectionFlow = ai.defineFlow(
  {
    name: 'moodDetectionFlow',
    inputSchema: MoodDetectionInputSchema,
    outputSchema: MoodDetectionOutputSchema,
  },
  async input => {
    const {output} = await moodDetectionPrompt(input);
    return output!;
  }
);
