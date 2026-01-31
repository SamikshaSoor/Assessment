import { ArrowLeft, User, Phone } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminGuestBookingInfoScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminGuestBookingInfoScreen({ navigate }: AdminGuestBookingInfoScreenProps) {
  const [guestName, setGuestName] = useState('');
  const [guestMobile, setGuestMobile] = useState('');

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!guestName.trim()) {
      toast.error('Please enter guest name');
      return;
    }
    
    if (!guestMobile.trim()) {
      toast.error('Please enter mobile number');
      return;
    }

    if (guestMobile.length < 10) {
      toast.error('Please enter a valid mobile number');
      return;
    }

    const guestData = {
      id: 'GUEST' + Date.now(),
      name: guestName,
      mobile: guestMobile,
      userType: 'Guest User',
      email: null,
      walletBalance: 0,
    };

    navigate('admin-create-booking', { selectedUser: guestData });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-add-booking')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Guest Information</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <div className="bg-[#EFF6FF] rounded-[12px] p-4 mb-6">
          <p className="text-[#1E90FF] text-[12px] leading-relaxed">
            <strong>Guest Booking:</strong> Enter basic details to create a booking for a walk-in customer or non-member.
          </p>
        </div>

        <form onSubmit={handleContinue} className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <div className="space-y-5">
            {/* Guest Name */}
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Guest Name <span className="text-[#EF4444]">*</span>
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Enter guest full name"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Mobile Number <span className="text-[#EF4444]">*</span>
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="tel"
                  value={guestMobile}
                  onChange={(e) => setGuestMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  placeholder="Enter 10-digit mobile number"
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                />
              </div>
              <p className="text-[#718096] text-[11px] mt-1">10 digits without country code</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6">
            <button
              type="button"
              onClick={() => navigate('admin-add-booking')}
              className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-medium hover:bg-[#F5F6F8] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[10px] font-medium hover:bg-[#086650] transition-colors"
            >
              Continue
            </button>
          </div>
        </form>

        {/* Info Card */}
        <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2] mt-4">
          <h4 className="text-[#39434F] text-[13px] font-semibold mb-2">Guest Booking Information</h4>
          <div className="space-y-1.5">
            <p className="text-[#718096] text-[11px] leading-relaxed">
              • Guest bookings are for non-registered users
            </p>
            <p className="text-[#718096] text-[11px] leading-relaxed">
              • No membership benefits or wallet access
            </p>
            <p className="text-[#718096] text-[11px] leading-relaxed">
              • Payment must be completed before booking
            </p>
            <p className="text-[#718096] text-[11px] leading-relaxed">
              • Suggest membership registration for benefits
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
