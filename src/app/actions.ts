
'use server';

import { z } from 'zod';
import {
  recommendCourses,
  type RecommendCoursesInput,
} from '@/ai/flows/recommend-courses';

export async function getCourseRecommendations(input: RecommendCoursesInput) {
  try {
    const result = await recommendCourses(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting course recommendations:', error);
    return {
      success: false,
      error: 'An unexpected error occurred. Please try again later.',
    };
  }
}

const inquirySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  message: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(500, { message: 'Message must be less than 500 characters.' }),
});

export async function submitInquiry(prevState: any, formData: FormData) {
  const validatedFields = inquirySchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    message: formData.get('message'),
  });

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed.',
    };
  }

  // In a real app, you would save this data to a database.
  console.log('New Admission Inquiry:', validatedFields.data);

  return {
    message: 'Thank you! Your inquiry has been submitted successfully.',
    errors: {},
    reset: true,
  };
}
