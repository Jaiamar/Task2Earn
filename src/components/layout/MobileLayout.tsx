import React from 'react';
import { cn } from '@/lib/utils';
import BottomNav from './BottomNav';

interface MobileLayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  className?: string;
}

const MobileLayout: React.FC<MobileLayoutProps> = ({ 
  children, 
  showNav = true,
  className 
}) => {
  return (
    <div className="min-h-screen bg-background flex flex-col max-w-[430px] mx-auto relative">
      {/* Safe area top spacer */}
      <div className="safe-top" />
      
      {/* Main content */}
      <main 
        className={cn(
          "flex-1 overflow-y-auto hide-scrollbar",
          showNav && "pb-24",
          className
        )}
      >
        {children}
      </main>
      
      {/* Bottom Navigation */}
      {showNav && <BottomNav />}
      
      {/* Safe area bottom spacer */}
      <div className="safe-bottom" />
    </div>
  );
};

export default MobileLayout;
