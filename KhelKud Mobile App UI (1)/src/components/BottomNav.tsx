import { Home, Dumbbell, Calendar, Users, User } from 'lucide-react';

interface BottomNavProps {
  currentScreen: string;
  navigate: (screen: string) => void;
}

export default function BottomNav({ currentScreen, navigate }: BottomNavProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'sports', label: 'Sports', icon: Dumbbell },
    { id: 'bookings', label: 'Booking', icon: Calendar },
    { id: 'community', label: 'Community', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="absolute bottom-[24px] left-0 right-0 h-[58px] bg-white border-t border-[#E5E5EA] flex items-center justify-around px-4 shadow-sm">
      {navItems.map((item) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            className="flex flex-col items-center justify-center gap-[4px] py-2 px-2 min-w-[60px] transition-all"
          >
            <Icon
              className={`w-[22px] h-[22px] ${isActive ? 'text-[#0A8F58]' : 'text-[#8E8E93]'}`}
              strokeWidth={isActive ? 2.5 : 2}
            />
            <span className={`text-[10px] ${isActive ? 'text-[#0A8F58] font-bold' : 'text-[#8E8E93] font-medium'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
