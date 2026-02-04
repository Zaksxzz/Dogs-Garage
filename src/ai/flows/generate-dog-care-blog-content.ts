'use server';
/**
 * @fileOverview A blog content generation AI agent for a car workshop.
 *
 * - generateCarCareBlogContent - A function that generates blog content about car care.
 * - GenerateCarCareBlogContentInput - The input type for the generateCarCareBlogContent function.
 * - GenerateCarCareBlogContentOutput - The return type for the generateCarCareBlogContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateCarCareBlogContentInputSchema = z.object({
  topic: z.string().describe('The topic of the car care blog post.'),
  keywords: z.string().describe('Keywords to include in the blog post.'),
  style: z.string().describe('The writing style of the blog post (e.g., informative, friendly, technical).'),
  length: z.string().describe('The desired length of the blog post (e.g., short, medium, long).'),
});
export type GenerateCarCareBlogContentInput = z.infer<typeof GenerateCarCareBlogContentInputSchema>;

const GenerateCarCareBlogContentOutputSchema = z.object({
  title: z.string().describe('The title of the blog post.'),
  content: z.string().describe('The generated blog content, including maintenance tips, product recommendations, and expert advice.'),
});
export type GenerateCarCareBlogContentOutput = z.infer<typeof GenerateCarCareBlogContentOutputSchema>;

export async function generateCarCareBlogContent(input: GenerateCarCareBlogContentInput): Promise<GenerateCarCareBlogContentOutput> {
  return generateCarCareBlogContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCarCareBlogContentPrompt',
  input: {schema: GenerateCarCareBlogContentInputSchema},
  output: {schema: GenerateCarCareBlogContentOutputSchema},
  prompt: `You are a blog writer specializing in car care and maintenance, writing for "Dogs Garage".

  You will generate a blog post about the given topic, incorporating the provided keywords and adhering to the specified writing style and length.
  The blog post should include maintenance tips, product recommendations, and expert advice for car owners.

  Topic: {{{topic}}}
  Keywords: {{{keywords}}}
  Style: {{{style}}}
  Length: {{{length}}}

  Blog Post:
  `,
});

const generateCarCareBlogContentFlow = ai.defineFlow(
  {
    name: 'generateCarCareBlogContentFlow',
    inputSchema: GenerateCarCareBlogContentInputSchema,
    outputSchema: GenerateCarCareBlogContentOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
