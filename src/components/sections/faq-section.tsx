import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  {
    question: 'What is TikTok 3D?',
    answer: 'TikTok 3D is a cutting-edge platform designed for creators to produce and share high-quality, immersive 3D animations. We provide the tools to bring your imagination to life in the next dimension of digital content.'
  },
  {
    question: 'Do I need 3D modeling experience to use the platform?',
    answer: 'Not at all! Our platform is built to be intuitive for everyone, from absolute beginners to seasoned 3D artists. We offer a vast library of pre-made characters, assets, and templates to get you started in minutes.'
  },
  {
    question: 'What file formats can I export my animations in?',
    answer: 'You can export your creations in a variety of popular formats, including MP4 and GIF. Our Pro and Enterprise plans offer higher resolution exports, up to 4K, to ensure your content looks stunning on any screen.'
  },
  {
    question: 'Can I use my own 3D models and assets?',
    answer: 'Yes! Our advanced plans allow you to import your own custom 3D models, textures, and environments, giving you complete creative control over your projects.'
  },
  {
    question: 'How can I get my animation featured on the main page?',
    answer: 'We regularly feature outstanding work from our community. To increase your chances, create high-quality, original content that engages with popular trends. Tag your posts with #TikTok3D for our team to review!'
  },
  {
    question: 'Who owns the copyright to the animations I create?',
    answer: 'You retain full ownership of the original content you create on TikTok 3D. By using our platform, you grant us a license to showcase and promote your work on our site and social channels, with full credit to you as the creator.'
  },
  {
    question: 'What are the community guidelines for content?',
    answer: 'We are committed to fostering a safe, positive, and creative community. Our guidelines prohibit content that is hateful, harassing, or dangerous. We encourage all users to express themselves respectfully and contribute to a welcoming environment for everyone.'
  },
  {
    question: 'Is there a free trial available?',
    answer: 'We offer a "Creator" plan that is very affordable and provides a great way to get started and explore the platform\'s capabilities. While not a traditional free trial, it gives you substantial access to our core features.'
  }
]

export default function FaqSection() {
  return (
    <section id="faq" className="w-full py-24 md:py-40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_hsl(var(--primary-hsl)/0.2)] [text-shadow:0_0_20px_hsl(var(--primary)/0.3),_0_2px_4px_rgba(0,0,0,0.2)]">Frequently Asked Questions</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(255,255,255,0.1)]">
            Have questions? We have answers. If you can't find what you're looking for, feel free to contact us.
          </p>
        </div>
        <div className="[perspective:2000px]">
          <Accordion type="single" collapsible className="w-full space-y-6">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="group border-none transition-all duration-700 ease-out hover:!opacity-100 even:hover:[transform:rotateX(2deg)_scale(1.05)] odd:hover:[transform:rotateX(-2deg)_scale(1.05)] data-[state=open]:[transform:scale(1.05)] data-[state=open]:!opacity-100">
                <AccordionTrigger className="font-headline text-lg text-left hover:no-underline px-6 py-5 rounded-xl bg-background/50 backdrop-blur-xl border border-white/10 shadow-lg shadow-black/20 hover:border-primary/50 group-hover:text-primary transition-all duration-300 data-[state=open]:bg-primary/10 data-[state=open]:text-primary data-[state=open]:rounded-b-none">
                  <span className="[text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground p-6 rounded-b-xl bg-background/50 backdrop-blur-xl border border-t-0 border-white/10 shadow-lg shadow-black/20 data-[state=open]:border-primary/50">
                  <p className="[text-shadow:0_1px_2px_rgba(0,0,0,0.3)]">{faq.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
