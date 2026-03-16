import React from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Clock, Star, Zap, IndianRupee } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Job } from '@/types';
import { cn } from '@/lib/utils';
import { getCategoryIcon } from '@/lib/categoryIcons';

interface JobCardProps {
  job: Job;
  index?: number;
}

const JobCard: React.FC<JobCardProps> = ({ job, index = 0 }) => {
  const navigate = useNavigate();
  const CategoryIcon = getCategoryIcon(job.category);

  return (
    <Card 
      onClick={() => navigate(`/job/${job.id}`)}
      className={cn(
        "cursor-pointer hover:shadow-elevated hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 overflow-hidden animate-slide-up opacity-0 border-border/50",
        `delay-${Math.min(index + 1, 5)}`
      )}
      style={{ animationFillMode: 'forwards' }}
    >
      <div className="p-4">
        {/* Header */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-primary-light flex items-center justify-center shadow-soft">
              <CategoryIcon className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-foreground line-clamp-1">
                {job.title}
              </h3>
              <p className="text-sm text-muted-foreground">{job.category}</p>
            </div>
          </div>
          {job.isUrgent && (
            <Badge className="bg-accent text-accent-foreground gap-1 animate-pulse-soft">
              <Zap className="w-3 h-3" />
              Urgent
            </Badge>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-wrap gap-3 mb-3">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{job.distance}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="w-4 h-4 text-primary" />
            <span>{job.duration}</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Star className="w-4 h-4 text-warning fill-warning" />
            <span>{job.providerRating.toFixed(1)}/5</span>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border/50">
          <div>
            <span className="text-xs text-muted-foreground">{job.date} | {job.time}</span>
          </div>
          <div className="flex items-center gap-0.5 text-right">
            <IndianRupee className="w-4 h-4 text-primary" />
            <span className="text-lg font-display font-bold text-primary">{job.payment}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default JobCard;
