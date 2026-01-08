'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2, Loader2, Lightbulb } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getCourseRecommendations } from '@/app/actions';

const formSchema = z.object({
  experienceLevel: z.string().min(1, 'Please select your experience level.'),
  interests: z
    .string()
    .min(3, 'Please describe your interests.')
    .max(100, 'Please keep your interests under 100 characters.'),
});

type FormValues = z.infer<typeof formSchema>;
type RecommendedCourses = { recommendedCourses: string[] };

const AiRecommender = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<RecommendedCourses | null>(null);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      experienceLevel: '',
      interests: '',
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setRecommendations(null);
    setError(null);

    const result = await getCourseRecommendations(values);

    if (result.success && result.data) {
      setRecommendations(result.data);
    } else {
      setError(result.error || 'An unknown error occurred.');
    }

    setIsLoading(false);
  };

  return (
    <section id="recommender" className="container">
      <div className="mx-auto max-w-4xl">
        <div className="mb-12 text-center">
          <Wand2 className="mx-auto mb-4 h-10 w-10 text-primary" />
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            AI Course Advisor
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Not sure where to start? Let our AI assistant recommend the perfect
            courses for you based on your experience and interests.
          </p>
        </div>

        <Card className="bg-card shadow-lg">
          <CardContent className="p-6 md:p-8">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="experienceLevel"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Experience Level</FormLabel>
                        <Select
                          onValueChange={field.onChange}
                          defaultValue={field.value}
                          disabled={isLoading}
                        >
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="e.g., Beginner" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">
                              Intermediate
                            </SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interests"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Your Interests</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="e.g., stage combat, screen acting"
                            {...field}
                            disabled={isLoading}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Getting Recommendations...
                    </>
                  ) : (
                    'Find My Courses'
                  )}
                </Button>
              </form>
            </Form>

            {error && (
              <div className="mt-6 rounded-md border border-destructive/50 bg-destructive/10 p-4 text-center text-sm text-destructive">
                {error}
              </div>
            )}

            {recommendations && recommendations.recommendedCourses.length > 0 && (
              <div className="mt-8">
                <h3 className="flex items-center justify-center font-headline text-xl font-semibold">
                  <Lightbulb className="mr-2 h-5 w-5 text-accent" />
                  Your Recommended Courses
                </h3>
                <div className="mt-4 flex flex-wrap justify-center gap-3">
                  {recommendations.recommendedCourses.map((course) => (
                    <div
                      key={course}
                      className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"
                    >
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default AiRecommender;
