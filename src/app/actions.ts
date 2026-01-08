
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
  age: z.coerce.number().min(1, { message: 'Please enter a valid age.' }),
  gender: z.string().min(1, { message: 'Please select your gender.' }),
  mobile: z.string().min(10, { message: 'Please enter a valid mobile number.'}),
  whatsapp: z.string().min(10, { message: 'Please enter a valid WhatsApp number.'}),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  city: z.string().min(2, { message: 'Please enter your city.' }),
  experience: z.string().min(1, { message: 'Please select your experience level.' }),
  interestedCourses: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one course.",
  }),
  availableTime: z.string().min(2, { message: 'Please specify your available time.' }),
  whyJoin: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(500, { message: 'Message must be less than 500 characters.' }),
});

export async function submitInquiry(prevState: any, formData: FormData) {
  
  const interestedCourses = formData.getAll('interestedCourses').filter(course => course !== 'on');
  
  const validatedFields = inquirySchema.safeParse({
    name: formData.get('name'),
    age: formData.get('age'),
    gender: formData.get('gender'),
    mobile: formData.get('mobile'),
    whatsapp: formData.get('whatsapp'),
    email: formData.get('email'),
    city: formData.get('city'),
    experience: formData.get('experience'),
    interestedCourses: interestedCourses,
    availableTime: formData.get('availableTime'),
    whyJoin: formData.get('whyJoin'),
  });

  if (!validatedFields.success) {
    console.log(validatedFields.error.flatten().fieldErrors);
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Validation failed. Please check the form.',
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
