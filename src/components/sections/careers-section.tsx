import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MapPin, Briefcase, ArrowRight } from 'lucide-react';

const jobs = [
  {
    title: 'Senior 3D Animator',
    location: 'Los Angeles, CA',
    department: 'Creative'
  },
  {
    title: 'AI Research Scientist',
    location: 'Mountain View, CA',
    department: 'Engineering'
  },
  {
    title: 'Product Manager, Creator Tools',
    location: 'New York, NY',
    department: 'Product'
  },
  {
    title: 'Community Manager',
    location: 'Remote',
    department: 'Marketing'
  }
];

export default function CareersSection() {
  return (
    <section id="careers" className="w-full py-24 md:py-40 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Join Our Team</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            Lead with curiosity and move at the speed of culture. Make a real impact on a rapidly expanding company as you grow your career.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {jobs.map((job) => (
            <Card key={job.title} className="group transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.05)] hover:-translate-y-4 hover:border-primary/50 bg-background/50 backdrop-blur-md border border-primary/20 [transform:perspective(1500px)] hover:[transform:translateZ(40px)] rounded-2xl">
              <CardHeader>
                <CardTitle className="font-headline text-xl group-hover:text-primary transition-colors">{job.title}</CardTitle>
                <CardDescription className="flex flex-col sm:flex-row gap-2 sm:gap-4 pt-2 text-muted-foreground">
                   <div className="flex items-center gap-2">
                    <Briefcase className="h-4 w-4" />
                    <span>{job.department}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{job.location}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" className="group-hover:bg-primary group-hover:text-primary-foreground group-hover:shadow-[0_10px_20px_-10px_hsl(var(--primary)),0_5px_10px_-5px_hsl(var(--primary))] transition-all duration-300 transform group-hover:-translate-y-px">
                  Apply Now <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
