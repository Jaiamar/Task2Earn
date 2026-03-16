import React, { useState } from 'react';
import { Briefcase, Clock, CheckCircle2, XCircle, IndianRupee } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import MobileLayout from '@/components/layout/MobileLayout';
import JobCard from '@/components/jobs/JobCard';
import { useApp } from '@/context/AppContext';

type TabType = 'active' | 'completed' | 'cancelled';

const MyJobs: React.FC = () => {
  const { jobs, currentRole } = useApp();
  const [activeTab, setActiveTab] = useState<TabType>('active');

  const tabs: { id: TabType; label: string; icon: React.ElementType }[] = [
    { id: 'active', label: 'Active', icon: Clock },
    { id: 'completed', label: 'Completed', icon: CheckCircle2 },
    { id: 'cancelled', label: 'Cancelled', icon: XCircle },
  ];

  const myJobs = {
    active: jobs.filter(j => j.status === 'open' || j.status === 'in-progress').slice(0, 3),
    completed: [],
    cancelled: [],
  };

  const currentJobs = myJobs[activeTab];

  return (
    <MobileLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">
            {currentRole === 'seeker' ? 'My Jobs' : 'My Posted Jobs'}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {currentRole === 'seeker' ? 'Track your job applications' : 'Manage your job postings'}
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar animate-slide-up delay-1">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const count = myJobs[tab.id].length;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'gradient-primary text-primary-foreground shadow-glow'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{tab.label}</span>
                {count > 0 && (
                  <Badge 
                    variant={isActive ? 'secondary' : 'outline'}
                    className="ml-1"
                  >
                    {count}
                  </Badge>
                )}
              </button>
            );
          })}
        </div>

        {/* Jobs List */}
        <div className="space-y-3">
          {currentJobs.length > 0 ? (
            currentJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))
          ) : (
            <Card className="p-8 text-center animate-scale-in border-border/50">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <Briefcase className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">
                No {activeTab} jobs
              </h3>
              <p className="text-sm text-muted-foreground">
                {activeTab === 'active' 
                  ? currentRole === 'seeker'
                    ? 'Start applying to jobs to see them here'
                    : 'Post a job to get started'
                  : `You don't have any ${activeTab} jobs yet`
                }
              </p>
            </Card>
          )}
        </div>

        {/* Stats Card */}
        {currentRole === 'seeker' && (
          <Card className="p-5 animate-slide-up delay-2 border-border/50">
            <h3 className="font-display font-semibold text-foreground mb-4">Your Stats</h3>
            <div className="grid grid-cols-3 gap-4">
              <div className="text-center">
                <p className="text-2xl font-bold text-primary">{myJobs.active.length}</p>
                <p className="text-xs text-muted-foreground">Active</p>
              </div>
              <div className="text-center">
                <p className="text-2xl font-bold text-success">{myJobs.completed.length}</p>
                <p className="text-xs text-muted-foreground">Completed</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-0.5">
                  <IndianRupee className="w-5 h-5 text-foreground" />
                  <p className="text-2xl font-bold text-foreground">0</p>
                </div>
                <p className="text-xs text-muted-foreground">Earned</p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </MobileLayout>
  );
};

export default MyJobs;
