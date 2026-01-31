import { ArrowLeft, Calendar, Clock, MapPin, Users, DollarSign, Phone, Mail, AlertCircle } from 'lucide-react';

interface EmployeeBookingDetailScreenProps {
  navigate: (screen: string) => void;
  booking: any;
}

export default function EmployeeBookingDetailScreen({ navigate, booking }: EmployeeBookingDetailScreenProps) {
  if (!booking) {
    return (
      <div className="h-full flex items-center justify-center bg-[#F5F6F8]">
        <p className="text-[#718096]">No booking data</p>
      </div>
    );
  }

  const getStatusBadge = (status: string) => {
    const styles = {
      upcoming: 'bg-[#EFF6FF] text-[#1E90FF] border-[#BFDBFE]',
      completed: 'bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]',
      cancelled: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
    };
    return styles[status as keyof typeof styles] || styles.upcoming;
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('employee-bookings')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">Booking Details</h2>
            <p className="text-[#718096] text-[12px]">#{booking.id}</p>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-[11px] font-medium border ${getStatusBadge(booking.status)}`}>
            {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
          </div>
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Read-Only Notice */}
        <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded-[12px] p-4 mb-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[#39434F] text-[13px] font-medium mb-1">View Only</p>
              <p className="text-[#718096] text-[11px]">
                As an employee, you can view booking details but cannot edit or delete this booking.
              </p>
            </div>
          </div>
        </div>

        {/* Sport Card */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="text-[40px]">{booking.sportIcon}</div>
              <div>
                <h3 className="text-[#39434F] font-semibold text-[16px]">{booking.sport}</h3>
                <p className="text-[#718096] text-[13px]">{booking.facility}</p>
              </div>
            </div>
            <div className="text-right">
              <p className={`font-semibold text-[18px] ${booking.bookingType === 'member' ? 'text-[#0A6659]' : 'text-[#39434F]'}`}>
                {booking.amount}
              </p>
              <p className="text-[#718096] text-[11px]">
                {booking.bookingType === 'member' ? 'Member Rate' : 'Standard Rate'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#ECEFF2]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#E8F5F1] rounded-[8px] flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#0A6659]" />
              </div>
              <div>
                <p className="text-[#718096] text-[10px]">Date</p>
                <p className="text-[#39434F] text-[13px] font-medium">{booking.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#1E90FF]" />
              </div>
              <div>
                <p className="text-[#718096] text-[10px]">Time</p>
                <p className="text-[#39434F] text-[13px] font-medium">{booking.time}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Member Details */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Member Details</h3>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold">
              {booking.member.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div className="flex-1">
              <p className="text-[#39434F] font-medium text-[14px] mb-1">{booking.member}</p>
              <div className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium ${
                booking.memberType === 'Premium' 
                  ? 'bg-[#0A6659] text-white' 
                  : 'bg-[#F5F6F8] text-[#718096]'
              }`}>
                {booking.memberType}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[13px]">
            <div className="flex items-center gap-3 text-[#718096]">
              <Phone className="w-4 h-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Mail className="w-4 h-4" />
              <span>{booking.member.toLowerCase().replace(' ', '.')}@email.com</span>
            </div>
          </div>
        </div>

        {/* Booking Information */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Booking Information</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-[#718096] text-[13px]">Booking ID</span>
              <span className="text-[#39434F] text-[13px] font-medium">#{booking.id}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Branch</span>
              <span className="text-[#39434F] text-[13px] font-medium">{booking.branch}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Booking Type</span>
              <span className="text-[#39434F] text-[13px] font-medium capitalize">{booking.bookingType.replace('-', ' ')}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Status</span>
              <div className={`px-2 py-1 rounded-full text-[10px] font-medium border ${getStatusBadge(booking.status)}`}>
                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Booked On</span>
              <span className="text-[#39434F] text-[13px] font-medium">Dec 1, 2024, 3:45 PM</span>
            </div>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Payment Details</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[#718096] text-[13px]">Booking Amount</span>
              <span className="text-[#39434F] text-[13px] font-medium">
                {booking.bookingType === 'member' ? '₹500' : booking.amount}
              </span>
            </div>
            
            {booking.bookingType === 'member' && (
              <>
                <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
                  <span className="text-[#718096] text-[13px]">Member Discount</span>
                  <span className="text-[#10B981] text-[13px] font-medium">- ₹500</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
                  <span className="text-[#39434F] text-[14px] font-semibold">Total Paid</span>
                  <span className="text-[#0A6659] text-[16px] font-semibold">FREE</span>
                </div>
              </>
            )}
            
            {booking.bookingType === 'non-member' && (
              <>
                <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
                  <span className="text-[#39434F] text-[14px] font-semibold">Total Paid</span>
                  <span className="text-[#39434F] text-[16px] font-semibold">{booking.amount}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
                  <span className="text-[#718096] text-[13px]">Payment Method</span>
                  <span className="text-[#39434F] text-[13px] font-medium">UPI</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
                  <span className="text-[#718096] text-[13px]">Transaction ID</span>
                  <span className="text-[#39434F] text-[13px] font-medium">TXN{booking.id}</span>
                </div>
              </>
            )}
            
            <div className="flex justify-between items-center pt-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Payment Status</span>
              <div className="px-2 py-1 bg-[#ECFDF5] text-[#10B981] rounded-[6px] text-[10px] font-medium border border-[#BBF7D0]">
                {booking.bookingType === 'member' ? 'No Payment Required' : 'Paid'}
              </div>
            </div>
          </div>
        </div>

        {/* Disabled Action Buttons - Show but disabled */}
        <div className="grid grid-cols-2 gap-3">
          <button
            disabled
            className="py-3 bg-[#F5F6F8] text-[#9CA3AF] rounded-[10px] font-semibold cursor-not-allowed border border-[#ECEFF2]"
          >
            Edit Booking
          </button>
          <button
            disabled
            className="py-3 bg-[#F5F6F8] text-[#9CA3AF] rounded-[10px] font-semibold cursor-not-allowed border border-[#ECEFF2]"
          >
            Cancel Booking
          </button>
        </div>
      </div>
    </div>
  );
}
