import { Bell, Calendar, FileText, Activity, IndianRupee, ChevronRight, Clock, MapPin, Star, TrendingUp, Sparkles, Plus } from 'lucide-react';

interface PatientDashboardProps {
  onNavigate: (screen: string) => void;
}

export function PatientDashboard({ onNavigate }: PatientDashboardProps) {
  const quickActions = [
    { icon: Calendar, label: 'Appointments', gradient: 'from-[#0A6659] via-[#0D8B7A] to-[#00D9FF]', screen: 'appointments' },
    { icon: FileText, label: 'Records', gradient: 'from-blue-500 via-purple-500 to-pink-500', screen: 'prescriptions' },
    { icon: Activity, label: 'Health Vitals', gradient: 'from-orange-500 via-red-500 to-pink-500', screen: 'vitals' },
    { icon: IndianRupee, label: 'Payments', gradient: 'from-emerald-500 via-teal-500 to-cyan-500', screen: 'payments' },
  ];

  const handleReschedule = () => {
    // Navigate to reschedule appointment page
    onNavigate('rescheduleAppointment');
  };

  const handleViewDetails = () => {
    // Navigate to appointments page to view details
    onNavigate('appointments');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] pb-20">
      {/* Header with Premium Design */}
      <div className="px-5 pt-16 pb-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <button onClick={() => onNavigate('profile')}>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop"
                  alt="Patient"
                  className="w-12 h-12 rounded-[18px] object-cover shadow-lg border-2 border-white"
                />
                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-lg border-2 border-white" />
              </div>
            </button>
            <div>
              <h1 className="text-[#1A1A1A] mb-2 m-[0px]">Hello, Siyam!</h1>
              <p className="text-[#6B7280]">How are you feeling today?</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('notifications')}
            className="relative w-12 h-12 bg-white rounded-[18px] flex items-center justify-center shadow-lg shadow-black/5 border border-gray-100 hover:shadow-xl hover:scale-105"
          >
            <Bell size={20} className="text-[#1A1A1A]" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-full ring-2 ring-white" />
          </button>
        </div>
      </div>

      {/* Next Appointment Card - CRED Light Style */}
      <div className="px-5 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#1A1A1A]">Upcoming Appointment</h2>
        </div>

        <div className="bg-white rounded-[32px] p-6 shadow-2xl shadow-black/5 border border-gray-100">
          {/* Premium floating effect */}
          <div className="absolute top-4 right-4">
            <div className="w-8 h-8 bg-gradient-to-br from-[#0A6659]/10 to-[#00D9FF]/10 rounded-full flex items-center justify-center">
              <Sparkles size={14} className="text-[#0A6659]" />
            </div>
          </div>
          
          <div className="flex items-center space-x-4 mb-5">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop"
                alt="Doctor"
                className="w-16 h-16 rounded-[20px] object-cover shadow-md"
              />
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-xl flex items-center justify-center shadow-lg">
                <Star size={12} className="text-white fill-white" />
              </div>
            </div>
            <div className="flex-1">
              <p className="text-[#1A1A1A] mb-1">Dr. Rajesh Mehta</p>
              <p className="text-[#6B7280] text-sm mb-2">General Medicine</p>
              <div className="flex items-center space-x-1">
                <Star size={14} className="text-yellow-500" fill="#EAB308" />
                <span className="text-[#1A1A1A] text-sm">4.9</span>
                <span className="text-[#9CA3AF] text-sm">(250+)</span>
              </div>
            </div>
          </div>

          <div className="space-y-3 mb-5">
            <div className="flex items-center space-x-3 bg-gradient-to-br from-gray-50 to-white rounded-[20px] p-4 border border-gray-100 shadow-sm">
              <div className="w-11 h-11 bg-gradient-to-br from-[#0A6659] to-[#00D9FF] rounded-[16px] flex items-center justify-center shadow-lg shadow-[#0A6659]/20">
                <Calendar size={20} className="text-white" />
              </div>
              <div>
                <p className="text-[#9CA3AF] text-xs mb-0.5">Date & Time</p>
                <p className="text-[#1A1A1A] text-sm">Dec 15, 2025 • 10:00 AM</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <button
              onClick={handleReschedule}
              className="w-full bg-gray-50 border border-gray-200 text-[#1A1A1A] py-4 rounded-[18px] hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-black/5 transition-all"
            >
              Reschedule
            </button>
            <button
              onClick={handleViewDetails}
              className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[18px] hover:scale-[1.02] active:scale-[0.98] shadow-xl shadow-[#0A6659]/30 transition-all"
            >
              View Details
            </button>
          </div>
        </div>
      </div>

      {/* Quick Actions with Bold Gradients */}
      <div className="px-5 mb-6">
        <h2 className="text-[#1A1A1A] mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={() => onNavigate(action.screen)}
                className="group relative bg-white rounded-[28px] p-6 border border-gray-100 shadow-lg shadow-black/5 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] text-left overflow-hidden"
              >
                {/* Subtle gradient background on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${action.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`w-14 h-14 bg-gradient-to-br ${action.gradient} rounded-[20px] flex items-center justify-center mb-4 shadow-xl transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <Icon size={26} className="text-white" />
                  </div>
                  <p className="text-[#1A1A1A]">{action.label}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Health Summary - Light Premium Cards */}
      

      {/* Recent Activity */}
      

      {/* Floating Book Appointment Button */}
      <button 
        onClick={() => onNavigate('bookAppointment')}
        className="fixed bottom-28 right-8 w-14 h-14 bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-2xl shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-10"
      >
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}