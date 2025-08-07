import Image from 'next/image';

export default function AboutSection() {
  return (
    <section id="about" className="w-full py-24 md:py-40 bg-gradient-to-b from-background to-secondary/30">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-24 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">About TikTok 3D</h2>
            <p className="text-lg text-muted-foreground drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
              TikTok is the world's leading destination for short-form video. Our platform is built to help imaginations thrive, and this is doubly true for the teams that make TikTok possible. With TikTok 3D, we are pushing the boundaries of creativity by empowering creators with state-of-the-art tools to produce stunning 3D animations.
            </p>
            <p className="text-muted-foreground drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
              Our employees lead with curiosity and move at the speed of culture. Combined with our company's flat structure, you'll be given dynamic opportunities to make a real impact on a rapidly expanding company as you grow your career. We are pioneering the next wave of digital content.
            </p>
          </div>
          <div className="relative w-full h-96 md:h-[500px] rounded-3xl group [transform:perspective(2000px)]">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl group-hover:scale-105 transition-transform duration-500 blur-3xl opacity-50 group-hover:opacity-80"></div>
            <Image
              src="https://placehold.co/600x500.png"
              alt="About TikTok 3D"
              fill
              className="object-cover rounded-3xl transition-transform duration-700 ease-out group-hover:scale-110 [transform:rotateY(-25deg)_rotateX(10deg)] group-hover:[transform:rotateY(0)_rotateX(0)_translateZ(50px)] shadow-[0_45px_70px_-25px_rgba(0,0,0,0.4),_0_0_20px_rgba(255,255,255,0.2)_inset]"
              data-ai-hint="team collaboration"
            />
             <div className="absolute inset-0 rounded-3xl ring-2 ring-inset ring-white/20 group-hover:ring-white/30 transition-all duration-500 [transform:translateZ(0)] group-hover:[transform:translateZ(50px)]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
