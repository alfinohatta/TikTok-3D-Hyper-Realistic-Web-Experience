import { Clapperboard } from "lucide-react";

const partners = [
  'Creative Minds Inc.',
  'Future Tech',
  'Viral Ventures',
  'Studio 3D',
  'Motion Masters',
  'Artistic AI',
  'Innovate Co',
  'Pixel Perfect'
];

export default function PartnersSection() {
  return (
    <section id="partners" className="w-full py-24 md:py-40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Our Partners</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            We collaborate with industry leaders to push the boundaries of 3D content creation.
          </p>
        </div>
        <div className="relative flex flex-wrap justify-center items-center gap-x-16 gap-y-10 md:gap-x-24">
           <div className="absolute inset-0 bg-grid-slate-900/[0.04] bg-[bottom_1px_center] dark:bg-grid-slate-400/[0.05] dark:bg-bottom mask-image:[linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] -z-10"></div>
          {partners.map((partner) => (
            <div key={partner} className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-all duration-300 hover:scale-110 cursor-pointer group hover:drop-shadow-[0_0_20px_hsl(var(--primary)/0.7)]">
              <Clapperboard className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-12" />
              <span className="text-xl font-semibold">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
