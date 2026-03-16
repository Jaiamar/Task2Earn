import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Job, UserRole } from '@/types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  currentRole: UserRole;
  setCurrentRole: (role: UserRole) => void;
  jobs: Job[];
  setJobs: (jobs: Job[]) => void;
  isLoggedIn: boolean;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialJobs: Job[] = [
  {
    id: '1',
    title: 'Catering Helper Needed',
    description: 'Help with serving food and cleaning up at a wedding reception. Experience preferred but not required.',
    category: 'Food & Events',
    categoryIcon: 'food',
    duration: '2 hours',
    payment: 500,
    address: '#42, 3rd Cross, 6th Block, Koramangala, Bangalore - 560095',
    distance: '1.2 km',
    date: 'Today',
    time: '6:00 PM',
    providerId: 'p1',
    providerName: 'Raj Sharma',
    providerRating: 4.8,
    status: 'open',
    isUrgent: true,
    createdAt: new Date(),
  },
  {
    id: '2',
    title: 'Dog Walking - Morning',
    description: 'Walk my friendly Golden Retriever around the park. He is well-trained and loves walks!',
    category: 'Pet & Home',
    categoryIcon: 'pet',
    duration: '30 mins',
    payment: 200,
    address: '#15, Sector 2, HSR Layout, Bangalore - 560102',
    distance: '0.8 km',
    date: 'Tomorrow',
    time: '7:00 AM',
    providerId: 'p2',
    providerName: 'Priya Patel',
    providerRating: 4.9,
    status: 'open',
    createdAt: new Date(),
  },
  {
    id: '3',
    title: 'House Cleaning - 2 BHK',
    description: 'Deep cleaning required for a 2 BHK apartment. Cleaning supplies will be provided.',
    category: 'Household',
    categoryIcon: 'household',
    duration: '3 hours',
    payment: 800,
    address: '#88, 12th Main Road, Indiranagar, Bangalore - 560038',
    distance: '2.5 km',
    date: 'Today',
    time: '10:00 AM',
    providerId: 'p3',
    providerName: 'Anita Reddy',
    providerRating: 4.7,
    status: 'open',
    createdAt: new Date(),
  },
  {
    id: '4',
    title: 'Math Tutoring - Class 10',
    description: 'Need help with trigonometry and algebra. Student is preparing for board exams.',
    category: 'Student & Skills',
    categoryIcon: 'skills',
    duration: '1 hour',
    payment: 400,
    address: '#201, ITPL Main Road, Whitefield, Bangalore - 560066',
    distance: '4.0 km',
    date: 'Tomorrow',
    time: '4:00 PM',
    providerId: 'p4',
    providerName: 'Suresh Kumar',
    providerRating: 4.6,
    status: 'open',
    createdAt: new Date(),
  },
  {
    id: '5',
    title: 'Grocery Pickup',
    description: 'Pick up groceries from local supermarket and deliver to my address. List will be provided.',
    category: 'Transport & Errands',
    categoryIcon: 'transport',
    duration: '1 hour',
    payment: 250,
    address: '#56, 15th Cross, JP Nagar 6th Phase, Bangalore - 560078',
    distance: '1.8 km',
    date: 'Today',
    time: '5:00 PM',
    providerId: 'p5',
    providerName: 'Meera Nair',
    providerRating: 4.5,
    status: 'open',
    isUrgent: true,
    createdAt: new Date(),
  },
  {
    id: '6',
    title: 'Event Photography Assistant',
    description: 'Assist professional photographer at a birthday party. Help with equipment and crowd management.',
    category: 'Student & Skills',
    categoryIcon: 'skills',
    duration: '3 hours',
    payment: 700,
    address: '#10, MG Road, Near Trinity Circle, Bangalore - 560001',
    distance: '3.2 km',
    date: 'Saturday',
    time: '11:00 AM',
    providerId: 'p6',
    providerName: 'Vikram Singh',
    providerRating: 4.8,
    status: 'open',
    createdAt: new Date(),
  },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [currentRole, setCurrentRole] = useState<UserRole>('seeker');
  const [jobs, setJobs] = useState<Job[]>(initialJobs);

  const isLoggedIn = user !== null;

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        currentRole,
        setCurrentRole,
        jobs,
        setJobs,
        isLoggedIn,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
