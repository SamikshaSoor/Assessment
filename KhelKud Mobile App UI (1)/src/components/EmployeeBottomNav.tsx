import { Home, Calendar, Users, DollarSign, User } from 'lucide-react';

interface EmployeeBottomNavProps {
  currentScreen: string;
  navigate: (screen: string) => void;
}

export default function EmployeeBottomNav({ currentScreen, navigate }: EmployeeBottomNavProps) {
  const navItems = [
    { id: 'employee-dashboard', icon: Home, label: 'Dashboard' },
    { id: 'employee-bookings', icon: Calendar, label: 'Bookings' },
    { id: 'employee-members', icon: Users, label: 'Members' },
    { id: 'employee-transactions', icon: DollarSign, label: 'Transactions' },
    { id: 'employee-profile', icon: User, label: 'Profile' },
  ];

  const isActive = (screen: string) => {
    // Check if current screen matches or is a sub-screen
    if (currentScreen === screen) return true;
    
    // Dashboard sub-screens
    if (screen === 'employee-dashboard' && currentScreen === 'employee-dashboard') return true;
    
    // Bookings sub-screens
    if (screen === 'employee-bookings' && (
      currentScreen === 'employee-bookings' ||
      currentScreen === 'employee-add-booking' ||
      currentScreen === 'employee-booking-detail'
    )) return true;
    
    // Members sub-screens
    if (screen === 'employee-members' && (
      currentScreen === 'employee-members' ||
      currentScreen === 'employee-add-member' ||
      currentScreen === 'employee-member-detail'
    )) return true;
    
    // Sports sub-screens
    if (screen === 'employee-sports' && (
      currentScreen === 'employee-sports' ||
      currentScreen === 'employee-sport-availability'
    )) return true;
    
    // Transactions sub-screens
    if (screen === 'employee-transactions' && (
      currentScreen === 'employee-transactions' ||
      currentScreen === 'employee-transaction-detail'
    )) return true;
    
    // Profile
    if (screen === 'employee-profile' && currentScreen === 'employee-profile') return true;
    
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
