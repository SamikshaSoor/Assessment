import { ArrowLeft, Bell, Calendar, Heart, Pill, MessageCircle, CheckCircle, X, Users } from 'lucide-react';
import { useState } from 'react';

interface NotificationsProps {
  onNavigate: (screen: string) => void;
}

export function Notifications({ onNavigate }: NotificationsProps) {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'appointment',
      title: 'New Appointment Request',
      message: 'Priya Sharma has requested an appointment for tomorrow at 10:30 AM',
      time: '1 hour ago',
      icon: Calendar,
      color: 'from-blue-500 to-blue-600',
      unread: true
    },
    {
      id: 2,
      type: 'patient',
      title: 'Patient Checked In',
      message: 'Rajesh Kumar is in the waiting room for his 2:00 PM appointment',
      time: '3 hours ago',
      icon: Users,
      color: 'from-emerald-500 to-teal-600',
      unread: true
    },
    {
      id: 3,
      type: 'message',
      title: 'Patient Message',
      message: 'Amit Patel asked about prescription dosage',
      time: '5 hours ago',
      icon: MessageCircle,
      color: 'from-purple-500 to-purple-600',
      unread: false
    },
    {
      id: 4,
      type: 'report',
      title: 'Lab Results Available',
      message: 'Blood test results for Neha Gupta are now available',
      time: '1 day ago',
      icon: Pill,
      color: 'from-red-500 to-pink-600',
      unread: false
    },
    {
      id: 5,
      type: 'payment',
      title: 'Payment Received',
      message: 'Payment of ₹800 received from Vikram Singh',
      time: '2 days ago',
      icon: CheckCircle,
      color: 'from-green-500 to-green-600',
      unread: false
    }
  ]);

  const markAsRead = (id: number) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === id ? { ...notif, unread: false } : notif
      )
    );
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, unread: false }))
    );
  };

  const unreadCount = notifications.filter(n => n.unread).length;

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('profile')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">Notifications</h2>
              <p className="text-[#718096] text-sm">
                {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
              </p>
            </div>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={markAllAsRead}
              className="text-[#0A6659] text-sm hover:underline"
            >
              Mark all read
            </button>
          )}
        </div>
      </div>

      {/* Notifications List */}
      <div className="px-5 py-6">
        {notifications.length === 0 ? (
          <div className="bg-white rounded-[24px] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Bell size={32} className="text-[#CBD5E0]" />
            </div>
            <p className="text-[#2D3748] mb-2">No Notifications</p>
            <p className="text-[#718096] text-sm">You're all caught up! Check back later.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {notifications.map((notification) => {
              const Icon = notification.icon;
              return (
                <div
                  key={notification.id}
                  className={`bg-white rounded-[24px] p-5 shadow-sm relative ${
                    notification.unread ? 'border-2 border-[#0A6659]/20' : ''
                  }`}
                >
                  {notification.unread && (
                    <div className="absolute top-5 right-5">
                      <div className="w-2.5 h-2.5 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-full ring-2 ring-white" />
                    </div>
                  )}
                  
                  <div className="flex items-start space-x-4 mb-3">
                    <div className={`w-12 h-12 bg-gradient-to-br ${notification.color} rounded-[16px] flex items-center justify-center flex-shrink-0`}>
                      <Icon size={22} className="text-white" />
                    </div>
                    <div className="flex-1 min-w-0 pr-6">
                      <p className="text-[#2D3748] mb-1">{notification.title}</p>
                      <p className="text-[#718096] text-sm mb-2 leading-relaxed">
                        {notification.message}
                      </p>
                      <p className="text-[#A0AEC0] text-xs">{notification.time}</p>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center space-x-2 pt-3 border-t border-gray-100">
                    {notification.unread && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="flex-1 py-2.5 bg-gray-50 text-[#2D3748] rounded-xl text-sm hover:bg-gray-100 transition-colors"
                      >
                        Mark as Read
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className={`${
                        notification.unread ? 'w-auto px-4' : 'flex-1'
                      } py-2.5 bg-red-50 text-red-600 rounded-xl text-sm hover:bg-red-100 transition-colors flex items-center justify-center space-x-1`}
                    >
                      <X size={16} />
                      <span>Delete</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
