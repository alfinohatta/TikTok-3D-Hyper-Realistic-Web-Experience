import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';

const events = [
  {
    title: 'Creator Workshop: AI Animation',
    date: 'October 15, 2024',
    location: 'Online',
    description: 'Learn from the experts on how to maximize our AI tools for stunning 3D animations.',
  },
  {
    title: 'TikTok 3D Creator Contest',
    date: 'November 1-30, 2024',
    location: 'Global',
    description: 'Showcase your skills and win amazing prizes in our annual 3D animation contest.',
  },
  {
    title: 'Future of Content Summit',
    date: 'December 5, 2024',
    location: 'Los Angeles, CA',
    description: 'Join us for a day of talks and networking with the top minds in digital content creation.',
  },
];

export default function EventsSection() {
  return (
    <section id="events" className="w-full py-24 md:py-40 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Upcoming Events</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            Join our community at these exciting events for creators.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {events.map((event) => (
            <Card key={event.title} className="flex flex-col group transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4),inset_0_0_10px_rgba(255,255,255,0.1)] hover:-translate-y-4 hover:border-primary/50 bg-background/50 backdrop-blur-md border border-primary/20 [transform:perspective(1500px)] hover:[transform:translateZ(40px)] rounded-2xl">
              <CardHeader>
                <CardTitle className="font-headline text-xl">{event.title}</CardTitle>
                <CardDescription className="flex flex-col gap-2 pt-2 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{event.location}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{event.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_10px_20px_-10px_hsl(var(--primary)),0_5px_10px_-5px_hsl(var(--primary))] transition-all duration-300 transform group-hover:-translate-y-px">
                  Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
