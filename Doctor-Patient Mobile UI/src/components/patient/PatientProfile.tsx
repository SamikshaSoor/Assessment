import { ArrowLeft, Settings, User, HelpCircle, LogOut, ChevronRight, Heart } from 'lucide-react';

interface PatientProfileProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function PatientProfile({ onNavigate, onBack }: PatientProfileProps) {
  const menuItems = [
    { icon: User, label: 'Edit Profile', color: 'from-[#0A6659] to-[#085448]', screen: 'editProfile' },
    { icon: Heart, label: 'My Health Records', color: 'from-red-400 to-red-600', screen: 'healthRecords' },
    { icon: HelpCircle, label: 'Help & Support', color: 'from-orange-400 to-orange-600', screen: 'helpSupport' },
    { icon: Settings, label: 'Settings', color: 'from-[#0A6659] to-[#085448]', screen: 'settings' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-8 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <p className="text-[#2D3748]">My Profile</p>
          <div className="w-11" />
        </div>

        {/* Profile Card */}
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop"
            alt="Patient"
            className="w-28 h-28 rounded-[28px] object-cover border-4 border-gray-200 mb-4"
          />
          <p className="text-[#2D3748] mb-1">Siyam Patel</p>
          <p className="text-[#718096] text-sm mb-2">Male • 28 years • O+</p>
          <div className="px-4 py-2 bg-gray-100 rounded-xl">
            <p className="text-[#4A5568] text-sm">ID: PAT-2025-001</p>
          </div>
        </div>
      </div>

      {/* Health Summary */}
      <div className="px-5 -mt-8 mb-6">
        <div className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-5 shadow-lg">
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <p className="text-white mb-1">12</p>
              <p className="text-white text-xs">Consultations</p>
            </div>
            <div className="text-center border-x border-white/20">
              <p className="text-white mb-1">8</p>
              <p className="text-white text-xs">Prescriptions</p>
            </div>
            <div className="text-center">
              <p className="text-white mb-1">85%</p>
              <p className="text-white text-xs">Health Score</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="px-5 pb-6">
        <div className="space-y-3">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <button
                key={index}
                onClick={() => onNavigate(item.screen)}
                className="w-full bg-white rounded-[20px] p-5 shadow-sm flex items-center justify-between"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center`}>
                    <Icon size={20} className="text-white" />
                  </div>
                  <p className="text-[#2D3748]">{item.label}</p>
                </div>
                <ChevronRight size={20} className="text-[#CBD5E0]" />
              </button>
            );
          })}
        </div>

        {/* Logout */}
        <button
          onClick={onBack}
          className="w-full mt-6 bg-red-50 rounded-[20px] p-5 shadow-sm flex items-center justify-center space-x-3"
        >
          <LogOut size={20} className="text-red-600" />
          <p className="text-red-600">Logout</p>
        </button>
      </div>
    </div>
  );
}