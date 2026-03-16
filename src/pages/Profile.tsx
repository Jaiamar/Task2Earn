import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  Star, 
  Briefcase, 
  Settings, 
  HelpCircle, 
  Shield, 
  LogOut,
  ChevronRight,
  Phone,
  Award
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import MobileLayout from '@/components/layout/MobileLayout';
import RoleToggle from '@/components/common/RoleToggle';
import { useApp } from '@/context/AppContext';
import { toast } from 'sonner';

const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { user, setUser, currentRole } = useApp();

  const menuItems = [
    { icon: Briefcase, label: 'My Jobs', path: '/my-jobs' },
    { icon: Settings, label: 'Settings', path: '/settings' },
    { icon: Shield, label: 'Safety', path: '/safety' },
    { icon: HelpCircle, label: 'Help & Support', path: '/help' },
  ];

  const handleLogout = () => {
    setUser(null);
    toast.success('Logged out successfully');
    navigate('/');
  };

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <MobileLayout>
      <div className="px-4 py-6 space-y-6">
        {/* Profile Header */}
        <Card className="p-6 text-center animate-slide-up">
          <div className="relative inline-block mb-4">
            <div className="w-24 h-24 rounded-full gradient-primary flex items-center justify-center shadow-glow">
              <User className="w-12 h-12 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-success flex items-center justify-center border-4 border-card">
              <Award className="w-4 h-4 text-success-foreground" />
            </div>
          </div>
          
          <h2 className="font-display text-xl font-bold text-foreground mb-1">
            {user.username}
          </h2>
          <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground mb-4">
            <Phone className="w-4 h-4" />
            <span>+91 {user.phone}</span>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border/50">
            <div>
              <p className="text-2xl font-bold text-primary">{user.completedJobs}</p>
              <p className="text-xs text-muted-foreground">Jobs Done</p>
            </div>
            <div>
              <div className="flex items-center justify-center gap-1">
                <Star className="w-5 h-5 text-warning fill-warning" />
                <p className="text-2xl font-bold text-foreground">{user.rating || '-'}</p>
              </div>
              <p className="text-xs text-muted-foreground">Rating</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-success">0</p>
              <p className="text-xs text-muted-foreground">
                {currentRole === 'seeker' ? 'Earned' : 'Spent'}
              </p>
            </div>
          </div>
        </Card>

        {/* Role Toggle */}
        <div className="flex justify-center animate-slide-up delay-1">
          <RoleToggle />
        </div>

        {/* Menu Items */}
        <Card className="divide-y divide-border/50 overflow-hidden animate-slide-up delay-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="flex items-center justify-between w-full p-4 hover:bg-secondary/50 transition-colors duration-200"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
              </button>
            );
          })}
        </Card>

        {/* Logout Button */}
        <Button 
          variant="outline" 
          className="w-full text-destructive border-destructive/30 hover:bg-destructive/10 animate-slide-up delay-3"
          onClick={handleLogout}
        >
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>

        {/* App Version */}
        <p className="text-center text-xs text-muted-foreground animate-slide-up delay-4">
          Task2Earn v1.0.0
        </p>
      </div>
    </MobileLayout>
  );
};

export default Profile;
