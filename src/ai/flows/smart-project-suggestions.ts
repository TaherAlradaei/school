'use server';

/**
 * @fileOverview AI-powered tool to suggest relevant projects to showcase based on the user's requirements.
 *
 * - smartProjectSuggestions - A function that handles the project suggestion process.
 * - SmartProjectSuggestionsInput - The input type for the smartProjectSuggestions function.
 * - SmartProjectSuggestionsOutput - The return type for the smartProjectSuggestions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartProjectSuggestionsInputSchema = z.object({
  userRequirements: z
    .string()
    .describe('A description of the user\u0027s needs and project requirements.'),
  projectGallery: z
    .array(z.string())
    .describe('An array of project descriptions available in the project gallery.'),
});
export type SmartProjectSuggestionsInput = z.infer<typeof SmartProjectSuggestionsInputSchema>;

const SmartProjectSuggestionsOutputSchema = z.object({
  suggestedProjects: z
    .array(z.string())
    .describe('An array of the most relevant project descriptions from the project gallery.'),
});
export type SmartProjectSuggestionsOutput = z.infer<typeof SmartProjectSuggestionsOutputSchema>;

export async function smartProjectSuggestions(input: SmartProjectSuggestionsInput): Promise<SmartProjectSuggestionsOutput> {
  return smartProjectSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartProjectSuggestionsPrompt',
  input: {schema: SmartProjectSuggestionsInputSchema},
  output: {schema: SmartProjectSuggestionsOutputSchema},
  prompt: `You are an expert in matching user requirements to relevant project examples.

Given the following user requirements:
{{userRequirements}}

And the following project gallery:
{{#each projectGallery}}- {{{this}}}\n{{/each}}

Suggest the most relevant projects from the project gallery that best match the user requirements. Return only the project descriptions.
`,
});

const smartProjectSuggestionsFlow = ai.defineFlow(
  {
    name: 'smartProjectSuggestionsFlow',
    inputSchema: SmartProjectSuggestionsInputSchema,
    outputSchema: SmartProjectSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
