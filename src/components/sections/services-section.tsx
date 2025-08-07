import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Bot, Wand2, BarChart, Film } from 'lucide-react';

const services = [
  {
    icon: <Wand2 className="h-10 w-10 text-primary transition-all duration-500 ease-out group-hover:text-accent group-hover:scale-125 group-hover:drop-shadow-[0_0_20px_hsl(var(--accent))]" />,
    title: 'Custom 3D Characters',
    description: 'Design and customize your own unique 3D characters to star in your animations. Endless possibilities.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-primary transition-all duration-500 ease-out group-hover:text-accent group-hover:scale-125 group-hover:drop-shadow-[0_0_20px_hsl(var(--accent))]" />,
    title: 'Trend Analysis',
    description: 'Leverage data-driven insights to create content that resonates with current trends and captivates audiences.',
  },
  {
    icon: <Film className="h-10 w-10 text-primary transition-all duration-500 ease-out group-hover:text-accent group-hover:scale-125 group-hover:drop-shadow-[0_0_20px_hsl(var(--accent))]" />,
    title: 'Full Production Suite',
    description: 'Access a complete suite of tools for editing, sound design, and special effects to perfect your 3D video content.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="w-full py-24 md:py-40 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            We provide a comprehensive suite of tools to help you create, share, and monetize your 3D content.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card key={service.title} className="group text-center p-4 transition-all duration-500 hover:-translate-y-4 border-transparent bg-background/30 backdrop-blur-md hover:bg-background/50 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.05),0_0_20px_hsl(var(--primary)/0.2)] [transform:perspective(1500px)] hover:[transform:translateZ(40px)_rotateX(2deg)] rounded-2xl relative">
              <div className="absolute -inset-px bg-gradient-to-br from-primary/30 to-accent/30 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl -z-10"></div>
              <CardHeader className="items-center">
                <div className="p-4 bg-primary/10 rounded-xl mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-[0_10px_20px_-10px_hsl(var(--primary))]">
                  {service.icon}
                </div>
                <CardTitle className="font-headline mt-4 text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
              <div className="absolute top-0 left-0 w-full h-full rounded-2xl ring-1 ring-inset ring-white/10 group-hover:ring-white/20 transition-all duration-500"></div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
