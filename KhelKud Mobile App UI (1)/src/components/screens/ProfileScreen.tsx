import { User, Phone, Mail, MapPin, Calendar, Trophy, CreditCard, HelpCircle, LogOut, ChevronRight, Crown, Users } from 'lucide-react';
import { useState } from 'react';
import LogoutConfirmation from '../LogoutConfirmation';

interface ProfileScreenProps {
  navigate: (screen: string) => void;
  isMember: boolean;
  setIsMember: (value: boolean) => void;
  onLogout?: () => void;
}

export default function ProfileScreen({ navigate, isMember, setIsMember, onLogout }: ProfileScreenProps) {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const memberDetails = {
    name: 'Gaurav Kumar',
    email: 'gaurav.kumar@email.com',
    phone: '+91 98765 43210',
    location: 'Noida, UP',
    memberSince: 'Jan 2024',
    validUntil: 'Dec 2024',
  };

  const stats = {
    hoursPlayed: 24,
    bookings: 12,
    events: 3,
    achievements: 5,
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F8F9FA]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-6 border-b border-[#E5E5EA]">
        <h2 className="text-[#1A1A1A] font-bold text-[24px]">Profile</h2>
      </div>

      <div className="px-[18px] pt-5 pb-6">
        {/* Profile Card - Modern */}
        <div className="bg-white rounded-[20px] p-6 mb-5 shadow-sm border border-[#E5E5EA]">
          <div className="flex items-center gap-4 mb-5">
            <div className="w-[72px] h-[72px] bg-gradient-to-br from-[#0A6659] to-[#0D9B6A] rounded-[20px] flex items-center justify-center text-white text-[28px] font-bold shadow-md">
              GK
            </div>
            <div className="flex-1">
              <h3 className="text-[#1A1A1A] font-bold mb-2 text-[20px]">{memberDetails.name}</h3>
              <div className={`inline-flex items-center px-3 py-1.5 rounded-full text-[12px] font-bold shadow-sm ${
                isMember 
                  ? 'bg-gradient-to-r from-[#0A6659] to-[#0D9B6A] text-white' 
                  : 'bg-[#E5E5EA] text-[#8E8E93]'
              }`}>
                {isMember ? (
                  <>
                    <Crown className="w-3.5 h-3.5 mr-1.5" />
                    Premium Member
                  </>
                ) : (
                  'Non-member'
                )}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[14px]">
            <div className="flex items-center gap-3 text-[#6B7280]">
              <div className="w-8 h-8 rounded-[10px] bg-[#F8F9FA] flex items-center justify-center">
                <Mail className="w-4 h-4 text-[#0A6659]" />
              </div>
              <span>{memberDetails.email}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <div className="w-8 h-8 rounded-[10px] bg-[#F8F9FA] flex items-center justify-center">
                <Phone className="w-4 h-4 text-[#0A6659]" />
              </div>
              <span>{memberDetails.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-[#6B7280]">
              <div className="w-8 h-8 rounded-[10px] bg-[#F8F9FA] flex items-center justify-center">
                <MapPin className="w-4 h-4 text-[#0A6659]" />
              </div>
              <span>{memberDetails.location}</span>
            </div>
          </div>
        </div>

        {/* Membership Card - Modern Premium Design */}
        {isMember && (
          <div className="bg-gradient-to-br from-[#0A6659] via-[#0D9B6A] to-[#0A6659] rounded-[20px] p-6 mb-5 text-white shadow-lg">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="font-bold mb-1 text-[18px]">Premium Membership</h3>
                <p className="text-white/80 text-[13px] font-medium">Active</p>
              </div>
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                <Crown className="w-7 h-7" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
              <div>
                <div className="text-white/70 text-[12px] mb-1 font-medium">Member Since</div>
                <div className="font-bold text-[16px]">{memberDetails.memberSince}</div>
              </div>
              <div>
                <div className="text-white/70 text-[12px] mb-1 font-medium">Valid Until</div>
                <div className="font-bold text-[16px]">{memberDetails.validUntil}</div>
              </div>
            </div>
          </div>
        )}

        {/* Membership CTA - Non-Member */}
        {!isMember && (
          <div className="bg-gradient-to-br from-[#FF8A00] to-[#FF6B00] rounded-[16px] p-5 mb-4 text-white">
            <div className="flex items-center gap-3 mb-3">
              <Crown className="w-8 h-8" />
              <div>
                <h3 className="font-semibold mb-1">Go Premium!</h3>
                <p className="text-white/90 text-[13px]">Play unlimited for FREE</p>
              </div>
            </div>
            
            <div className="space-y-2 mb-4 text-[13px]">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
                <span>Unlimited free bookings</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
                <span>Priority slot booking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-white/20 rounded-full flex items-center justify-center">
                  <div className="w-1.5 h-1.5 bg-white rounded-full" />
                </div>
                <span>Exclusive event access</span>
              </div>
            </div>

            <div className="flex justify-center">
              <button 
                onClick={() => navigate('membership')}
                className="w-full py-3 bg-white text-[#FF8A00] rounded-[10px] font-semibold"
              >
                Buy Membership Now
              </button>
            </div>
          </div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] text-center">
            <div className="text-[24px] font-semibold text-[#0A6659] mb-1">{stats.hoursPlayed}h</div>
            <div className="text-[#718096] text-[13px]">Hours Played</div>
          </div>
          <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] text-center">
            <div className="text-[24px] font-semibold text-[#0A6659] mb-1">{stats.bookings}</div>
            <div className="text-[#718096] text-[13px]">Bookings</div>
          </div>
          <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] text-center">
            <div className="text-[24px] font-semibold text-[#0A6659] mb-1">{stats.events}</div>
            <div className="text-[#718096] text-[13px]">Events</div>
          </div>
          <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] text-center">
            <div className="text-[24px] font-semibold text-[#0A6659] mb-1">{stats.achievements}</div>
            <div className="text-[#718096] text-[13px]">Achievements</div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2] mb-4">
          {[
            { icon: Users, label: 'Community', screen: 'community', badge: 'NEW' },
            { icon: Calendar, label: 'My Bookings', screen: 'bookings' },
            { icon: CreditCard, label: 'Payment History', screen: 'payment-history' },
            { icon: HelpCircle, label: 'Help & Support', screen: 'help' },
          ].map((item, idx) => (
            <button
              key={idx}
              onClick={() => navigate(item.screen)}
              className="w-full flex items-center justify-between px-5 py-4 border-b border-[#ECEFF2] last:border-0 hover:bg-[#F5F6F8] transition-colors"
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-5 h-5 text-[#718096]" />
                <span className="text-[#39434F]">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 bg-[#10B981] text-white text-[10px] font-semibold rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              <ChevronRight className="w-5 h-5 text-[#718096]" />
            </button>
          ))}
        </div>

        {/* Logout */}
        <button 
          onClick={() => setShowLogoutDialog(true)}
          className="w-full bg-white rounded-[16px] px-5 py-4 border border-[#ECEFF2] flex items-center justify-center gap-2 text-[#FF4444] hover:bg-[#FEF2F2] transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmation 
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={() => {
          setShowLogoutDialog(false);
          if (onLogout) {
            onLogout();
          }
        }}
        userType="member"
      />
    </div>
  );
}