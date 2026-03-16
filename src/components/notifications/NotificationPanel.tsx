import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Briefcase, CheckCircle, XCircle, Info, X, Check, Ban } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNotifications, Notification } from '@/context/NotificationContext';
import { cn } from '@/lib/utils';

interface NotificationPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

const getIcon = (type: Notification['type']) => {
  switch (type) {
    case 'application': return Briefcase;
    case 'accepted': return CheckCircle;
    case 'rejected': return XCircle;
    default: return Info;
  }
};

const getIconColor = (type: Notification['type']) => {
  switch (type) {
    case 'application': return 'text-primary bg-primary-light';
    case 'accepted': return 'text-success bg-success/10';
    case 'rejected': return 'text-destructive bg-destructive/10';
    default: return 'text-muted-foreground bg-secondary';
  }
};

const timeAgo = (date: Date) => {
  const seconds = Math.floor((Date.now() - date.getTime()) / 1000);
  if (seconds < 60) return 'Just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
};

const NotificationPanel: React.FC<NotificationPanelProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { notifications, markAsRead, markAllAsRead, unreadCount, respondToApplication } = useNotifications();

  if (!isOpen) return null;

  const handleNotificationClick = (notification: Notification) => {
    markAsRead(notification.id);
    if (notification.jobId && notification.type !== 'application') {
      navigate(`/job/${notification.jobId}`);
      onClose();
    }
  };

  const handleAccept = (e: React.MouseEvent, notification: Notification) => {
    e.stopPropagation();
    respondToApplication(notification.id, 'accepted');
  };

  const handleReject = (e: React.MouseEvent, notification: Notification) => {
    e.stopPropagation();
    respondToApplication(notification.id, 'rejected');
  };

  return (
    <>
      <div className="fixed inset-0 z-[100] bg-background/60 backdrop-blur-sm" onClick={onClose} />
      <div className="fixed right-2 top-14 w-[340px] max-w-[calc(100vw-1rem)] max-h-[70vh] z-[101] animate-scale-in origin-top-right">
        <Card className="overflow-hidden shadow-floating border border-border/50 bg-card">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-border/50">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-semibold text-foreground">Notifications</h3>
              {unreadCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent text-accent-foreground text-xs font-bold">
                  {unreadCount}
                </span>
              )}
            </div>
            <div className="flex items-center gap-1">
              {unreadCount > 0 && (
                <Button variant="ghost" size="sm" onClick={markAllAsRead} className="text-xs text-primary h-8">
                  Mark all read
                </Button>
              )}
              <Button variant="ghost" size="icon" onClick={onClose} className="h-8 w-8">
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Notification List */}
          <div className="overflow-y-auto max-h-[55vh]">
            {notifications.length === 0 ? (
              <div className="p-8 text-center">
                <div className="w-14 h-14 mx-auto mb-3 rounded-full bg-secondary flex items-center justify-center">
                  <Bell className="w-7 h-7 text-muted-foreground" />
                </div>
                <p className="text-sm font-medium text-foreground mb-1">No notifications yet</p>
                <p className="text-xs text-muted-foreground">You will see job applications and updates here</p>
              </div>
            ) : (
              notifications.map((notification) => {
                const Icon = getIcon(notification.type);
                const iconColor = getIconColor(notification.type);
                const isPendingApplication = notification.type === 'application' && notification.status === 'pending';
                return (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={cn(
                      "w-full flex flex-col gap-2 p-4 text-left transition-colors duration-200 hover:bg-secondary/50 border-b border-border/30 last:border-0",
                      !notification.read && "bg-primary-light/30"
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center shrink-0", iconColor)}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className={cn("text-sm text-foreground leading-snug", !notification.read && "font-semibold")}>
                          {notification.title}
                        </p>
                        <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{notification.message}</p>
                        <p className="text-xs text-muted-foreground/70 mt-1">{timeAgo(notification.createdAt)}</p>
                      </div>
                      {!notification.read && (
                        <div className="w-2.5 h-2.5 rounded-full bg-accent shrink-0 mt-1.5" />
                      )}
                    </div>

                    {/* Accept/Reject buttons for pending applications */}
                    {isPendingApplication && (
                      <div className="flex gap-2 ml-[52px]">
                        <Button
                          size="sm"
                          className="flex-1 h-8 text-xs gap-1"
                          onClick={(e) => handleAccept(e, notification)}
                        >
                          <Check className="w-3.5 h-3.5" />
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          className="flex-1 h-8 text-xs gap-1 text-destructive border-destructive/30 hover:bg-destructive/10"
                          onClick={(e) => handleReject(e, notification)}
                        >
                          <Ban className="w-3.5 h-3.5" />
                          Reject
                        </Button>
                      </div>
                    )}

                    {/* Status badge for responded applications */}
                    {notification.type === 'application' && notification.status === 'accepted' && (
                      <div className="ml-[52px]">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-success bg-success/10 px-2.5 py-1 rounded-full">
                          <CheckCircle className="w-3 h-3" />
                          Accepted
                        </span>
                      </div>
                    )}
                    {notification.type === 'application' && notification.status === 'rejected' && (
                      <div className="ml-[52px]">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-destructive bg-destructive/10 px-2.5 py-1 rounded-full">
                          <XCircle className="w-3 h-3" />
                          Rejected
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </Card>
      </div>
    </>
  );
};

export default NotificationPanel;
