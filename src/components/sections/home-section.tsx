import { Button } from "@/components/ui/button";
import Image from 'next/image';

export default function HomeSection() {
  return (
    <section id="home" className="w-full py-24 md:py-40 bg-gradient-to-br from-background via-secondary/30 to-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAzMiAzMiIgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiBmaWxsPSJub25lIiBzdHJva2U9ImhzbCgxOTAgOTUlIDYwJSAvIDAuMDUpIj48cGF0aCBkPSJNMCAuNWgzMm0tMTYgMTZ2MTYiLz48L3N2Zz4=')] opacity-50"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-10"></div>
      
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-headline tracking-tighter text-foreground drop-shadow-[0_8px_16px_rgba(0,0,0,0.2)] [text-shadow:0_0_20px_hsl(var(--primary)/0.5),_0_2px_4px_rgba(0,0,0,0.2)]">
              Hyper-Realistic 3D, <br/> Redefined.
            </h1>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto md:mx-0 drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
              Dive into the next dimension of content. TikTok 3D merges culture with cutting-edge technology, letting you create and explore breathtaking 3D animations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" asChild className="shadow-[0_10px_20px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_30px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:-translate-y-1">
                <a href="#pricing">Start Creating</a>
              </Button>
              <Button size="lg" variant="outline" asChild className="shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 bg-background/50 backdrop-blur-sm border-primary/30 hover:bg-primary/10">
                <a href="#collections">Explore Collections</a>
              </Button>
            </div>
          </div>
          <div className="relative w-full h-80 md:h-[500px] [transform:perspective(2000px)] group">
             <Image
                src="https://placehold.co/600x500.png"
                alt="3D Character Animation"
                fill
                className="object-cover rounded-3xl shadow-[0_45px_70px_-25px_rgba(0,0,0,0.4)] transition-transform duration-700 ease-out [transform:rotateY(30deg)_rotateX(15deg)] group-hover:[transform:rotateY(0)_rotateX(0)_translateZ(60px)_scale(1.1)]"
                data-ai-hint="futuristic character"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-3xl pointer-events-none transition-transform duration-700 ease-out [transform:translateZ(0)] group-hover:[transform:translateZ(60px)_scale(1.1)]"></div>
              <div className="absolute inset-0 rounded-3xl ring-2 ring-inset ring-white/10 group-hover:ring-white/20 transition-all duration-700 [transform:translateZ(0)] group-hover:[transform:translateZ(60px)_scale(1.1)]"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
