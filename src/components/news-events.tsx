import { Calendar, Mic, Clapperboard } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Theater = ({ className }: { className?: string }) => (
  <svg
    className={className}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm20 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM12 3v10" />
    <path d="M6 13h12" />
    <path d="M3 13a9 9 0 0 0 18 0" />
  </svg>
);

const events = [
  {
    title: 'Open Auditions for "A Midsummer Night\'s Dream"',
    date: 'October 25, 2024',
    description:
      'We are holding open auditions for our winter production. All students are encouraged to audition.',
    category: 'Audition',
    icon: Theater,
  },
  {
    title: 'Workshop: Acting for Commercials',
    date: 'November 5, 2024',
    description:
      'Join guest director Priya Mehta for a one-day intensive workshop on the nuances of acting for commercials.',
    category: 'Workshop',
    icon: Clapperboard,
  },
  {
    title: 'Guest Speaker: National Award Winner',
    date: 'November 18, 2024',
    description:
      'An exclusive session with a celebrated national award-winning actor. Q&A to follow.',
    category: 'Event',
    icon: Mic,
  },
];

const NewsEvents = () => {
  return (
    <section id="events" className="container">
      <div className="mb-12 text-center">
        <h2 className="font-headline text-3xl font-bold md:text-4xl">
          News & Events
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
          Stay updated with the latest announcements, workshops, and auditions
          at AAI.
        </p>
      </div>
      <div className="mx-auto max-w-4xl space-y-8">
        {events.map((event) => (
          <Card
            key={event.title}
            className="transition-all duration-300 hover:shadow-lg"
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <Badge variant={event.category === 'Audition' ? 'default' : 'secondary'}>{event.category}</Badge>
                  <CardTitle className="font-headline text-xl">
                    {event.title}
                  </CardTitle>
                </div>
                <div className="hidden items-center gap-2 text-sm text-muted-foreground sm:flex">
                  <Calendar className="h-4 w-4" />
                  <span>{event.date}</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{event.description}</p>
              <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground sm:hidden">
                <Calendar className="h-4 w-4" />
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
