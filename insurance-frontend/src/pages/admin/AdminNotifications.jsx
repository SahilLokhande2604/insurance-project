import { useState, useEffect } from 'react';
import {
  Loader2,
  Info,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
} from 'lucide-react';
import { notificationApi } from '../../api/notificationApi';

export function AdminNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filteredNotifications, setFilteredNotifications] = useState([]);

  // Relevant event types to show
  const relevantEventTypes = [
    'USER_REGISTERED',
    'CLAIM_FILED',
    'PAYMENT_SUCCESS',
    'POLICY_CREATED'
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await notificationApi.getAllNotifications();
        setNotifications(data);
        // Filter notifications based on event_type
        const filtered = data.filter((notif) =>
          relevantEventTypes.includes(notif.eventType)
        );
        setFilteredNotifications(filtered);
      } catch (error) {
        console.error('Failed to fetch notifications:', error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-indigo-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Admin Notifications</h1>
          <p className="text-gray-500">Notifications related to user registration, claims, payments, and policies</p>
        </div>
      </div>
      
      {/* Notifications List */}
      {filteredNotifications.length === 0 ? (
        <div className="text-gray-500 text-center py-8">No notifications to display</div>
      ) : (
        filteredNotifications.map((notif) => (
          <div
            key={notif.id}
            className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-4"
          >
            <div className="flex items-center gap-4">
              {/* Icon based on notification type */}
              {notif.type === 'user' && (
                <div className="h-10 w-10 bg-indigo-100 rounded-xl flex items-center justify-center">
                  <Info className="h-6 w-6 text-indigo-600" />
                </div>
              )}
              {notif.type === 'claim' && (
                <div className="h-10 w-10 bg-yellow-100 rounded-xl flex items-center justify-center">
                  <AlertTriangle className="h-6 w-6 text-yellow-600" />
                </div>
              )}
              {notif.type === 'payment' && (
                <div className="h-10 w-10 bg-green-100 rounded-xl flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-600" />
                </div>
              )}
              {notif.event_type === 'POLICY_CREATED' && (
                <div className="h-10 w-10 bg-blue-100 rounded-xl flex items-center justify-center">
                  <Info className="h-6 w-6 text-blue-600" />
                </div>
              )}

              {/* Notification Message */}
              <div className="flex-1">
                <p className="font-medium text-gray-900">{notif.message}</p>
                <p className="font-medium text-gray-900">User: {notif.username}</p>
                <p className="text-sm text-gray-500">
                  {new Date(notif.createdAt).toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}