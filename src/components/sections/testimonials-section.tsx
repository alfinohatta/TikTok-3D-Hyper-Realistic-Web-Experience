import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

const testimonials = [
  {
    name: 'CreativeQueen',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@creative_q',
    quote: 'TikTok 3D has revolutionized my content. The animation tools are pure magic! I can now create amazing videos that were impossible before.',
  },
  {
    name: 'ViralVince',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@vince_viral',
    quote: 'The quality of the 3D characters is insane. My engagement has skyrocketed since I started using these animations in my skits.',
  },
  {
    name: 'FutureFilms',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@future.films',
    quote: 'As a small studio, this platform gives us access to production tools that are usually out of reach. It\'s a game-changer for independent creators.',
  },
  {
    name: 'StyleSorcerer',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@stylesorcery',
    quote: 'The hyper-realistic textures and lighting options are unparalleled. My fashion lookbooks now feel like they\'re straight out of a blockbuster movie. My brand has never looked better.',
  },
  {
    name: 'GamerVerse',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@gamerverse_official',
    quote: 'I use TikTok 3D to create epic cutscenes for my gaming channel. The level of detail you can achieve is breathtaking, and my subscribers think I have a massive studio behind me!',
  },
  {
    name: 'ArtisanAlchemist',
    avatar: 'https://placehold.co/48x48.png',
    handle: '@artisan.alchemy',
    quote: 'This tool bridges the gap between imagination and reality. The depth and immersion I can create in my digital sculptures now feel so real, it\'s like you can almost touch them.',
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="w-full py-24 md:py-40 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 blur-3xl opacity-30"></div>
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_hsl(var(--primary-hsl)/0.2)] [text-shadow:0_0_20px_hsl(var(--primary)/0.3),_0_2px_4px_rgba(0,0,0,0.2)]">What Creators Are Saying</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(255,255,255,0.1)]">
            Our community is at the heart of everything we do.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {testimonials.map((testimonial, index) => (
            <Card key={testimonial.name} className="relative flex flex-col justify-between p-6 bg-background/50 backdrop-blur-xl border border-white/10 shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] transition-all duration-700 hover:shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5),inset_0_0_20px_rgba(255,255,255,0.1)] hover:-translate-y-6 group [transform:perspective(2000px)] hover:[transform:translateZ(100px)_rotateX(10deg)]"
              style={{ transitionDelay: `${index * 100}ms` }}
            >
               <div className="absolute -inset-px bg-gradient-to-br from-primary/20 to-accent/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-2xl -z-10"></div>
               <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-2xl group-hover:ring-white/20 transition-all duration-500"></div>

              <CardContent className="p-0 [transform-style:preserve-3d] [transform:translateZ(20px)]">
                <p className="text-lg text-foreground mb-6 drop-shadow-sm [text-shadow:0_1px_4px_rgba(0,0,0,0.3)]">"{testimonial.quote}"</p>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-primary/50 shadow-xl transition-all duration-500 group-hover:scale-125 group-hover:shadow-primary/50 group-hover:[transform:translateZ(20px)]">
                    <AvatarImage src={testimonial.avatar} alt={testimonial.name} data-ai-hint="person portrait" />
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.handle}</p>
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
