import React from 'react';
import { Clapperboard } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full border-t border-primary/20 bg-gradient-to-b from-secondary/50 to-background mt-12 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.1)]">
      <div className="container mx-auto grid max-w-7xl grid-cols-1 md:grid-cols-3 gap-8 px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center md:items-start group">
          <div className="flex items-center gap-2 mb-4">
            <Clapperboard className="h-8 w-8 text-primary transition-all duration-500 group-hover:scale-125 group-hover:-rotate-12 group-hover:text-accent group-hover:drop-shadow-[0_0_15px_hsl(var(--accent))]" />
            <span className="text-2xl font-bold font-headline text-foreground">TikTok 3D</span>
          </div>
          <p className="text-muted-foreground text-center md:text-left">
            The future of content creation is here. Experience hyper-realistic 3D like never before.
          </p>
        </div>
        <div className="flex flex-col items-center md:items-start gap-2">
           <h4 className="font-semibold text-lg text-foreground mb-2">Quick Links</h4>
           <a href="#home" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Home</a>
           <a href="#services" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Services</a>
           <a href="#collections" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Collections</a>
           <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Pricing</a>
        </div>
        <div className="flex flex-col items-center md:items-start gap-2">
          <h4 className="font-semibold text-lg text-foreground mb-2">Company</h4>
           <a href="#about" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">About Us</a>
           <a href="#careers" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Careers</a>
           <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">Contact</a>
           <a href="#faq" className="text-muted-foreground hover:text-primary transition-colors duration-200 hover:drop-shadow-[0_0_5px_hsl(var(--primary))]">FAQ</a>
        </div>
      </div>
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8 border-t border-primary/20">
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} TikTok 3D. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
