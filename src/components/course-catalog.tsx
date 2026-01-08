import {
  Sparkles,
  Clapperboard,
  MicVocal,
  Accessibility,
  Theater,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const courses = [
  {
    title: 'Acting for Stage',
    description: 'Master the craft of stage performance, from classical plays to contemporary drama. Develop presence, voice, and movement.',
    icon: Theater,
  },
  {
    title: 'Film Acting',
    description:
      'Learn the nuances of acting for the camera. Understand scene work, character development, and on-set etiquette.',
    icon: Clapperboard,
  },
  {
    title: 'Voice & Diction',
    description:
      'Enhance your vocal projection, clarity, and articulation. Build a powerful and versatile voice for any performance.',
    icon: MicVocal,
  },
  {
    title: 'Body Language',
    description:
      'Unlock the power of non-verbal communication. Use physicality to create compelling and believable characters.',
    icon: Accessibility,
  },
   {
    title: 'Theatre Workshops',
    description:
      'Participate in intensive workshops focusing on specific skills like improv, mime, and production design.',
    icon: Sparkles,
  },
];

const CourseCatalog = () => {
  return (
    <section id="courses" className="bg-muted">
      <div className="container">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-4xl font-bold md:text-5xl">
            Our Core Programs
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Explore our specialized courses designed to shape you into a versatile and confident performer.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <Card
              key={course.title}
              className="flex flex-col overflow-hidden border-border bg-background transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20"
            >
              <CardHeader className="flex-row items-center gap-4">
                <div className="rounded-full bg-primary/10 p-4">
                  <course.icon className="h-8 w-8 text-primary" />
                </div>
                <div>
                  <CardTitle className="font-headline text-2xl">
                    {course.title}
                  </CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex flex-grow flex-col">
                <CardDescription className="flex-grow text-muted-foreground">
                  {course.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CourseCatalog;
