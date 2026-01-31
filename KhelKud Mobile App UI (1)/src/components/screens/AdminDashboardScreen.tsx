import { Calendar, Users, DollarSign, Clock, TrendingUp, Shield, ChevronRight, Plus, Settings, Trophy } from 'lucide-react';

interface AdminDashboardScreenProps {
  navigate: (screen: string) => void;
  adminData: any;
}

export default function AdminDashboardScreen({ navigate, adminData }: AdminDashboardScreenProps) {
  const stats = [
    {
      title: 'Total Bookings',
      value: '234',
      change: '+12 today',
      icon: Calendar,
      color: '#0A6659',
      bgColor: '#E8F5F1',
      screen: 'admin-bookings'
    },
    {
      title: 'Total Sports',
      value: '18',
      change: '6 pending',
      icon: Clock,
      color: '#1E90FF',
      bgColor: '#EFF6FF',
      screen: 'admin-sports'
    },
    {
      title: 'Total Members',
      value: '456',
      change: '+8 this week',
      icon: Users,
      color: '#FF8A00',
      bgColor: '#FFF7ED',
      screen: 'admin-users'
    },
    {
      title: 'Total Transactions',
      value: '₹1,24,500',
      change: 'This month',
      icon: DollarSign,
      color: '#10B981',
      bgColor: '#ECFDF5',
      screen: 'admin-transactions'
    },
  ];

  const recentActivity = [
    {
      type: 'booking',
      title: 'New Booking - Badminton',
      description: 'Court 2 • 4:00 PM - 5:00 PM',
      time: '5 mins ago',
      icon: Calendar,
      iconBg: '#E8F5F1',
      iconColor: '#0A6659'
    },
    {
      type: 'user',
      title: 'New User Joined',
      description: 'Rahul Verma - Premium Plan',
      time: '15 mins ago',
      icon: Users,
      iconBg: '#FFF7ED',
      iconColor: '#FF8A00'
    },
    {
      type: 'payment',
      title: 'Payment Received',
      description: '₹500 - Booking #BK4521',
      time: '30 mins ago',
      icon: DollarSign,
      iconBg: '#ECFDF5',
      iconColor: '#10B981'
    },
  ];

  const quickActions = [
    {
      title: 'Add Booking',
      icon: Calendar,
      color: '#0A6659',
      bgColor: '#E8F5F1',
      screen: 'admin-add-booking'
    },
    {
      title: 'Add User',
      icon: Users,
      color: '#FF8A00',
      bgColor: '#FFF7ED',
      screen: 'admin-add-user'
    },
    {
      title: 'Sports Events',
      icon: Trophy,
      color: '#9333EA',
      bgColor: '#F3E8FF',
      screen: 'admin-events'
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-5 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-1">
          <h2 className="text-[#39434F]">Admin Dashboard</h2>
        </div>
        <p className="text-[#718096] text-[13px]">
          Welcome back, {adminData?.name || 'Admin'}
        </p>
        <div className="mt-2 inline-flex items-center px-3 py-1 bg-[#E8F5F1] text-[#0A6659] rounded-full text-[11px] font-medium">
          {adminData?.facility_name || 'All'} Branch
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <button
                key={index}
                onClick={() => navigate(stat.screen)}
                className="bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-95"
              >
                <div 
                  className="w-10 h-10 rounded-[10px] flex items-center justify-center mb-3"
                  style={{ backgroundColor: stat.bgColor }}
                >
                  <Icon className="w-5 h-5" style={{ color: stat.color }} />
                </div>
                <div className="text-left">
                  <p className="text-[#718096] text-[11px] mb-1">{stat.title}</p>
                  <p className="text-[#39434F] font-semibold text-[18px] mb-1">{stat.value}</p>
                  <p className="text-[#718096] text-[10px]">{stat.change}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="mb-6">
          <h3 className="text-[#39434F] font-semibold mb-3">Quick Actions</h3>
          <div className="grid grid-cols-3 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={() => navigate(action.screen)}
                  className="bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-95"
                >
                  <div 
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center mx-auto mb-2"
                    style={{ backgroundColor: action.bgColor }}
                  >
                    <Icon className="w-5 h-5" style={{ color: action.color }} />
                  </div>
                  <p className="text-[#39434F] text-[11px] font-medium text-center">{action.title}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#39434F] font-semibold">Recent Activity</h3>
            <button className="text-[#0A6659] text-[12px] font-medium">View All</button>
          </div>
          
          <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
            {recentActivity.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-4 ${
                    index !== recentActivity.length - 1 ? 'border-b border-[#ECEFF2]' : ''
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-[10px] flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: activity.iconBg }}
                  >
                    <Icon className="w-4 h-4" style={{ color: activity.iconColor }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#39434F] text-[13px] font-medium mb-1">{activity.title}</p>
                    <p className="text-[#718096] text-[12px] mb-1">{activity.description}</p>
                    <p className="text-[#718096] text-[11px]">{activity.time}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Admin Permissions Notice */}
        <div className="bg-gradient-to-r from-[#E8F5F1] to-[#EFF6FF] border border-[#0A6659] rounded-[12px] p-4">
          <div className="flex gap-3">
            <Shield className="w-5 h-5 text-[#0A6659] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[#39434F] text-[13px] font-medium mb-1">Full Admin Access</p>
              <p className="text-[#718096] text-[11px]">
                You have complete CRUD permissions across all modules including Users, Bookings, Sports, Events, Facilities, and Transactions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}