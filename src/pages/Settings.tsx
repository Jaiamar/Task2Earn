import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Moon, Globe, Lock, Trash2, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import MobileLayout from '@/components/layout/MobileLayout';
import { toast } from 'sonner';

const Settings: React.FC = () => {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [locationAccess, setLocationAccess] = useState(true);

  const toggleDarkMode = (enabled: boolean) => {
    setDarkMode(enabled);
    document.documentElement.classList.toggle('dark', enabled);
    toast.success(enabled ? 'Dark mode enabled' : 'Light mode enabled');
  };

  const settingsSections = [
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Push Notifications',
          description: 'Receive alerts for new jobs nearby',
          toggle: true,
          value: notifications,
          onChange: (v: boolean) => { setNotifications(v); toast.success(v ? 'Notifications enabled' : 'Notifications disabled'); },
        },
        {
          icon: Moon,
          label: 'Dark Mode',
          description: 'Switch to dark appearance',
          toggle: true,
          value: darkMode,
          onChange: toggleDarkMode,
        },
        {
          icon: Globe,
          label: 'Location Access',
          description: 'Allow location for nearby jobs',
          toggle: true,
          value: locationAccess,
          onChange: (v: boolean) => { setLocationAccess(v); toast.success(v ? 'Location enabled' : 'Location disabled'); },
        },
      ],
    },
    {
      title: 'Account',
      items: [
        {
          icon: Lock,
          label: 'Change Phone Number',
          description: 'Update your registered number',
          action: () => toast.info('Phone number change will be available soon'),
        },
        {
          icon: Trash2,
          label: 'Delete Account',
          description: 'Permanently remove your account',
          destructive: true,
          action: () => toast.error('Account deletion is irreversible. Contact support.'),
        },
      ],
    },
  ];

  return (
    <MobileLayout showNav={false}>
      <div className="sticky top-0 z-10 glass border-b border-border/50 px-4 py-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="font-display text-lg font-semibold text-foreground">Settings</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-6">
        {settingsSections.map((section) => (
          <div key={section.title}>
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 px-1">
              {section.title}
            </h2>
            <Card className="divide-y divide-border/50 overflow-hidden">
              {section.items.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="flex items-center justify-between p-4 hover:bg-secondary/30 transition-colors cursor-pointer"
                    onClick={() => !item.toggle && item.action?.()}
                  >
                    <div className="flex items-center gap-3 flex-1">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${item.destructive ? 'bg-destructive/10' : 'bg-primary-light'}`}>
                        <Icon className={`w-5 h-5 ${item.destructive ? 'text-destructive' : 'text-primary'}`} />
                      </div>
                      <div>
                        <p className={`font-medium text-sm ${item.destructive ? 'text-destructive' : 'text-foreground'}`}>{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                    {item.toggle ? (
                      <Switch checked={item.value} onCheckedChange={item.onChange} />
                    ) : (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                );
              })}
            </Card>
          </div>
        ))}
      </div>
    </MobileLayout>
  );
};

export default Settings;
