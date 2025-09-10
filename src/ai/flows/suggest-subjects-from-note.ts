'use server';

/**
 * @fileOverview Suggests subjects from a learning note using AI.
 *
 * - suggestSubjectsFromNote - A function that suggests subjects based on a learning note.
 * - SuggestSubjectsFromNoteInput - The input type for the suggestSubjectsFromNote function.
 * - SuggestSubjectsFromNoteOutput - The return type for the suggestSubjectsFromNote function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestSubjectsFromNoteInputSchema = z.object({
  learningNote: z
    .string()
    .describe('The learning note provided by the user after the study session.'),
});
export type SuggestSubjectsFromNoteInput = z.infer<
  typeof SuggestSubjectsFromNoteInputSchema
>;

const SuggestSubjectsFromNoteOutputSchema = z.object({
  suggestedSubject: z
    .string()
    .describe('The subject suggested by the AI based on the learning note.'),
});
export type SuggestSubjectsFromNoteOutput = z.infer<
  typeof SuggestSubjectsFromNoteOutputSchema
>;

export async function suggestSubjectsFromNote(
  input: SuggestSubjectsFromNoteInput
): Promise<SuggestSubjectsFromNoteOutput> {
  return suggestSubjectsFromNoteFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestSubjectsFromNotePrompt',
  input: {schema: SuggestSubjectsFromNoteInputSchema},
  output: {schema: SuggestSubjectsFromNoteOutputSchema},
  prompt: `You are an AI assistant designed to suggest the subject studied based on a learning note provided by the user.

  Given the following learning note, suggest the most relevant subject:

  Learning Note: {{{learningNote}}}
  
  Subject:`,
});

const suggestSubjectsFromNoteFlow = ai.defineFlow(
  {
    name: 'suggestSubjectsFromNoteFlow',
    inputSchema: SuggestSubjectsFromNoteInputSchema,
    outputSchema: SuggestSubjectsFromNoteOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
