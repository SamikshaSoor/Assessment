import { Home, Calendar, FileText, User, Settings, IndianRupee } from 'lucide-react';

interface BottomNavigationProps {
  active: string;
  onNavigate: (screen: string) => void;
  type: 'doctor' | 'patient';
}

export function BottomNavigation({ active, onNavigate, type }: BottomNavigationProps) {
  const doctorTabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'patients', label: 'Patients', icon: User },
    { id: 'payments', label: 'Payments', icon: IndianRupee },
    { id: 'profile', label: 'Settings', icon: Settings },
  ];

  const patientTabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'prescriptions', label: 'Records', icon: FileText },
    { id: 'profile', label: 'Settings', icon: Settings },
  ];

  const tabs = type === 'doctor' ? doctorTabs : patientTabs;

  return (
    <div className="sticky bottom-0 left-0 right-0 bg-white/80 backdrop-blur-2xl border-t border-gray-200/80 px-5 pt-3 pb-6 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className="flex flex-col items-center space-y-1.5 relative group"
            >
              {/* Active Indicator - CRED Style with Gradient */}
              {isActive && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-full shadow-lg shadow-[#0A6659]/40" />
              )}
              
              {/* Icon Container - Premium Style */}
              <div
                className={`w-12 h-12 rounded-[18px] flex items-center justify-center transition-all ${ 
                  isActive
                    ? 'bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] shadow-2xl shadow-[#0A6659]/30 scale-110'
                    : 'bg-gray-50 border border-gray-100 group-hover:bg-gray-100 group-hover:shadow-lg group-hover:scale-105 shadow-sm'
                }`}
              >
                <Icon
                  size={20}
                  className={isActive ? 'text-white' : 'text-gray-500 group-hover:text-[#1A1A1A]'}
                />
              </div>
              
              {/* Label with Gradient for Active State */}
              <span
                className={`text-xs ${
                  isActive 
                    ? 'gradient-text' 
                    : 'text-gray-500 group-hover:text-[#1A1A1A]'
                }`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}