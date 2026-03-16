import React, { useState } from 'react';
import { Search, Filter, MapPin, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import MobileLayout from '@/components/layout/MobileLayout';
import JobCard from '@/components/jobs/JobCard';
import { useApp } from '@/context/AppContext';

const categories = [
  'All',
  'Food & Events',
  'Pet & Home',
  'Household',
  'Student & Skills',
  'Transport & Errands',
];

const distances = ['1 km', '3 km', '5 km', '10 km'];

const Explore: React.FC = () => {
  const { jobs } = useApp();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedDistance, setSelectedDistance] = useState('5 km');
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          job.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || job.category === selectedCategory;
    return matchesSearch && matchesCategory && job.status === 'open';
  });

  return (
    <MobileLayout>
      <div className="px-4 py-6 space-y-4">
        {/* Header */}
        <div className="animate-slide-up">
          <h1 className="font-display text-2xl font-bold text-foreground">Explore Jobs</h1>
          <p className="text-sm text-muted-foreground mt-1">Find your next gig nearby</p>
        </div>

        {/* Search Bar */}
        <div className="relative animate-slide-up delay-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="Search jobs, skills..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-12"
          />
          <Button 
            variant={showFilters ? "default" : "icon"}
            size="icon-sm" 
            className="absolute right-2 top-1/2 -translate-y-1/2"
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4" />
          </Button>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="space-y-4 p-4 bg-card rounded-2xl border border-border/50 shadow-soft animate-scale-in">
            <div className="flex items-center justify-between">
              <h3 className="font-medium text-foreground">Filters</h3>
              <Button variant="ghost" size="sm" onClick={() => setShowFilters(false)}>
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Distance Filter */}
            <div>
              <p className="text-sm text-muted-foreground mb-2 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                Distance
              </p>
              <div className="flex flex-wrap gap-2">
                {distances.map((distance) => (
                  <Badge
                    key={distance}
                    variant={selectedDistance === distance ? 'default' : 'secondary'}
                    className="cursor-pointer"
                    onClick={() => setSelectedDistance(distance)}
                  >
                    {distance}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-2 -mx-4 px-4 animate-slide-up delay-2">
          {categories.map((category) => (
            <Badge
              key={category}
              variant={selectedCategory === category ? 'default' : 'secondary'}
              className="cursor-pointer whitespace-nowrap px-4 py-2"
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </Badge>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between animate-slide-up delay-3">
          <p className="text-sm text-muted-foreground">
            {filteredJobs.length} jobs found
          </p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 text-primary" />
            Within {selectedDistance}
          </div>
        </div>

        {/* Job List */}
        <div className="space-y-3">
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job, index) => (
              <JobCard key={job.id} job={job} index={index} />
            ))
          ) : (
            <div className="text-center py-12">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                <Search className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-display font-semibold text-foreground mb-2">No jobs found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search query</p>
            </div>
          )}
        </div>
      </div>
    </MobileLayout>
  );
};

export default Explore;
