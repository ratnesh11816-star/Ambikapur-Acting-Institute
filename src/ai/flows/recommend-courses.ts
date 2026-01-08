// RecommendCoursesBasedOnExperience story implementation.
'use server';
/**
 * @fileOverview AI-powered course recommendation flow.
 *
 * This file defines a Genkit flow that suggests suitable acting courses to prospective students
 * based on their experience level and interests. It uses an LLM to identify the right courses.
 *
 * - recommendCourses - A function that takes student's experience and interests as input and returns
 *                      a list of recommended courses.
 * - RecommendCoursesInput - The input type for the recommendCourses function.
 * - RecommendCoursesOutput - The return type for the recommendCourses function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendCoursesInputSchema = z.object({
  experienceLevel: z
    .string()
    .describe('The experience level of the student (e.g., beginner, intermediate, advanced).'),
  interests: z
    .string()
    .describe('The interests of the student in acting (e.g., stage combat, method acting, screen acting).'),
});
export type RecommendCoursesInput = z.infer<typeof RecommendCoursesInputSchema>;

const RecommendCoursesOutputSchema = z.object({
  recommendedCourses: z
    .array(z.string())
    .describe('A list of course names recommended for the student.'),
});
export type RecommendCoursesOutput = z.infer<typeof RecommendCoursesOutputSchema>;

export async function recommendCourses(input: RecommendCoursesInput): Promise<RecommendCoursesOutput> {
  return recommendCoursesFlow(input);
}

const recommendCoursesPrompt = ai.definePrompt({
  name: 'recommendCoursesPrompt',
  input: {schema: RecommendCoursesInputSchema},
  output: {schema: RecommendCoursesOutputSchema},
  prompt: `You are an AI assistant that recommends acting courses to students based on their experience level and interests.

  Experience Level: {{{experienceLevel}}}
  Interests: {{{interests}}}

  Based on the student's experience level and interests, recommend a list of courses that would be suitable for them.
  The courses offered are: Introduction to Acting, Intermediate Acting, Advanced Acting, Stage Combat, Method Acting, Screen Acting, Voice and Diction.
  Return the courses in an array.`,
});

const recommendCoursesFlow = ai.defineFlow(
  {
    name: 'recommendCoursesFlow',
    inputSchema: RecommendCoursesInputSchema,
    outputSchema: RecommendCoursesOutputSchema,
  },
  async input => {
    const {output} = await recommendCoursesPrompt(input);
    return output!;
  }
);
