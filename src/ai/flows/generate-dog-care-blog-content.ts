'use server';
/**
 * @fileOverview A blog content generation AI agent.
 *
 * - generateDogCareBlogContent - A function that generates blog content about dog care.
 * - GenerateDogCareBlogContentInput - The input type for the generateDogCareBlogContent function.
 * - GenerateDogCareBlogContentOutput - The return type for the generateDogCareBlogContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDogCareBlogContentInputSchema = z.object({
  topic: z.string().describe('The topic of the dog care blog post.'),
  keywords: z.string().describe('Keywords to include in the blog post.'),
  style: z.string().describe('The writing style of the blog post (e.g., informative, friendly, humorous).'),
  length: z.string().describe('The desired length of the blog post (e.g., short, medium, long).'),
});
export type GenerateDogCareBlogContentInput = z.infer<typeof GenerateDogCareBlogContentInputSchema>;

const GenerateDogCareBlogContentOutputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  content: z.string().describe('The generated blog content, including product and service recommendations and lifehacks.'),
});
export type GenerateDogCareBlogContentOutput = z.infer<typeof GenerateDogCareBlogContentOutputSchema>;

export async function generateDogCareBlogContent(input: GenerateDogCareBlogContentInput): Promise<GenerateDogCareBlogContentOutput> {
  return generateDogCareBlogContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDogCareBlogContentPrompt',
  input: {schema: GenerateDogCareBlogContentInputSchema},
  output: {schema: GenerateDogCareBlogContentOutputSchema},
  prompt: `You are a blog writer specializing in dog care, writing for "Dogs Garage".

  You will generate a blog post about the given topic, incorporating the provided keywords and adhering to the specified writing style and length.
  The blog post should include product and service recommendations, and useful lifehacks for pet owners.

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}
  Style: {{{style}}}
  Length: {{{length}}}

  Blog Post:
  `,
});

const generateDogCareBlogContentFlow = ai.defineFlow(
  {
    name: 'generateDogCareBlogContentFlow',
    inputSchema: GenerateDogCareBlogContentInputSchema,
    outputSchema: GenerateDogCareBlogContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
