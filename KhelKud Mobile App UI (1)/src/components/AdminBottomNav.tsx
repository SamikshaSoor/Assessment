import { Home, Calendar, Users, DollarSign, User } from 'lucide-react';

interface AdminBottomNavProps {
  currentScreen: string;
  navigate: (screen: string) => void;
}

export default function AdminBottomNav({ currentScreen, navigate }: AdminBottomNavProps) {
  const navItems = [
    { id: 'admin-dashboard', icon: Home, label: 'Dashboard' },
    { id: 'admin-bookings', icon: Calendar, label: 'Bookings' },
    { id: 'admin-users', icon: Users, label: 'Users' },
    { id: 'admin-transactions', icon: DollarSign, label: 'Transactions' },
    { id: 'admin-profile', icon: User, label: 'Profile' },
  ];

  const isActive = (screen: string) => {
    // Check if current screen matches or is a sub-screen
    if (currentScreen === screen) return true;
    
    // Dashboard sub-screens
    if (screen === 'admin-dashboard' && currentScreen === 'admin-dashboard') return true;
    
    // Bookings sub-screens
    if (screen === 'admin-bookings' && (
      currentScreen === 'admin-bookings' ||
      currentScreen === 'admin-add-booking' ||
      currentScreen === 'admin-booking-detail'
    )) return true;
    
    // Users sub-screens (previously Members)
    if (screen === 'admin-users' && (
      currentScreen === 'admin-users' ||
      currentScreen === 'admin-add-user' ||
      currentScreen === 'admin-user-detail'
    )) return true;
    
    // Sports sub-screens
    if (screen === 'admin-sports' && (
      currentScreen === 'admin-sports' ||
      currentScreen === 'admin-sport-availability'
    )) return true;
    
    // Transactions sub-screens
    if (screen === 'admin-transactions' && (
      currentScreen === 'admin-transactions' ||
      currentScreen === 'admin-transaction-detail'
    )) return true;
    
    // Profile
    if (screen === 'admin-profile' && currentScreen === 'admin-profile') return true;
    
    return false;
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] h-[74px] flex items-center justify-around px-2">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = isActive(item.id);
        
        return (
          <button
            key={item.id}
            onClick={() => navigate(item.id)}
            className="flex flex-col items-center justify-center gap-1 flex-1 h-full transition-colors"
          >
            <Icon 
              className={`w-5 h-5 ${active ? 'text-[#0A6659]' : 'text-[#718096]'}`}
              strokeWidth={active ? 2.5 : 2}
            />
            <span className={`text-[10px] ${active ? 'text-[#0A6659] font-semibold' : 'text-[#718096]'}`}>
              {item.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}
