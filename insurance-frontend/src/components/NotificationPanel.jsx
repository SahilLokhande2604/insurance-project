import {
  Bell,
  CheckCircle,
  Info,
  AlertTriangle,
  Clock,
} from 'lucide-react';
import { useNotifications } from '../context/NotificationContext';
import { cn } from '../utils/cn';

function getNotificationIcon(type) {
  switch (type) {
    case 'policy':
      return <Info className="h-5 w-5 text-blue-500" />;
    case 'payment':
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    case 'claim':
      return <AlertTriangle className="h-5 w-5 text-yellow-500" />;
    case 'user':
      return <Bell className="h-5 w-5 text-indigo-500" />;
    default:
      return <Info className="h-5 w-5 text-gray-500" />;
  }
}

export function NotificationPanel() {
  const { notifications, markAsRead } = useNotifications();

  return (
    <div className="absolute right-0 mt-3 w-96 bg-white/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
      
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b bg-gradient-to-r from-indigo-50 to-white">
        <h3 className="font-semibold text-gray-900 flex items-center gap-2">
          <Bell className="h-5 w-5 text-indigo-600" />
          Notifications
        </h3>
        <span className="text-xs text-gray-500">
          {notifications.length} total
        </span>
      </div>

      {/* Body */}
      <div className="max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300">
        {notifications.length === 0 ? (
          <div className="p-10 flex flex-col items-center text-gray-400">
            <Bell className="h-10 w-10 mb-3 opacity-40" />
            <p className="text-sm font-medium">No notifications yet</p>
            <p className="text-xs mt-1">You're all caught up 🎉</p>
          </div>
        ) : (
          notifications.slice(0, 6).map((notification) => (
            <div
              key={notification.id}
              onClick={() =>
                !notification.isRead &&
                markAsRead(notification.id)
              }
              className={cn(
                "flex gap-4 px-5 py-4 transition-all duration-200 cursor-pointer group",
                notification.isRead
                  ? "bg-white hover:bg-gray-50"
                  : "bg-indigo-50/70 hover:bg-indigo-100"
              )}
            >
              {/* Icon */}
              <div className="mt-1">
                {getNotificationIcon(notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-gray-900 capitalize">
                    {notification.eventType
                      ?.toLowerCase()
                      .replaceAll('_', ' ')}
                  </p>

                  {/* Unread dot */}
                  {!notification.isRead && (
                    <span className="h-2 w-2 rounded-full bg-indigo-600 animate-pulse" />
                  )}
                </div>

                <p className="text-sm text-gray-600 mt-1 leading-relaxed">
                  {notification.message}
                </p>

                {/* Timestamp (optional if you have createdAt) */}
                {notification.createdAt && (
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                    <Clock className="h-3 w-3" />
                    {new Date(notification.createdAt).toLocaleString()}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {notifications.length > 6 && (
        <div className="text-center py-3 border-t bg-gray-50 text-sm text-indigo-600 hover:bg-indigo-50 cursor-pointer transition">
          View all notifications
        </div>
      )}
    </div>
  );
}
