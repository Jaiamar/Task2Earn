import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Bell, Search, Filter, ChevronRight, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import MobileLayout from '@/components/layout/MobileLayout';
import JobCard from '@/components/jobs/JobCard';
import CategoryCard from '@/components/jobs/CategoryCard';
import RoleToggle from '@/components/common/RoleToggle';
import NotificationPanel from '@/components/notifications/NotificationPanel';
import { useApp } from '@/context/AppContext';
import { useNotifications } from '@/context/NotificationContext';
import { UtensilsCrossed, Dog, Sparkles, GraduationCap, Car } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Zap } from 'lucide-react';

const categories = [
  { id: '1', icon: UtensilsCrossed, name: 'Food & Events', jobCount: 12, color: '#FF6B6B' },
  { id: '2', icon: Dog, name: 'Pet & Home', jobCount: 8, color: '#4ECDC4' },
  { id: '3', icon: Sparkles, name: 'Household', jobCount: 15, color: '#45B7D1' },
  { id: '4', icon: GraduationCap, name: 'Skills', jobCount: 6, color: '#96CEB4' },
  { id: '5', icon: Car, name: 'Transport', jobCount: 10, color: '#FFEAA7' },
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const { user, jobs, currentRole } = useApp();
  const { unreadCount } = useNotifications();
  const [showNotifications, setShowNotifications] = useState(false);

  const nearbyJobs = jobs.filter(job => job.status === 'open').slice(0, 4);
  const urgentJobs = jobs.filter(job => job.isUrgent);

  return (
    <MobileLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between animate-slide-up">
          <div>
            <p className="text-sm text-muted-foreground">Hello, {user?.username || 'Guest'}</p>
            <div className="flex items-center gap-1 mt-1">
              <MapPin className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Bangalore, India</span>
            </div>
          </div>
          <div className="relative">
            <Button 
              variant="outline" 
              size="icon" 
              className="relative border-border/50 bg-card hover:bg-secondary"
              onClick={() => setShowNotifications(!showNotifications)}
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-accent text-accent-foreground text-[10px] font-bold rounded-full shadow-glow-accent">
                  {unreadCount}
                </span>
              )}
            </Button>
            <NotificationPanel 
              isOpen={showNotifications} 
              onClose={() => setShowNotifications(false)} 
            />
          </div>
        </div>

        {/* Role Toggle */}
        <div className="flex justify-center animate-slide-up delay-1">
          <RoleToggle />
        </div>

        {/* Search Bar */}
        <div className="relative animate-slide-up delay-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search for jobs..."
            className="pl-12 pr-12"
            onClick={() => navigate('/explore')}
            readOnly
          />
          <Button 
            variant="ghost" 
            size="icon" 
            className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8"
            onClick={() => navigate('/explore')}
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Categories */}
        <section className="animate-slide-up delay-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">Categories</h2>
            <button 
              onClick={() => navigate('/explore')}
              className="flex items-center gap-1 text-sm text-primary font-medium"
            >
              See all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-3 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4">
            {categories.map((category, index) => (
              <CategoryCard
                key={category.id}
                icon={category.icon}
                name={category.name}
                jobCount={category.jobCount}
                color={category.color}
                index={index}
                onClick={() => navigate(`/explore?category=${category.name}`)}
              />
            ))}
          </div>
        </section>

        {/* Urgent Jobs */}
        {urgentJobs.length > 0 && currentRole === 'seeker' && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h2 className="font-display font-semibold text-lg text-foreground">Urgent Jobs</h2>
                <Badge className="bg-accent/10 text-accent border-0 gap-1 animate-pulse-soft">
                  <Zap className="w-3 h-3" />
                  Hot
                </Badge>
              </div>
            </div>
            <div className="space-y-3">
              {urgentJobs.slice(0, 2).map((job, index) => (
                <JobCard key={job.id} job={job} index={index} />
              ))}
            </div>
          </section>
        )}

        {/* Nearby Jobs */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-lg text-foreground">
              {currentRole === 'seeker' ? 'Jobs Near You' : 'Recent Activity'}
            </h2>
            <button 
              onClick={() => navigate('/explore')}
              className="flex items-center gap-1 text-sm text-primary font-medium"
            >
              See all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {nearbyJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))}
          </div>
        </section>
      </div>
    </MobileLayout>
  );
};

export default Home;
