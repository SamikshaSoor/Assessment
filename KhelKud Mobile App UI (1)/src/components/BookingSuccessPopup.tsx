import { CheckCircle2 } from 'lucide-react';
import { useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';

interface BookingSuccessPopupProps {
  isOpen: boolean;
  onClose: () => void;
  bookingData: {
    sport: string;
    facility: string;
    date: string;
    time: string;
    bookingId: string;
  };
  onViewBooking: () => void;
  onGoHome: () => void;
}

export default function BookingSuccessPopup({
  isOpen,
  onClose,
  bookingData,
  onViewBooking,
  onGoHome,
}: BookingSuccessPopupProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose} />

      {/* Popup */}
      <div className="relative w-full max-w-[340px] bg-white rounded-[20px] p-6 shadow-2xl">
        {/* Success Icon */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 bg-[#E8F5F1] rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-[#0A6659]" />
          </div>
        </div>

        {/* Title */}
        <h2 className="text-[#39434F] text-center mb-2">Booking Successful!</h2>
        <p className="text-[#718096] text-[14px] text-center mb-5">
          Your slot has been confirmed
        </p>

        {/* Booking Summary */}
        <div className="bg-[#F5F6F8] rounded-[12px] p-4 mb-5">
          <div className="space-y-2 text-[14px]">
            <div className="flex justify-between">
              <span className="text-[#718096]">Sport</span>
              <span className="text-[#39434F] font-medium">{bookingData.sport}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Venue</span>
              <span className="text-[#39434F] font-medium">{bookingData.facility.substring(0, 18)}...</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Date</span>
              <span className="text-[#39434F] font-medium">{bookingData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Time</span>
              <span className="text-[#39434F] font-medium">{bookingData.time}</span>
            </div>
          </div>
        </div>

        {/* QR Code */}
        <div className="flex justify-center mb-5">
          <div className="p-4 bg-white border-2 border-[#ECEFF2] rounded-[12px]">
            <QRCodeSVG
              value={`KHELKUD-BOOKING-${bookingData.bookingId}`}
              size={140}
              level="H"
              includeMargin={false}
            />
          </div>
        </div>

        <p className="text-[#718096] text-[12px] text-center mb-5">
          Show this QR code at the venue for check-in
        </p>

        {/* Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onViewBooking}
            className="w-full h-[44px] bg-[#0A6659] text-white rounded-[10px] font-medium"
          >
            View Booking
          </button>
          <button
            onClick={onGoHome}
            className="w-full h-[44px] bg-white border-2 border-[#ECEFF2] text-[#718096] rounded-[10px] font-medium"
          >
            Go Home
          </button>
        </div>
      </div>
    </div>
  );
}
