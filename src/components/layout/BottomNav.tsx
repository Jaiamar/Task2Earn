import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Home, Search, PlusCircle, Briefcase, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';

const BottomNav: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentRole } = useApp();

  const seekerNavItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Search, label: 'Explore', path: '/explore' },
    { icon: Briefcase, label: 'My Jobs', path: '/my-jobs' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const providerNavItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: PlusCircle, label: 'Post Job', path: '/post-job' },
    { icon: Briefcase, label: 'My Posts', path: '/my-jobs' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const navItems = currentRole === 'provider' ? providerNavItems : seekerNavItems;

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[430px] glass border-t border-border/50 px-2 py-2 safe-bottom z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={cn(
                "flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all duration-200",
                isActive 
                  ? "text-primary" 
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <div className={cn(
                "p-2 rounded-xl transition-all duration-200",
                isActive && "gradient-primary shadow-glow"
              )}>
                <Icon 
                  className={cn(
                    "w-5 h-5 transition-all duration-200",
                    isActive && "text-primary-foreground"
                  )} 
                />
              </div>
              <span className={cn(
                "text-xs font-medium transition-all duration-200",
                isActive && "text-primary font-semibold"
              )}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
