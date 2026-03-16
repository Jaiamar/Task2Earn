import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, User, ArrowRight, Briefcase, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [phone, setPhone] = useState('');
  const [username, setUsername] = useState('');
  const [step, setStep] = useState<'phone' | 'username'>('phone');

  const handlePhoneSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }
    setStep('username');
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.length < 3) {
      toast.error('Username must be at least 3 characters');
      return;
    }

    setUser({
      id: `user-${Date.now()}`,
      phone,
      username,
      role: 'seeker',
      rating: 0,
      completedJobs: 0,
      createdAt: new Date(),
    });

    toast.success(`Welcome to Task2Earn, ${username}!`);
    navigate('/');
  };

  return (
    <div className="min-h-screen gradient-hero flex flex-col max-w-[430px] mx-auto">
      {/* Hero Section */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 py-12">
        {/* Logo */}
        <div className="relative mb-8 animate-float">
          <div className="w-24 h-24 rounded-3xl gradient-primary shadow-glow flex items-center justify-center">
            <Briefcase className="w-12 h-12 text-primary-foreground" />
          </div>
          <div className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full gradient-accent flex items-center justify-center shadow-elevated">
            <IndianRupee className="w-4 h-4 text-accent-foreground" />
          </div>
        </div>

        {/* Title - Matching Landing Page Branding */}
        <h1 className="font-display text-4xl font-bold text-foreground mb-2 animate-slide-up">
          Task<span className="text-primary">2</span>Earn
        </h1>
        <p className="text-muted-foreground text-center mb-12 animate-slide-up delay-1">
          Quick jobs. Quick cash. Your time, your terms.
        </p>

        {/* Login Form */}
        <div className="w-full space-y-4 animate-slide-up delay-2">
          {step === 'phone' ? (
            <form onSubmit={handlePhoneSubmit} className="space-y-4">
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="tel"
                  placeholder="Enter your phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className="pl-12"
                  maxLength={10}
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Continue
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="text-center mb-4">
                <p className="text-sm text-muted-foreground">Phone: +91 {phone}</p>
                <button 
                  type="button"
                  onClick={() => setStep('phone')}
                  className="text-sm text-primary hover:underline"
                >
                  Change
                </button>
              </div>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Choose a username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.replace(/[^a-zA-Z0-9_]/g, ''))}
                  className="pl-12"
                  maxLength={20}
                />
              </div>
              <Button type="submit" className="w-full" size="lg">
                Get Started
                <ArrowRight className="w-5 h-5" />
              </Button>
            </form>
          )}
        </div>

        {/* Features */}
        <div className="mt-12 grid grid-cols-3 gap-4 w-full animate-slide-up delay-3">
          {[
            { icon: Briefcase, label: 'Quick Jobs' },
            { icon: IndianRupee, label: 'Instant Pay' },
            { icon: Phone, label: 'Near You' },
          ].map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.label} className="flex flex-col items-center gap-2 p-3 rounded-xl bg-card/50 border border-border/30">
                <div className="w-10 h-10 rounded-lg bg-primary-light flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-xs text-muted-foreground">{feature.label}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 text-center">
        <p className="text-xs text-muted-foreground">
          By continuing, you agree to our Terms of Service
        </p>
      </div>
    </div>
  );
};

export default Login;
