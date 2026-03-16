export type UserRole = 'seeker' | 'provider';

export interface User {
  id: string;
  phone: string;
  username: string;
  role: UserRole;
  avatar?: string;
  rating: number;
  completedJobs: number;
  createdAt: Date;
}

export interface JobCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  jobCount: number;
}

export interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  categoryIcon: string;
  duration: string;
  payment: number;
  address: string;
  distance: string;
  date: string;
  time: string;
  providerId: string;
  providerName: string;
  providerRating: number;
  status: 'open' | 'in-progress' | 'completed' | 'cancelled';
  isUrgent?: boolean;
  createdAt: Date;
}

export interface JobRequest {
  id: string;
  jobId: string;
  seekerId: string;
  seekerName: string;
  seekerRating: number;
  status: 'pending' | 'accepted' | 'rejected';
  message?: string;
  createdAt: Date;
}
