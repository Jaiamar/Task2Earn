import React from 'react';
import { cn } from '@/lib/utils';

interface CategoryCardProps {
  icon: React.ElementType;
  name: string;
  jobCount: number;
  color: string;
  onClick?: () => void;
  index?: number;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ 
  icon: Icon, 
  name, 
  jobCount, 
  color,
  onClick,
  index = 0
}) => {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center gap-2 p-4 rounded-2xl bg-card border border-border/50 shadow-soft hover:shadow-elevated hover:scale-105 active:scale-95 transition-all duration-300 min-w-[100px] animate-scale-in opacity-0",
        `delay-${Math.min(index + 1, 5)}`
      )}
      style={{ 
        animationFillMode: 'forwards',
        background: `linear-gradient(145deg, hsl(var(--card)) 0%, ${color}15 100%)`
      }}
    >
      <div 
        className="w-14 h-14 rounded-xl flex items-center justify-center shadow-soft"
        style={{ backgroundColor: `${color}20` }}
      >
        <Icon className="w-7 h-7" style={{ color }} />
      </div>
      <div className="text-center">
        <p className="font-medium text-sm text-foreground line-clamp-1">{name}</p>
        <p className="text-xs text-muted-foreground">{jobCount} jobs</p>
      </div>
    </button>
  );
};

export default CategoryCard;
