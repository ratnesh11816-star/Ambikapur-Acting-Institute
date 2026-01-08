import { Calendar, Ticket, Clapperboard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const events = [
  {
    title: 'Auditions: "The Echoes of Silence"',
    date: 'October 28, 2024',
    description:
      'Open auditions for our upcoming flagship stage production. Prepare a 2-minute monologue. All are welcome.',
    category: 'Audition',
    icon: Ticket,
  },
  {
    title: 'Workshop: Acting for the Camera Masterclass',
    date: 'November 12, 2024',
    description:
      'An intensive one-day workshop with renowned film director Akash Sharma. Limited spots available.',
    category: 'Workshop',
    icon: Clapperboard,
  },
  {
    title: 'Annual Stage Show: "Rangmanch"',
    date: 'December 15, 2024',
    description:
      'Our biggest annual event showcasing the incredible talent of our students. Tickets will be available soon.',
    category: 'Event',
    icon: Calendar,
  },
];

const NewsEvents = () => {
  return (
    <section id="events" className="container">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-4xl font-bold md:text-5xl">
          Auditions & Events
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Your chance to shine. Stay updated with our upcoming auditions, shows, and workshops.
        </p>
      </div>
      <div className="mx-auto max-w-4xl space-y-8">
        {events.map((event) => (
          <Card
            key={event.title}
            className="border-border bg-background transition-all duration-300 hover:shadow-lg hover:border-primary/50"
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <Badge variant={event.category === 'Audition' ? 'default' : 'secondary'}>{event.category}</Badge>
                  <CardTitle className="font-headline text-xl">
                    {event.title}
                  </CardTitle>
                </div>
                <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
                  <event.icon className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription>{event.description}</CardDescription>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground sm:hidden">
                <event.icon className="h-4 w-4" />
                <span>{event.date}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};

export default NewsEvents;
