
'use client';

import { useEffect, useRef, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Loader2 } from 'lucide-react';

import { submitInquiry } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';

const inquirySchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  age: z.coerce.number().min(1, { message: 'Please enter a valid age.' }),
  gender: z.string().min(1, { message: 'Please select your gender.' }),
  mobile: z.string().min(10, { message: 'Please enter a valid mobile number.' }),
  whatsapp: z.string().min(10, { message: 'Please enter a valid WhatsApp number.' }),
  email: z.string().email({ message: 'Please enter a valid email.' }),
  city: z.string().min(2, { message: 'Please enter your city.' }),
  experience: z.string().min(1, { message: 'Please select your experience level.' }),
  interestedCourses: z.array(z.string()).refine((value) => value.some((item) => item), {
    message: "You have to select at least one course.",
  }),
  availableTime: z.string().min(2, { message: 'Please specify your available time.' }),
  photo: z.any().optional(),
  whyJoin: z
    .string()
    .min(10, { message: 'Message must be at least 10 characters.' })
    .max(500, { message: 'Message must be less than 500 characters.' }),
});

type FormValues = z.infer<typeof inquirySchema>;

const initialState = {
  message: '',
  errors: {},
  reset: false,
};

const courses = [
    { id: 'Stage Acting', label: 'Stage Acting' },
    { id: 'Film Acting', label: 'Film Acting' },
    { id: 'Theatre Workshop', label: 'Theatre Workshop' },
    { id: 'Voice & Diction', label: 'Voice & Diction' },
  ];

const AdmissionInquiry = () => {
  const [state, formAction] = useActionState(submitInquiry, initialState);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      age: undefined,
      gender: '',
      mobile: '',
      whatsapp: '',
      email: '',
      city: '',
      experience: '',
      interestedCourses: [],
      availableTime: '',
      whyJoin: '',
    },
  });

  useEffect(() => {
    if (state.message && !state.errors) {
      toast({
        title: 'Success!',
        description: state.message,
      });
      if (state.reset) {
        form.reset();
      }
    } else if (state.message && state.errors) {
      toast({
        title: 'Error',
        description: 'Please check the form for errors.',
        variant: 'destructive',
      });
    }
  }, [state, toast, form]);

  return (
    <section id="admissions" className="bg-muted">
      <div className="container">
        <div className="mx-auto max-w-3xl">
          <Card className="border-border bg-background shadow-xl">
            <CardHeader className="text-center">
              <CardTitle className="font-headline text-4xl font-bold md:text-5xl">
                Register for Audition
              </CardTitle>
              <CardDescription className="pt-2 text-muted-foreground">
                Fill out the form below to register for an upcoming audition or to inquire about our programs.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Form {...form}>
                <form ref={formRef} action={formAction} className="space-y-8">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Name" {...field} />
                          </FormControl>
                          <FormMessage>{state?.errors?.name?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="age"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Age</FormLabel>
                          <FormControl>
                            <Input type="number" placeholder="Your Age" {...field} />
                          </FormControl>
                          <FormMessage>{state?.errors?.age?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="gender"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Gender</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="flex space-x-4"
                          >
                            <FormItem className="flex items-center space-x-2">
                              <FormControl>
                                <RadioGroupItem value="Male" />
                              </FormControl>
                              <FormLabel className="font-normal">Male</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2">
                              <FormControl>
                                <RadioGroupItem value="Female" />
                              </FormControl>
                              <FormLabel className="font-normal">Female</FormLabel>
                            </FormItem>
                            <FormItem className="flex items-center space-x-2">
                              <FormControl>
                                <RadioGroupItem value="Other" />
                              </FormControl>
                              <FormLabel className="font-normal">Other</FormLabel>
                            </FormItem>
                          </RadioGroup>
                        </FormControl>
                        <FormMessage>{state?.errors?.gender?.[0]}</FormMessage>
                      </FormItem>
                    )}
                  />
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="mobile"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Mobile Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="Your Mobile" {...field} />
                          </FormControl>
                          <FormMessage>{state?.errors?.mobile?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="whatsapp"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>WhatsApp Number</FormLabel>
                          <FormControl>
                            <Input type="tel" placeholder="Your WhatsApp" {...field} />
                          </FormControl>
                          <FormMessage>{state?.errors?.whatsapp?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} />
                          </FormControl>
                          <FormMessage>{state?.errors?.email?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="city"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>City / Location</FormLabel>
                          <FormControl>
                            <Input placeholder="Your City" {...field} />
                          </FormControl>
                           <FormMessage>{state?.errors?.city?.[0]}</FormMessage>
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="experience"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Acting Experience</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                          <FormControl>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your experience level" />
                            </SelectTrigger>
                          </FormControl>
                          <SelectContent>
                            <SelectItem value="Beginner">Beginner</SelectItem>
                            <SelectItem value="Intermediate">Intermediate</SelectItem>
                            <SelectItem value="Advanced">Advanced</SelectItem>
                          </SelectContent>
                        </Select>
                        <FormMessage>{state?.errors?.experience?.[0]}</FormMessage>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="interestedCourses"
                    render={() => (
                        <FormItem>
                        <div className="mb-4">
                            <FormLabel>Interested Course</FormLabel>
                            <FormDescription>
                            Select the courses you are interested in.
                            </FormDescription>
                        </div>
                        {courses.map((item) => (
                            <FormField
                            key={item.id}
                            control={form.control}
                            name="interestedCourses"
                            render={({ field }) => {
                                return (
                                <FormItem
                                    key={item.id}
                                    className="flex flex-row items-start space-x-3 space-y-0"
                                >
                                    <FormControl>
                                    <Checkbox
                                        {...field}
                                        name="interestedCourses"
                                        value={item.id}
                                        checked={field.value?.includes(item.id)}
                                        onCheckedChange={(checked) => {
                                        return checked
                                            ? field.onChange([...(field.value || []), item.id])
                                            : field.onChange(
                                                field.value?.filter(
                                                (value) => value !== item.id
                                                )
                                            );
                                        }}
                                    />
                                    </FormControl>
                                    <FormLabel className="font-normal">
                                    {item.label}
                                    </FormLabel>
                                </FormItem>
                                );
                            }}
                            />
                        ))}
                        <FormMessage>{state?.errors?.interestedCourses?.[0]}</FormMessage>
                        </FormItem>
                    )}
                    />
                  <FormField
                    control={form.control}
                    name="availableTime"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Available Time</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Weekends, Evenings after 6 PM" {...field} />
                        </FormControl>
                        <FormMessage>{state?.errors?.availableTime?.[0]}</FormMessage>
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="photo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Upload Photo (Optional)</FormLabel>
                        <FormControl>
                          <Input type="file" {...field} />
                        </FormControl>
                        <FormDescription>Please upload a recent headshot.</FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="whyJoin"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Why do you want to join acting?</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Tell us about your acting goals..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage>{state?.errors?.whyJoin?.[0]}</FormMessage>
                      </FormItem>
                    )}
                  />
                  <SubmitButton />
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" className="w-full" size="lg" aria-disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Submitting...
        </>
      ) : (
        'Submit Registration'
      )}
    </Button>
  );
}

export default AdmissionInquiry;
