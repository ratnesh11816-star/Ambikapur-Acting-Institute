import {
  BookOpen,
  Clapperboard,
  MicVocal,
  Star,
  Swords,
  Theater,
  Users,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const courses = [
  {
    title: 'Introduction to Acting',
    description:
      'Master the fundamentals of acting, including stage presence, voice, and movement.',
    faculty: 'Mr. Anupam Kher',
    icon: Theater,
  },
  {
    title: 'Intermediate Acting',
    description:
      'Deepen your craft with scene study, character development, and ensemble work.',
    faculty: 'Ms. Shabana Azmi',
    icon: Users,
  },
  {
    title: 'Advanced Acting',
    description:
      'For the serious actor. Focus on advanced techniques and performance projects.',
    faculty: 'Mr. Naseeruddin Shah',
    icon: Star,
  },
  {
    title: 'Stage Combat',
    description:
      'Learn safe and effective techniques for unarmed and armed stage combat.',
    faculty: 'Mr. Vidyut Jammwal',
    icon: Swords,
  },
  {
    title: 'Method Acting',
    description:
      'Explore the immersive techniques of method acting to create authentic characters.',
    faculty: 'Mr. Irrfan Khan (In Memoriam)',
    icon: BookOpen,
  },
  {
    title: 'Screen Acting',
    description:
      'Adapt your skills for the camera with on-set training and performance for film/TV.',
    faculty: 'Mr. Rajkummar Rao',
    icon: Clapperboard,
  },
  {
    title: 'Voice and Diction',
    description:
      'Develop a powerful and flexible voice for the stage and screen.',
    faculty: 'Ms. Ratna Pathak Shah',
    icon: MicVocal,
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
            course to elevate your craft.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
                <p className="mt-4 text-sm font-semibold">
                  Faculty: {course.faculty}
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
