import {
  Calendar,
  Sparkles,
  Award,
  Crown,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const courses = [
  {
    title: '1 Month Program',
    description: 'A beginner-friendly program covering the essentials of acting. Includes 1 bonus program.',
    price: '₹1500',
    icon: Sparkles,
  },
  {
    title: '3 Month Program',
    description:
      'Build a strong foundation with our comprehensive 3-month acting program. Includes 3 bonus programs.',
    price: '₹4000',
    icon: Calendar,
  },
  {
    title: '6 Month Program',
    description:
      'Take your skills to the next level with our intensive 6-month acting program. Includes 6 bonus programs.',
    price: '₹8000',
    icon: Award,
  },
  {
    title: '12 Month Program',
    description:
      'A full year of regular programs to master your craft and prepare for a professional career.',
    price: '₹15000',
    icon: Crown,
  },
];

const CourseCatalog = () => {
  return (
    <section id="courses" className="bg-secondary">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold md:text-4xl">
            Our Courses
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            From foundational skills to specialized techniques, find the perfect
            course to elevate your craft. Free workshops included!
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => (
            <Card
              key={course.title}
              className="flex flex-col overflow-hidden transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <CardHeader className="flex flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-3">
                  <course.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-xl">
                  {course.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col">
                <p className="flex-grow text-muted-foreground">
                  {course.description}
                </p>
                <p className="mt-4 text-2xl font-bold text-primary">
                  {course.price}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCatalog;
