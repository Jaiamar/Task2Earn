import React from 'react';
import { Briefcase, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useApp } from '@/context/AppContext';
import { UserRole } from '@/types';

const RoleToggle: React.FC = () => {
  const { currentRole, setCurrentRole } = useApp();

  const roles: { value: UserRole; label: string; icon: React.ElementType }[] = [
    { value: 'seeker', label: 'Find Jobs', icon: User },
    { value: 'provider', label: 'Post Jobs', icon: Briefcase },
  ];

  return (
    <div className="flex items-center gap-1 p-1 bg-secondary rounded-xl">
      {roles.map((role) => {
        const Icon = role.icon;
        const isActive = currentRole === role.value;
        
        return (
          <button
            key={role.value}
            onClick={() => setCurrentRole(role.value)}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300",
              isActive 
                ? "gradient-primary text-primary-foreground shadow-soft" 
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Icon className="w-4 h-4" />
            <span>{role.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default RoleToggle;
