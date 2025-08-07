import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

const tiers = [
  {
    name: 'Creator',
    price: '$9',
    features: [
      'Access to Basic Collections',
      'Standard Quality Exports',
      'Community Support',
    ],
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: '$29',
    features: [
      'Access to All Collections',
      'High-Quality 4K Exports',
      'Custom Character Uploads',
      'Priority Support',
    ],
    cta: 'Go Pro',
    popular: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    features: [
      'Team Collaboration Tools',
      'API Access & Integration',
      'Dedicated Account Manager',
      'Custom Feature Development',
    ],
    cta: 'Contact Us',
  },
];

export default function PricingSection() {
  return (
    <section id="pricing" className="w-full py-24 md:py-40 bg-gradient-to-b from-secondary/30 to-background">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-4 mb-20">
          <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground drop-shadow-[0_4px_8px_rgba(0,0,0,0.15)] [text-shadow:0_0_10px_hsl(var(--primary)/0.3),_0_1px_2px_rgba(0,0,0,0.1)]">Pricing Plans</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto drop-shadow-sm [text-shadow:0_1px_2px_rgba(0,0,0,0.1)]">
            Choose the perfect plan to unlock your creative potential.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start max-w-5xl mx-auto">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`relative flex flex-col h-full rounded-3xl transition-all duration-500 hover:-translate-y-4 group ${tier.popular ? 'border-primary shadow-[0_0_50px_-15px_hsl(var(--primary)),_0_0_20px_rgba(0,0,0,0.2),inset_0_0_10px_rgba(255,255,255,0.1)] scale-105 hover:scale-110' : 'bg-background/50 backdrop-blur-md border-primary/20 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.3),inset_0_2px_4px_rgba(255,255,255,0.05)] hover:border-primary/50'}`}>
              <div className="absolute -inset-px bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl -z-10"></div>
              {tier.popular && (
                <div className="bg-primary text-primary-foreground text-sm font-bold py-1.5 text-center rounded-t-3xl shadow-[0_5px_15px_hsl(var(--primary)/0.3)]">Most Popular</div>
              )}
              <CardHeader className="text-center pt-8">
                <CardTitle className="font-headline text-2xl">{tier.name}</CardTitle>
                <CardDescription className="drop-shadow-sm">
                  <span className="text-5xl font-bold text-foreground">{tier.price}</span>
                  {tier.name !== 'Enterprise' && <span className="text-muted-foreground">/month</span>}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow p-8">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter className="p-6 mt-auto">
                <Button size="lg" className="w-full shadow-[0_10px_20px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] hover:shadow-[0_15px_30px_-10px_hsl(var(--primary)),inset_0_1px_1px_rgba(255,255,255,0.2),inset_0_-1px_1px_rgba(0,0,0,0.2)] transition-all duration-300 transform hover:-translate-y-1" variant={tier.popular ? 'default' : 'outline'}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
