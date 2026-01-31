import { ArrowLeft, UserCheck, UserPlus } from 'lucide-react';

interface AdminAddBookingScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminAddBookingScreen({ navigate }: AdminAddBookingScreenProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-dashboard')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Select Booking Type</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <p className="text-[#718096] text-[14px] mb-6 text-center">
          Choose how you want to create this booking
        </p>

        {/* Existing Member Booking */}
        <button
          onClick={() => navigate('admin-member-booking-search')}
          className="w-full bg-white rounded-[16px] p-6 border-2 border-[#ECEFF2] hover:border-[#0A8F58] transition-all mb-4 group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-[12px] flex items-center justify-center group-hover:scale-110 transition-transform">
              <UserCheck className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-[#39434F] font-semibold text-[16px] mb-1">Existing Member Booking</h3>
              <p className="text-[#718096] text-[12px]">Search and select a registered user</p>
            </div>
          </div>
          <div className="bg-[#E8F5F1] rounded-[8px] p-3">
            <p className="text-[#0A8F58] text-[11px] leading-relaxed">
              • Search by name, mobile, or User ID<br />
              • Access to membership benefits and wallet<br />
              • Automatic booking history tracking
            </p>
          </div>
        </button>

        {/* Guest / Non-Member Booking */}
        <button
          onClick={() => navigate('admin-guest-booking-info')}
          className="w-full bg-white rounded-[16px] p-6 border-2 border-[#ECEFF2] hover:border-[#1E90FF] transition-all group"
        >
          <div className="flex items-center gap-4 mb-3">
            <div className="w-14 h-14 bg-gradient-to-br from-[#1E90FF] to-[#1C7ED6] rounded-[12px] flex items-center justify-center group-hover:scale-110 transition-transform">
              <UserPlus className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1 text-left">
              <h3 className="text-[#39434F] font-semibold text-[16px] mb-1">Guest / Non-Member Booking</h3>
              <p className="text-[#718096] text-[12px]">Enter guest details to proceed</p>
            </div>
          </div>
          <div className="bg-[#EFF6FF] rounded-[8px] p-3">
            <p className="text-[#1E90FF] text-[11px] leading-relaxed">
              • Quick booking for walk-in customers<br />
              • Enter basic details (Name & Mobile)<br />
              • No membership required
            </p>
          </div>
        </button>
      </div>
    </div>
  );
}
