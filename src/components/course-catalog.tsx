import {
  Sparkles,
  Award,
  Calendar,
  Zap,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const courses = [
  {
    title: '1 Month Program',
    description: 'A beginner-friendly program covering the fundamentals of acting. Includes one special performance.',
    icon: Zap,
    price: '₹1500',
  },
  {
    title: '3 Months Program',
    description:
      'An intermediate program to build on your skills. Includes three performance opportunities.',
    icon: Sparkles,
    price: '₹4000',
  },
  {
    title: '6 Months Program',
    description:
      'A comprehensive program for serious learners. Includes six varied performance programs.',
    icon: Award,
    price: '₹8000',
  },
  {
    title: '12 Months Program',
    description:
      'Our most advanced, year-long program for aspiring professionals with regular performances.',
    icon: Calendar,
    price: '₹15000',
  },
];

const CourseCatalog = () => {
  return (
    <section id="courses" className="bg-muted">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Courses Available
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Choose from a range of programs designed to fit your goals. Free workshops included!
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <Card
              key={course.title}
              className="flex flex-col overflow-hidden border-border bg-background transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
            >
              <CardHeader className="flex-row items-start gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">
                    {course.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col">
                <CardDescription className="flex-grow text-base text-muted-foreground">
                  {course.description}
                </CardDescription>
                <div className="mt-4">
                  <p className="text-2xl font-bold text-foreground">{course.price}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <p className="mt-8 text-center text-lg text-muted-foreground">Limited Seats | All Age Groups Welcome</p>
      </div>
    </section>
  );
};

export default CourseCatalog;
