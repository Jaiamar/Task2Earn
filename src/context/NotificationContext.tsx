import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface Notification {
  id: string;
  type: 'application' | 'accepted' | 'rejected' | 'info';
  title: string;
  message: string;
  jobId?: string;
  read: boolean;
  createdAt: Date;
  status?: 'pending' | 'accepted' | 'rejected';
  applicantName?: string;
}

interface NotificationContextType {
  notifications: Notification[];
  addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  respondToApplication: (id: string, response: 'accepted' | 'rejected') => void;
  unreadCount: number;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
    const newNotification: Notification = {
      ...notification,
      id: Date.now().toString(),
      read: false,
      createdAt: new Date(),
      status: notification.type === 'application' ? 'pending' : undefined,
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(n => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const respondToApplication = (id: string, response: 'accepted' | 'rejected') => {
    setNotifications(prev =>
      prev.map(n => {
        if (n.id === id) {
          return {
            ...n,
            status: response,
            read: true,
            message: response === 'accepted'
              ? `You accepted this application. The worker can now come and complete the job.`
              : `You rejected this application.`,
          };
        }
        return n;
      })
    );
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, markAsRead, markAllAsRead, respondToApplication, unreadCount }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
