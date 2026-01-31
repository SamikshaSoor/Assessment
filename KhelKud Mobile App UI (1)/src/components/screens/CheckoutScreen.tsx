import { ArrowLeft, Users } from 'lucide-react';
import { useState } from 'react';
import BookingSuccessPopup from '../BookingSuccessPopup';

interface CheckoutScreenProps {
  navigate: (screen: string) => void;
  isMember: boolean;
  isOpenForCommunity?: boolean;
  totalPlayersNeeded?: number;
  confirmedPlayers?: number;
}

export default function CheckoutScreen({ 
  navigate, 
  isMember, 
  isOpenForCommunity = false,
  totalPlayersNeeded = 4,
  confirmedPlayers = 1
}: CheckoutScreenProps) {
  const [showSuccessPopup, setShowSuccessPopup] = useState(false);

  const bookingDetails = {
    facility: 'PlayZone Sports Arena',
    sport: 'Badminton',
    date: 'Dec 15, 2024',
    time: '6:00 PM - 7:00 PM',
    price: 800,
    bookingId: `BK-${Date.now().toString().slice(-6)}`,
  };

  const availableSlots = totalPlayersNeeded - confirmedPlayers;

  return (
    <div className="h-full flex flex-col bg-[#F5F6F8]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('booking')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">Checkout</h2>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        
        <div className="px-[18px] pt-5 pb-[20px]">
          {/* Booking Details */}
          <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-4">Booking Details</h3>
            
            <div className="space-y-3 text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#718096]">Branch</span>
                <span className="text-[#39434F] font-medium">KhelKud - {bookingDetails.facility}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Sport</span>
                <span className="text-[#39434F] font-medium">{bookingDetails.sport}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Date</span>
                <span className="text-[#39434F] font-medium">{bookingDetails.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Time Slot</span>
                <span className="text-[#39434F] font-medium">{bookingDetails.time}</span>
              </div>
            </div>
          </div>

          {/* Member Status */}
          <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
            <div className="flex items-center justify-between mb-3">
              <span className="text-[#39434F] font-medium">Member Status</span>
              <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${
                isMember 
                  ? 'bg-[#E8F5F1] text-[#0A6659]' 
                  : 'bg-[#FFF7ED] text-[#FF8A00]'
              }`}>
                {isMember ? '✓ Active Member' : 'Non-member'}
              </span>
            </div>

            {/* Community Play Status */}
            <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
              <span className="text-[#39434F] font-medium">Booking Type</span>
              <div className="flex items-center gap-2">
                {isOpenForCommunity ? (
                  <>
                    <Users className="w-4 h-4 text-[#1E90FF]" />
                    <span className="px-3 py-1 rounded-full text-[12px] font-medium bg-[#EFF6FF] text-[#1E90FF]">
                      🌐 Community Play
                    </span>
                  </>
                ) : (
                  <span className="px-3 py-1 rounded-full text-[12px] font-medium bg-[#F5F6F8] text-[#718096]">
                    🔒 Private
                  </span>
                )}
              </div>
            </div>

            {isOpenForCommunity && (
              <div className="mt-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-[10px] p-3">
                <p className="text-[#1E90FF] text-[12px] leading-relaxed">
                  ℹ️ This booking will be visible in the Community section. Other users can join by paying their share (₹{Math.round(bookingDetails.price / totalPlayersNeeded)} per person).
                </p>
              </div>
            )}
          </div>

          {/* Player Slots (Only for Community Play) */}
          {isOpenForCommunity && (
            <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
              <div className="flex items-center gap-2 mb-4">
                <Users className="w-5 h-5 text-[#0A6659]" />
                <h3 className="text-[#39434F]">Player Slots</h3>
              </div>

              {/* Slots Progress */}
              <div className="bg-[#F5F6F8] rounded-[10px] p-4 mb-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#718096] text-[13px]">Available Slots</span>
                  <span className="text-[#0A6659] font-semibold text-[15px]">
                    {availableSlots}/{totalPlayersNeeded}
                  </span>
                </div>
                <div className="w-full h-2 bg-white rounded-full overflow-hidden mb-2">
                  <div 
                    className="h-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] transition-all"
                    style={{ width: `${(confirmedPlayers / totalPlayersNeeded) * 100}%` }}
                  />
                </div>
                <p className="text-[#718096] text-[11px]">
                  {confirmedPlayers} confirmed • {availableSlots} spot{availableSlots !== 1 ? 's' : ''} available
                </p>
              </div>

              {/* Cost Split */}
              <div className="bg-[#E8F5F1] border border-[#0A6659] rounded-[10px] p-3">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#0A6659] text-[13px] font-medium">Your share:</span>
                  <span className="text-[#0A6659] font-semibold text-[16px]">
                    ₹{Math.round(bookingDetails.price / totalPlayersNeeded)}
                  </span>
                </div>
                <p className="text-[#0A6659] text-[11px]">
                  When all {totalPlayersNeeded} players join, each pays ₹{Math.round(bookingDetails.price / totalPlayersNeeded)}
                </p>
              </div>

              {availableSlots > 0 && (
                <div className="mt-3 bg-[#FFF7ED] border border-[#FFD8A8] rounded-[10px] p-3">
                  <p className="text-[#FF8A00] text-[12px] leading-relaxed">
                    💡 This session will remain open for others to join until all {totalPlayersNeeded} slots are filled
                  </p>
                </div>
              )}
            </div>
          )}

          {/* Price Breakdown */}
          <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-4">Price Breakdown</h3>
            
            <div className="space-y-3 text-[14px]">
              <div className="flex justify-between">
                <span className="text-[#718096]">Court Booking (1 hour)</span>
                <span className="text-[#39434F]">
                  {isMember ? (
                    <span className="text-[#0A6659]">FREE</span>
                  ) : (
                    `₹${bookingDetails.price}`
                  )}
                </span>
              </div>
              {!isMember && (
                <>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Service Fee</span>
                    <span className="text-[#39434F]">₹50</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">GST (18%)</span>
                    <span className="text-[#39434F]">₹153</span>
                  </div>
                </>
              )}
              <div className="flex justify-between pt-3 border-t border-[#ECEFF2]">
                <span className="text-[#39434F] font-semibold">Total Amount</span>
                <span className={`font-semibold ${isMember ? 'text-[#0A6659]' : 'text-[#39434F]'}`}>
                  {isMember ? 'FREE' : `₹${bookingDetails.price + 50 + 153}`}
                </span>
              </div>
            </div>

            {isMember && (
              <div className="mt-4 p-3 bg-[#E8F5F1] rounded-[10px] text-[#0A6659] text-[13px]">
                💰 You saved ₹{bookingDetails.price + 50 + 153} with membership!
              </div>
            )}
          </div>

          {/* Cancellation Policy */}
          <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-3">Cancellation Policy</h3>
            <div className="space-y-2 text-[14px] text-[#718096]">
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full mt-2" />
                <span>Free cancellation up to 24 hours before booking</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full mt-2" />
                <span>50% refund for cancellations 12-24 hours before</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full mt-2" />
                <span>No refund for cancellations within 12 hours</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA - Fixed at bottom */}
      <div className="flex-shrink-0 px-[18px] py-3 pb-[80px] bg-white border-t border-[#ECEFF2]">
        <button
          onClick={() => setShowSuccessPopup(true)}
          className="w-full h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium"
        >
          {isMember ? 'Confirm Booking' : `Pay ₹${bookingDetails.price + 50 + 153}`}
        </button>
      </div>

      {/* Success Popup */}
      <BookingSuccessPopup
        isOpen={showSuccessPopup}
        onClose={() => setShowSuccessPopup(false)}
        bookingData={{
          sport: bookingDetails.sport,
          facility: bookingDetails.facility,
          date: bookingDetails.date,
          time: bookingDetails.time,
          bookingId: bookingDetails.bookingId,
        }}
        onViewBooking={() => {
          setShowSuccessPopup(false);
          navigate('bookings');
        }}
        onGoHome={() => {
          setShowSuccessPopup(false);
          navigate('home');
        }}
      />
    </div>
  );
}