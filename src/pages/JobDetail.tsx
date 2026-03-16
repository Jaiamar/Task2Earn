import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, Calendar, Star, MessageCircle, Share2, Heart, Zap, User, IndianRupee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import MobileLayout from '@/components/layout/MobileLayout';
import { useApp } from '@/context/AppContext';
import { useNotifications } from '@/context/NotificationContext';
import { toast } from 'sonner';
import { getCategoryIcon } from '@/lib/categoryIcons';
import StarRating from '@/components/jobs/StarRating';

const JobDetail: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { jobs, currentRole, user } = useApp();
  const { addNotification } = useNotifications();
  const [isLiked, setIsLiked] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [reviewText, setReviewText] = useState('');
  const [showRatingPanel, setShowRatingPanel] = useState(false);

  const job = jobs.find(j => j.id === id);

  if (!job) {
    return (
      <MobileLayout showNav={false}>
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
          <h2 className="font-display text-xl font-semibold text-foreground mb-2">Job not found</h2>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </MobileLayout>
    );
  }

  const CategoryIcon = getCategoryIcon(job.category);

  const handleApply = () => {
    setHasApplied(true);
    addNotification({
      type: 'application',
      title: `New application for "${job.title}"`,
      message: `${user?.username || 'A job seeker'} has applied for your job "${job.title}"`,
      jobId: job.id,
      applicantName: user?.username,
    });
    toast.success('Application sent successfully!', {
      description: `Your request for "${job.title}" has been sent to ${job.providerName}`,
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: job.title,
        text: `Check out this job: ${job.title}`,
        url: window.location.href,
      });
    } else {
      toast.success('Link copied to clipboard!');
    }
  };

  const handleSubmitRating = () => {
    if (userRating === 0) {
      toast.error('Please select a rating');
      return;
    }
    setRatingSubmitted(true);
    setShowRatingPanel(false);
    toast.success(`You rated this job ${userRating}/5!`, {
      description: reviewText ? 'Your review has been submitted.' : 'Rating submitted successfully.',
    });
  };

  return (
    <MobileLayout showNav={false}>
      {/* Header */}
      <div className="sticky top-0 z-10 glass border-b border-border/50 px-4 py-3">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setIsLiked(!isLiked)}>
              <Heart className={`w-5 h-5 ${isLiked ? 'fill-accent text-accent' : ''}`} />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-4 py-6 space-y-6 pb-32">
        {/* Job Header */}
        <div className="animate-slide-up">
          <div className="flex items-start gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shadow-soft">
              <CategoryIcon className="w-8 h-8 text-primary" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {job.isUrgent && (
                  <Badge className="bg-accent text-accent-foreground gap-1">
                    <Zap className="w-3 h-3" />
                    Urgent
                  </Badge>
                )}
                <Badge variant="secondary">{job.category}</Badge>
              </div>
              <h1 className="font-display text-xl font-bold text-foreground">{job.title}</h1>
            </div>
          </div>

          {/* Payment */}
          <div className="flex items-center justify-between p-4 rounded-2xl gradient-primary text-primary-foreground shadow-glow">
            <div>
              <p className="text-sm opacity-90">You'll earn</p>
              <div className="flex items-center gap-1">
                <IndianRupee className="w-7 h-7" />
                <p className="text-3xl font-display font-bold">{job.payment}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm opacity-90">Duration</p>
              <p className="text-lg font-semibold">{job.duration}</p>
            </div>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-3 animate-slide-up delay-1">
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Distance</p>
                <p className="font-semibold text-foreground">{job.distance}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Calendar className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Date</p>
                <p className="font-semibold text-foreground">{job.date}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Time</p>
                <p className="font-semibold text-foreground">{job.time}</p>
              </div>
            </div>
          </Card>
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Star className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Rating</p>
                <StarRating rating={job.providerRating} size="sm" />
              </div>
            </div>
          </Card>
        </div>

        {/* Description */}
        <div className="animate-slide-up delay-2">
          <h2 className="font-display font-semibold text-lg text-foreground mb-3">About this job</h2>
          <p className="text-muted-foreground leading-relaxed">{job.description}</p>
        </div>

        {/* Address */}
        <div className="animate-slide-up delay-3">
          <h2 className="font-display font-semibold text-lg text-foreground mb-3">Address</h2>
          <Card className="p-4 border-border/50">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{job.address}</p>
                <p className="text-sm text-muted-foreground">{job.distance} from your location</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Provider Info */}
        <div className="animate-slide-up delay-4">
          <h2 className="font-display font-semibold text-lg text-foreground mb-3">Posted by</h2>
          <Card className="p-4 border-border/50">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <User className="w-6 h-6 text-secondary-foreground" />
                </div>
                <div>
                  <p className="font-medium text-foreground">{job.providerName}</p>
                  <StarRating rating={job.providerRating} size="sm" />
                </div>
              </div>
              <Button variant="outline" size="sm" className="border-border/50">
                <MessageCircle className="w-4 h-4 mr-1" />
                Chat
              </Button>
            </div>
          </Card>
        </div>

        {/* Rate this Job */}
        <div className="animate-slide-up delay-5">
          <h2 className="font-display font-semibold text-lg text-foreground mb-3">Rate this Job</h2>
          <Card className="p-5 border-border/50">
            {ratingSubmitted ? (
              <div className="text-center py-2">
                <p className="font-semibold text-foreground mb-2">Thanks for your rating!</p>
                <StarRating rating={userRating} size="lg" />
                {reviewText && <p className="text-sm text-muted-foreground mt-2">"{reviewText}"</p>}
              </div>
            ) : showRatingPanel ? (
              <div className="space-y-4">
                <div className="text-center">
                  <p className="text-sm text-muted-foreground mb-3">Tap to rate</p>
                  <div className="flex justify-center">
                    <StarRating 
                      rating={userRating} 
                      onRate={setUserRating} 
                      interactive 
                      size="lg" 
                      showValue={userRating > 0}
                    />
                  </div>
                </div>
                <Textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  placeholder="Write a review (optional)..."
                  rows={3}
                />
                <div className="flex gap-2">
                  <Button variant="outline" className="flex-1" onClick={() => setShowRatingPanel(false)}>
                    Cancel
                  </Button>
                  <Button className="flex-1" onClick={handleSubmitRating}>
                    Submit Rating
                  </Button>
                </div>
              </div>
            ) : (
              <div className="text-center">
                <p className="text-sm text-muted-foreground mb-3">How was your experience?</p>
                <Button onClick={() => setShowRatingPanel(true)} variant="outline" className="border-border/50">
                  <Star className="w-4 h-4 mr-2 text-warning" />
                  Rate & Review
                </Button>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Fixed Bottom Action */}
      {currentRole === 'seeker' && (
        <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] p-4 glass border-t border-border/50 safe-bottom z-30">
          <Button onClick={handleApply} size="lg" className="w-full" disabled={hasApplied}>
            {hasApplied ? 'Application Sent' : 'Apply for this Job'}
          </Button>
        </div>
      )}
    </MobileLayout>
  );
};

export default JobDetail;
