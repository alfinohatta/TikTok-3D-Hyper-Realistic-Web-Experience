import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowRight } from 'lucide-react';

const collections = [
  {
    title: 'Dance Challenges',
    image: 'https://placehold.co/400x300.png',
    hint: 'person dancing'
  },
  {
    title: 'Comedy Skits',
    image: 'https://placehold.co/400x300.png',
    hint: 'funny character'
  },
  {
    title: 'Fashion & Style',
    image: 'https://placehold.co/400x300.png',
    hint: 'fashion model'
  },
  {
    title: 'Sci-Fi Worlds',
    image: 'https://placehold.co/400x300.png',
    hint: 'futuristic city'
  },
  {
    title: 'Fantasy Adventures',
    image: 'https://placehold.co/400x300.png',
    hint: 'knight dragon'
  },
  {
    title: 'Sports Highlights',
    image: 'https://placehold.co/400x300.png',
    hint: 'soccer goal'
  },
];

export default function CollectionsSection() {
  return (
    <section id="collections" className="w-full py-24 md:py-40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">3D Animation Collections</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            Explore our curated collections of 3D motion animations, showcasing diverse styles and popular trends.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {collections.map((item) => (
            <Card key={item.title} className="overflow-hidden group transition-all duration-500 hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.4),inset_0_0_10px_rgba(255,255,255,0.1)] hover:-translate-y-5 border-primary/20 bg-background/50 backdrop-blur-sm [transform:perspective(1800px)] hover:[transform:translateZ(50px)_rotateX(4deg)] rounded-2xl">
              <CardHeader className="p-0">
                <div className="relative h-60 w-full [transform-style:preserve-3d] group-hover:[transform:rotateY(-10deg)_rotateX(10deg)_translateZ(20px)_scale(1.1)] transition-transform duration-700 ease-out">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-125"
                    data-ai-hint={item.hint}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>
                  <div className="absolute inset-0 ring-2 ring-inset ring-white/10 group-hover:ring-white/20 transition-all duration-500"></div>
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
                <div className="flex justify-between items-center mt-4">
                  <Badge variant="secondary" className="shadow-md border-primary/20 text-primary font-bold bg-primary/10">New</Badge>
                  <div className="flex items-center gap-1 text-muted-foreground group-hover:text-primary transition-colors font-semibold">
                    <span>View</span>
                    <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
