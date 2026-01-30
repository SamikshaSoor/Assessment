import { ArrowLeft, Settings, User, HelpCircle, LogOut, ChevronRight } from 'lucide-react';

interface DoctorProfileProps {
  onNavigate: (screen: string) => void;
  onBack: () => void;
}

export function DoctorProfile({ onNavigate, onBack }: DoctorProfileProps) {
  const menuItems = [
    { icon: User, label: 'Edit Profile', color: 'from-[#0A6659] to-[#085448]', screen: 'editProfile' },
    { icon: HelpCircle, label: 'Help & Support', color: 'from-orange-400 to-orange-600', screen: 'helpSupport' },
    { icon: Settings, label: 'Settings', color: 'from-[#0A6659] to-[#085448]', screen: 'settings' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-[64px] pb-[20px] shadow-sm pr-[20px] pl-[20px] rounded-[0px]">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
                        <h2 className="text-[#2D3748]">Profile</h2>
          <div className="w-11" />
        </div>

        {/* Profile Card */}
        <div className="flex flex-col items-center">
          <img
            src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop"
            alt="Doctor"
            className="w-28 h-28 rounded-[28px] object-cover border-4 border-gray-200 mb-4"
          />
          <p className="text-[#2D3748] mb-1">Dr. Rajesh Mehta</p>
          <p className="text-[#718096] text-sm mb-2">MBBS, MD - General Medicine</p>
          <div className="px-4 py-2 bg-gray-100 rounded-xl">
            <p className="text-[#4A5568] text-sm">15 years experience</p>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="px-5 -mt-8 mb-6">
        <div className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-5 shadow-lg grid grid-cols-3 gap-4 px-[20px] py-[24px]">
          <div className="text-center">
            <p className="text-white mb-1">1.2K</p>
            <p className="text-white text-xs">Patients</p>
          </div>
          <div className="text-center border-x border-white/20">
            <p className="text-white mb-1">4.9</p>
            <p className="text-white text-xs">Rating</p>
          </div>
          <div className="text-center">
            <p className="text-white mb-1">250+</p>
            <p className="text-white text-xs">Reviews</p>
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
                className="w-full bg-white rounded-[20px] p-5 shadow-sm hover:shadow-md flex items-center justify-between"
                onClick={() => onNavigate(item.screen)}
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-11 h-11 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center`}>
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