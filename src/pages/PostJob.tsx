import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Calendar, IndianRupee, FileText, Tag } from 'lucide-react';
import { UtensilsCrossed, Dog, Sparkles, GraduationCap, Car } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import MobileLayout from '@/components/layout/MobileLayout';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

const categories = [
  { id: '1', icon: UtensilsCrossed, name: 'Food & Events' },
  { id: '2', icon: Dog, name: 'Pet & Home' },
  { id: '3', icon: Sparkles, name: 'Household' },
  { id: '4', icon: GraduationCap, name: 'Student & Skills' },
  { id: '5', icon: Car, name: 'Transport & Errands' },
];

const durations = ['30 mins', '1 hour', '2 hours', '3 hours', '4+ hours'];

const PostJob: React.FC = () => {
  const navigate = useNavigate();
  const { user, jobs, setJobs } = useApp();
  
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<typeof categories[0] | null>(null);
  const [duration, setDuration] = useState('');
  const [payment, setPayment] = useState('');
  const [address, setAddress] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !description || !selectedCategory || !duration || !payment || !address) {
      toast.error('Please fill in all required fields');
      return;
    }

    const newJob = {
      id: `job-${Date.now()}`,
      title,
      description,
      category: selectedCategory.name,
      categoryIcon: selectedCategory.name,
      duration,
      payment: parseInt(payment),
      address,
      distance: '0 km',
      date: date || 'Today',
      time: time || 'Flexible',
      providerId: user?.id || 'guest',
      providerName: user?.username || 'Guest',
      providerRating: user?.rating || 0,
      status: 'open' as const,
      createdAt: new Date(),
    };

    setJobs([newJob, ...jobs]);
    toast.success('Job posted successfully!', {
      description: 'Your job is now visible to nearby job seekers.',
    });
    navigate('/');
  };

  return (
    <MobileLayout showNav={false}>
      {/* Header */}
      <div className="sticky top-0 z-10 glass border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display text-lg font-semibold text-foreground">Post a Job</h1>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-4 py-6 space-y-6 pb-32">
        {/* Title */}
        <div className="space-y-2 animate-slide-up">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <FileText className="w-4 h-4 text-primary" />
            Job Title *
          </label>
          <Input
            placeholder="e.g., Need help with event setup"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </div>

        {/* Category */}
        <div className="space-y-2 animate-slide-up delay-1">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Tag className="w-4 h-4 text-primary" />
            Category *
          </label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`p-3 rounded-xl border-2 transition-all duration-200 flex flex-col items-center gap-1 ${
                    selectedCategory?.id === category.id
                      ? 'border-primary bg-primary-light'
                      : 'border-border bg-card hover:border-primary/50'
                  }`}
                >
                  <Icon className={`w-6 h-6 ${selectedCategory?.id === category.id ? 'text-primary' : 'text-muted-foreground'}`} />
                  <span className="text-xs text-foreground line-clamp-1">{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2 animate-slide-up delay-2">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <FileText className="w-4 h-4 text-primary" />
            Description *
          </label>
          <Textarea
            placeholder="Describe what the job involves, any requirements, etc."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
          />
        </div>

        {/* Duration */}
        <div className="space-y-2 animate-slide-up delay-3">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <Clock className="w-4 h-4 text-primary" />
            Duration *
          </label>
          <div className="flex flex-wrap gap-2">
            {durations.map((d) => (
              <Badge
                key={d}
                variant={duration === d ? 'default' : 'secondary'}
                className="cursor-pointer px-4 py-2"
                onClick={() => setDuration(d)}
              >
                {d}
              </Badge>
            ))}
          </div>
        </div>

        {/* Payment */}
        <div className="space-y-2 animate-slide-up delay-4">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <IndianRupee className="w-4 h-4 text-primary" />
            Payment (Rs.) *
          </label>
          <Input
            type="number"
            placeholder="Enter amount"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
          />
        </div>

        {/* Location */}
        <div className="space-y-2 animate-slide-up delay-5">
          <label className="flex items-center gap-2 text-sm font-medium text-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            Address *
          </label>
          <Input
            placeholder="e.g., #42, 3rd Cross, Koramangala, Bangalore"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
          />
        </div>

        {/* Date & Time */}
        <div className="grid grid-cols-2 gap-4 animate-slide-up">
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Calendar className="w-4 h-4 text-primary" />
              Date
            </label>
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm font-medium text-foreground">
              <Clock className="w-4 h-4 text-primary" />
              Time
            </label>
            <Input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
            />
          </div>
        </div>

        {/* Preview */}
        {title && selectedCategory && (
          <Card className="p-4 animate-scale-in">
            <p className="text-xs text-muted-foreground mb-2">Preview</p>
            <div className="flex items-center gap-3">
              {(() => {
                const Icon = selectedCategory.icon;
                return (
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                );
              })()}
              <div>
                <p className="font-medium text-foreground">{title}</p>
                <p className="text-sm text-muted-foreground">
                  {duration && `${duration} | `}
                  {payment && `Rs.${payment}`}
                </p>
              </div>
            </div>
          </Card>
        )}
      </form>

      {/* Fixed Bottom Action */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-4 glass border-t border-border/50 safe-bottom">
        <Button onClick={handleSubmit} size="lg" className="w-full">
          Post Job
        </Button>
      </div>
    </MobileLayout>
  );
};

export default PostJob;
