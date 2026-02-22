import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { notificationApi } from '../api/notificationApi';
import { useAuth } from '../context/AuthContext';

const NotificationContext = createContext(undefined);

export function NotificationProvider({ children }) {
  const { user, isAuthenticated } = useAuth();

  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const unreadCount =
    notifications?.filter(n => !n.isRead)?.length || 0;

  const refreshNotifications = useCallback(async () => {
    if (!user?.username) return;

    setIsLoading(true);
    try {
      const data = await notificationApi.getUserNotifications(
        user.username
      );

      const sorted = [...(Array.isArray(data) ? data : [])]
        .sort((a, b) =>
          new Date(b.createdAt) - new Date(a.createdAt)
        );

      setNotifications(sorted);
    } catch (error) {
      console.error('Failed to fetch notifications:', error);
      setNotifications([]);
    } finally {
      setIsLoading(false);
    }
  }, [user?.username]);

  useEffect(() => {
    if (user?.username) {
      refreshNotifications();
    } else {
      setNotifications([]);
    }
  }, [user?.username, refreshNotifications]);

  const markAsRead = async (id) => {
    try {
      await notificationApi.markAsRead(id);

      setNotifications(prev =>
        prev.map(n =>
          n.id === id ? { ...n, isRead: true } : n
        )
      );
    } catch (error) {
      console.error('Failed to mark as read:', error);
    }
  };

  const markAllAsRead = async () => {
    if (!user?.username) return;

    try {
      await notificationApi.markAllAsRead(user.username);

      setNotifications(prev =>
        prev.map(n => ({ ...n, isRead: true }))
      );
    } catch (error) {
      console.error('Failed to mark all as read:', error);
    }
  };

  return (
    <NotificationContext.Provider
      value={{
        notifications,
        unreadCount,
        isLoading,
        markAsRead,
        markAllAsRead,
        refreshNotifications,
      }}
    >
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      'useNotifications must be used within NotificationProvider'
    );
  }
  return context;
}
