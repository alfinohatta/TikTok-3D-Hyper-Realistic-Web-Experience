import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Building, Send } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="w-full py-24 md:py-40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Contact Us</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            We'd love to hear from you. Reach out with any questions, partnership inquiries, or just to say hello.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          <div className="space-y-10">
            <div className="flex items-start gap-4 group">
              <div className="bg-primary/10 p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.2)] group-hover:shadow-[0_15px_30px_-10px_hsl(var(--primary))] [transform:perspective(1000px)] group-hover:[transform:translateZ(20px)]">
                <Mail className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-transform duration-300 group-hover:rotate-[-15deg]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Email</h3>
                <p className="text-muted-foreground">hello@tiktok3d.com</p>
              </div>
            </div>
             <div className="flex items-start gap-4 group">
              <div className="bg-primary/10 p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.2)] group-hover:shadow-[0_15px_30px_-10px_hsl(var(--primary))] [transform:perspective(1000px)] group-hover:[transform:translateZ(20px)]">
                <Phone className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-transform duration-300 group-hover:rotate-[-15deg]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Phone</h3>
                <p className="text-muted-foreground">(555) 123-4567</p>
              </div>
            </div>
             <div className="flex items-start gap-4 group">
              <div className="bg-primary/10 p-4 rounded-xl group-hover:bg-primary group-hover:text-primary-foreground group-hover:scale-110 transition-all duration-300 shadow-[0_10px_20px_-10px_rgba(0,0,0,0.2)] group-hover:shadow-[0_15px_30px_-10px_hsl(var(--primary))] [transform:perspective(1000px)] group-hover:[transform:translateZ(20px)]">
                <Building className="h-6 w-6 text-primary group-hover:text-primary-foreground transition-transform duration-300 group-hover:rotate-[-15deg]" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground">Office</h3>
                <p className="text-muted-foreground">123 Creative Lane, Culver City, CA 90232</p>
              </div>
            </div>
          </div>
          <form className="space-y-4 bg-background/50 backdrop-blur-md p-8 rounded-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.05)] border border-primary/20 [transform:perspective(1000px)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input placeholder="Your Name" />
              <Input type="email" placeholder="Your Email" />
            </div>
            <Input placeholder="Subject" />
            <Textarea placeholder="Your Message" rows={5} />
            <Button type="submit" size="lg" className="w-full shadow-[0_10px_20px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_30px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:-translate-y-1">
              Send Message <Send className="ml-2 h-4 w-4"/>
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
