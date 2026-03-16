import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowRight, 
  Briefcase, 
  MapPin, 
  Clock, 
  Shield, 
  Star, 
  Users, 
  Zap,
  IndianRupee,
  CheckCircle2,
  UtensilsCrossed,
  Dog,
  Sparkles,
  GraduationCap,
  Car,
  Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

const Landing: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    { 
      icon: Zap, 
      title: 'Quick Jobs', 
      description: 'Find short-duration gigs that fit your schedule — from 30 minutes to a few hours.'
    },
    { 
      icon: MapPin, 
      title: 'Hyperlocal', 
      description: 'Discover opportunities right in your neighborhood. No long commutes.'
    },
    { 
      icon: Clock, 
      title: 'Flexible Timing', 
      description: 'Work when you want. Morning, evening, or weekends — you decide.'
    },
    { 
      icon: Shield, 
      title: 'Safe & Verified', 
      description: 'Every user is verified. Built-in safety features for peace of mind.'
    },
  ];

  const stats = [
    { value: '10K+', label: 'Active Users' },
    { value: '25K+', label: 'Jobs Completed' },
    { value: '4.8', label: 'Avg Rating' },
    { value: '50+', label: 'Categories' },
  ];

  const categories = [
    { icon: UtensilsCrossed, name: 'Food & Events' },
    { icon: Dog, name: 'Pet & Home' },
    { icon: Sparkles, name: 'Household' },
    { icon: GraduationCap, name: 'Skills & Tutoring' },
    { icon: Car, name: 'Transport' },
    { icon: Package, name: 'Errands' },
  ];

  const testimonials = [
    {
      name: 'Arun K.',
      role: 'Job Seeker',
      text: 'Earned over 15,000 rupees in my first month while managing college. The flexibility is unmatched.',
      rating: 5,
    },
    {
      name: 'Priya M.',
      role: 'Job Provider',
      text: 'Found reliable help for my catering business within minutes. The quality of workers is excellent.',
      rating: 5,
    },
    {
      name: 'Rahul S.',
      role: 'Job Seeker',
      text: 'Perfect for students. I pick up gigs between classes and the pay is always fair.',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen bg-background max-w-[430px] mx-auto overflow-hidden">
      {/* Hero Section */}
      <section className="relative px-6 pt-14 pb-16 overflow-hidden gradient-hero">
        {/* Decorative glows */}
        <div className="absolute top-20 -right-16 w-56 h-56 rounded-full opacity-40" style={{ background: 'radial-gradient(circle, hsl(174 72% 50% / 0.15), transparent)' }} />
        <div className="absolute bottom-10 -left-16 w-44 h-44 rounded-full opacity-30" style={{ background: 'radial-gradient(circle, hsl(12 85% 58% / 0.1), transparent)' }} />

        <div className="relative z-10">
          {/* Logo */}
          <div className="flex items-center gap-2.5 mb-12">
            <div className="w-11 h-11 rounded-xl gradient-primary flex items-center justify-center shadow-glow">
              <Briefcase className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display text-xl font-bold text-foreground">
              Task<span className="text-primary">2</span>Earn
            </span>
          </div>

          {/* Hero Copy */}
          <h1 className="font-display text-4xl font-bold text-foreground leading-tight mb-4 animate-slide-up">
            Your time.<br />
            Your terms.<br />
            <span className="text-primary">Your earnings.</span>
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed mb-8 animate-slide-up delay-1">
            The hyperlocal marketplace for quick jobs. 
            Earn money on your schedule or find reliable help instantly.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col gap-3 animate-slide-up delay-2">
            <Button size="lg" className="w-full" onClick={() => navigate('/login')}>
              Get Started
              <ArrowRight className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" className="w-full border-border/50 hover:bg-secondary/50" onClick={() => navigate('/login')}>
              I want to post jobs
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="px-6 -mt-6 relative z-10 animate-slide-up delay-3">
        <Card className="p-4 border-border/50 shadow-elevated">
          <div className="grid grid-cols-4 gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-lg font-display font-bold text-primary">{stat.value}</p>
                <p className="text-[10px] text-muted-foreground leading-tight">{stat.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Features */}
      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Why Task<span className="text-primary">2</span>Earn?
        </h2>
        <p className="text-sm text-muted-foreground mb-8">
          Built for the modern gig economy
        </p>
        <div className="space-y-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div 
                key={feature.title} 
                className="flex items-start gap-4 p-4 rounded-2xl bg-card border border-border/50 shadow-soft"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground mb-1">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Categories Preview */}
      <section className="px-6 py-12 gradient-surface">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Popular Categories
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Find jobs across diverse categories
        </p>
        <div className="grid grid-cols-3 gap-3">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div 
                key={cat.name} 
                className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-card border border-border/50 shadow-soft"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <p className="text-xs font-medium text-foreground text-center leading-tight">{cat.name}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* How It Works */}
      <section className="px-6 py-12">
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          How It Works
        </h2>
        <p className="text-sm text-muted-foreground mb-8">
          Start earning in 3 simple steps
        </p>
        <div className="space-y-6">
          {[
            { step: '01', title: 'Sign Up', desc: 'Create your profile with just a phone number and username.' },
            { step: '02', title: 'Find or Post', desc: 'Browse nearby jobs or post a task you need help with.' },
            { step: '03', title: 'Earn & Rate', desc: 'Complete the job, get paid, and build your reputation.' },
          ].map((item) => (
            <div key={item.step} className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0 shadow-glow">
                <span className="font-display font-bold text-primary-foreground text-sm">{item.step}</span>
              </div>
              <div className="pt-1">
                <h3 className="font-display font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="px-6 py-12 gradient-surface">
        <h2 className="font-display text-2xl font-bold text-foreground mb-6">
          What People Say
        </h2>
        <div className="space-y-4">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-5 border-border/50">
              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-warning fill-warning" />
                ))}
              </div>
              <p className="text-sm text-foreground leading-relaxed mb-4">"{t.text}"</p>
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-primary-light flex items-center justify-center">
                  <Users className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-6 py-16">
        <Card className="p-8 text-center border-0 overflow-hidden relative gradient-primary shadow-glow animate-glow-pulse">
          <h2 className="font-display text-2xl font-bold text-primary-foreground mb-2">
            Ready to start?
          </h2>
          <p className="text-primary-foreground/80 text-sm mb-6">
            Join thousands earning on their own terms
          </p>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full border-primary-foreground/30 text-primary-foreground bg-primary-foreground/10 hover:bg-primary-foreground/20"
            onClick={() => navigate('/login')}
          >
            Join Task2Earn
            <ArrowRight className="w-5 h-5" />
          </Button>
        </Card>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border/50 text-center">
        <div className="flex items-center justify-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Briefcase className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-display font-bold text-foreground">Task<span className="text-primary">2</span>Earn</span>
        </div>
        <p className="text-xs text-muted-foreground mb-2">
          The hyperlocal job marketplace
        </p>
        <p className="text-xs text-muted-foreground">
          v1.0.0
        </p>
      </footer>
    </div>
  );
};

export default Landing;
