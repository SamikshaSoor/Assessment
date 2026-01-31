import { ArrowLeft, Calendar, Clock, MapPin, Users, Hash } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';

interface BookingDetailScreenProps {
  navigate: (screen: string) => void;
  booking: any;
}

export default function BookingDetailScreen({ navigate, booking }: BookingDetailScreenProps) {
  const defaultBooking = {
    id: 'BK-2024-001',
    sport: 'Badminton',
    icon: '🏸',
    facility: 'PlayZone Sports Arena',
    date: 'Dec 15, 2024',
    time: '6:00 PM - 7:00 PM',
    price: 0,
    status: 'Confirmed',
    friends: ['Rahul Kumar', 'Amit Singh'],
    isMember: true,
  };

  const bookingData = {
    ...defaultBooking,
    ...(booking || {}),
    id: booking?.id || `BK-${Date.now().toString().slice(-6)}`,
  };

  return (
    <div className="h-full overflow-y-auto bg-white" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('bookings')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">Booking Details</h2>
        </div>
      </div>

      <div className="px-[18px] pt-5 pb-8">
        {/* Sport Banner */}
        <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-5 text-white text-center">
          <div className="text-[64px] mb-2">{bookingData.icon}</div>
          <h3 className="font-semibold mb-1">{bookingData.sport}</h3>
          <div className="flex items-center justify-center gap-2">
            <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${
              bookingData.status === 'Confirmed'
                ? 'bg-white/20'
                : 'bg-white/20'
            }`}>
              {bookingData.status}
            </span>
          </div>
        </div>

        {/* Booking Info */}
        <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
          <h3 className="text-[#39434F] mb-4">Booking Information</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Branch</div>
                <div className="text-[#39434F] font-medium">KhelKud - {bookingData.facility}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Date</div>
                <div className="text-[#39434F] font-medium">{bookingData.date}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Clock className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Time Slot</div>
                <div className="text-[#39434F] font-medium">{bookingData.time}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Hash className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Booking ID</div>
                <div className="text-[#39434F] font-medium font-mono">{bookingData.id}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Players */}
        {bookingData.friends && bookingData.friends.length > 0 && (
          <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
            <div className="flex items-center gap-2 mb-4">
              <Users className="w-5 h-5 text-[#0A6659]" />
              <h3 className="text-[#39434F]">Players ({bookingData.friends.length + 1})</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3 p-3 bg-white rounded-[10px]">
                <div className="w-8 h-8 bg-[#0A6659] rounded-full flex items-center justify-center text-white font-medium text-[14px]">
                  G
                </div>
                <span className="text-[#39434F] text-[14px] font-medium">You</span>
              </div>
              {bookingData.friends.map((friend: string, idx: number) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-white rounded-[10px]">
                  <div className="w-8 h-8 bg-[#E8F5F1] rounded-full flex items-center justify-center text-[#0A6659] font-medium text-[14px]">
                    {friend.charAt(0)}
                  </div>
                  <span className="text-[#39434F] text-[14px]">{friend}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Payment Summary */}
        <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
          <h3 className="text-[#39434F] mb-4">Payment Details</h3>
          <div className="space-y-3 text-[14px]">
            <div className="flex justify-between">
              <span className="text-[#718096]">Booking Amount</span>
              <span className="text-[#39434F] font-medium">
                {bookingData.isMember ? 'FREE' : `₹${bookingData.price}`}
              </span>
            </div>
            {bookingData.isMember && (
              <div className="pt-3 border-t border-[#ECEFF2]">
                <div className="p-3 bg-[#E8F5F1] rounded-[10px] text-[#0A6659] text-[13px]">
                  💰 Member benefit: FREE booking
                </div>
              </div>
            )}
          </div>
        </div>

        {/* QR Code */}
        <div className="bg-white border-2 border-[#ECEFF2] rounded-[16px] p-5 text-center">
          <h3 className="text-[#39434F] mb-3">Check-in QR Code</h3>
          <div className="flex justify-center mb-3">
            <div className="p-4 bg-[#F5F6F8] rounded-[12px]">
              <QRCodeSVG
                value={`KHELKUD-BOOKING-${bookingData.id}`}
                size={160}
                level="H"
                includeMargin={false}
              />
            </div>
          </div>
          <p className="text-[#718096] text-[13px]">
            Show this QR code at the venue for check-in
          </p>
        </div>
      </div>
    </div>
  );
}
