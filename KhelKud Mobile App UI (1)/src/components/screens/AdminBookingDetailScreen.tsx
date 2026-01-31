import { ArrowLeft, Calendar, Clock, MapPin, User, Phone, Mail, CreditCard, Edit2, XCircle, RefreshCw, CheckCircle, DollarSign, Activity } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminBookingDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  booking?: any;
}

export default function AdminBookingDetailScreen({ navigate, booking }: AdminBookingDetailScreenProps) {
  const [showCancelDialog, setShowCancelDialog] = useState(false);

  const bookingData = booking || {
    id: 'BK4528',
    bookingDate: '2024-12-08',
    bookingTime: '4:00 PM - 5:00 PM',
    duration: '1 hour',
    status: 'Confirmed',
    bookingType: 'Member',
    createdDate: '2024-12-04 02:45 PM',
    
    // User Information
    userId: 'U001',
    userName: 'Gaurav Kumar',
    userMobile: '+91 98765 43210',
    userEmail: 'gaurav.kumar@example.com',
    userType: 'Premium Member',
    
    // Sport & Facility
    sport: 'Badminton',
    sportIcon: '🏸',
    facilityId: 'F001',
    facilityName: 'Dharampeth Sports Complex',
    facilityAddress: 'Main Road, Dharampeth, Nagpur - 440010',
    facilityContact: '+91 98765 00001',
    courtNumber: 'Court 2',
    
    // Payment Information
    basePrice: 500,
    tax: 90,
    discount: 0,
    offerCode: null,
    finalAmount: 590,
    transactionId: 'TXN89451',
    transactionStatus: 'completed',
    paymentMethod: 'UPI',
    
    // Admin Info
    processedBy: 'Rajesh Kumar',
    processedById: 'E001',
  };

  const handleCancel = () => {
    toast.success('Booking cancelled successfully!');
    setShowCancelDialog(false);
    navigate('admin-bookings');
  };

  const getStatusConfig = (status: string) => {
    const configs: any = {
      Confirmed: {
        bg: 'bg-[#E8F5F1]',
        text: 'text-[#0A8F58]',
        border: 'border-[#BBF7D0]',
        icon: CheckCircle,
      },
      Pending: {
        bg: 'bg-[#FFF7ED]',
        text: 'text-[#FF8A00]',
        border: 'border-[#FED7AA]',
        icon: Clock,
      },
      Cancelled: {
        bg: 'bg-[#FEF2F2]',
        text: 'text-[#EF4444]',
        border: 'border-[#FECACA]',
        icon: XCircle,
      },
      Completed: {
        bg: 'bg-[#EFF6FF]',
        text: 'text-[#1E90FF]',
        border: 'border-[#BFDBFE]',
        icon: Activity,
      },
    };
    return configs[status] || configs.Pending;
  };

  const statusConfig = getStatusConfig(bookingData.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-bookings')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Booking Details</h2>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {bookingData.status}
          </div>
        </div>

        {/* Action Buttons */}
        {bookingData.status === 'Confirmed' && (
          <div className="flex gap-2">
            <button
              onClick={() => navigate('admin-edit-booking', { booking: bookingData })}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
            >
              <Edit2 className="w-4 h-4" />
              Edit Booking
            </button>
            <button
              onClick={() => setShowCancelDialog(true)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#DC2626] transition-colors"
            >
              <XCircle className="w-4 h-4" />
              Cancel Booking
            </button>
          </div>
        )}
      </div>

      <div className="px-[18px] py-6">
        {/* Booking Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-[12px] flex items-center justify-center text-[28px]">
              {bookingData.sportIcon}
            </div>
            <div>
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">{bookingData.sport}</h3>
              <p className="text-[#718096] text-[12px]">Booking #{bookingData.id}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Booking Type</span>
              <span className={`px-2.5 py-1 rounded-[6px] text-[11px] font-medium ${
                bookingData.bookingType === 'Member'
                  ? 'bg-[#E8F5F1] text-[#0A8F58]'
                  : 'bg-[#EFF6FF] text-[#1E90FF]'
              }`}>
                {bookingData.bookingType}
              </span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Created On</span>
              <span className="text-[#39434F] text-[14px] font-medium">{bookingData.createdDate}</span>
            </div>

            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Processed By</span>
              <button
                onClick={() => navigate('admin-employee-detail', { employeeId: bookingData.processedById })}
                className="text-[#1E90FF] text-[14px] font-medium hover:underline"
              >
                {bookingData.processedBy}
              </button>
            </div>
          </div>
        </div>

        {/* User Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#39434F] font-semibold">User Information</h3>
            <div className={`px-2.5 py-1 rounded-[6px] text-[10px] font-medium ${
              bookingData.userType.includes('Premium')
                ? 'bg-[#FFF7ED] text-[#FF8A00]'
                : 'bg-[#F5F6F8] text-[#718096]'
            }`}>
              {bookingData.userType}
            </div>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 py-2">
              <User className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Full Name</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.userName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Phone className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Mobile Number</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.userMobile}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Mail className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Email Address</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.userEmail}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('admin-user-detail', { userId: bookingData.userId })}
            className="w-full mt-4 px-4 py-2.5 bg-[#E8F5F1] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#D1F0E4] transition-colors"
          >
            View User Details
          </button>
        </div>

        {/* Sport & Facility */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Sport & Facility</h3>
          
          <div className="p-3 bg-[#F5F6F8] rounded-[10px] mb-3">
            <p className="text-[#718096] text-[11px] mb-1">Sport</p>
            <p className="text-[#39434F] text-[16px] font-semibold">{bookingData.sport}</p>
            <p className="text-[#718096] text-[12px] mt-1">{bookingData.courtNumber}</p>
          </div>

          <div className="space-y-3">
            <div className="flex items-start gap-3 py-2">
              <MapPin className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Facility Name</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.facilityName}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <MapPin className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Address</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.facilityAddress}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Phone className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Contact</p>
                <p className="text-[#39434F] text-[14px] font-medium">{bookingData.facilityContact}</p>
              </div>
            </div>
          </div>

          <button
            onClick={() => navigate('admin-facility-detail', { facilityId: bookingData.facilityId })}
            className="w-full mt-4 px-4 py-2.5 bg-[#EFF6FF] text-[#1E90FF] rounded-[8px] text-[13px] font-medium hover:bg-[#DBEAFE] transition-colors"
          >
            View Facility Details
          </button>
        </div>

        {/* Date & Time */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Date & Time</h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-[#E8F5F1] rounded-[10px]">
              <Calendar className="w-5 h-5 text-[#0A8F58] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Booking Date</p>
                <p className="text-[#39434F] text-[16px] font-semibold">{bookingData.bookingDate}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-[#EFF6FF] rounded-[10px]">
              <Clock className="w-5 h-5 text-[#1E90FF] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Time Slot</p>
                <p className="text-[#39434F] text-[16px] font-semibold">{bookingData.bookingTime}</p>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Duration</span>
              <span className="text-[#39434F] text-[14px] font-medium">{bookingData.duration}</span>
            </div>
          </div>
        </div>

        {/* Payment Summary */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Payment Summary</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[14px]">Base Price</span>
              <span className="text-[#39434F] text-[15px] font-medium">₹{(bookingData.basePrice || 0).toFixed(2)}</span>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[14px]">Tax (18%)</span>
              <span className="text-[#39434F] text-[15px] font-medium">₹{(bookingData.tax || 0).toFixed(2)}</span>
            </div>

            {bookingData.offerCode && (
              <div className="flex items-center justify-between py-2 bg-[#FFF7ED] -mx-3 px-3 rounded-[8px]">
                <div>
                  <span className="text-[#FF8A00] text-[14px] font-medium">Offer Applied</span>
                  <p className="text-[#718096] text-[11px]">{bookingData.offerCode}</p>
                </div>
                <span className="text-[#FF8A00] text-[15px] font-medium">-₹{(bookingData.discount || 0).toFixed(2)}</span>
              </div>
            )}

            <div className="h-[1px] bg-[#ECEFF2] my-2" />
            
            <div className="flex items-center justify-between py-2">
              <span className="text-[#39434F] font-semibold text-[16px]">Final Amount</span>
              <span className="text-[#0A8F58] font-semibold text-[20px]">₹{(bookingData.finalAmount || 0).toFixed(2)}</span>
            </div>

            <div className="flex items-center justify-between py-2 pt-3 border-t border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Payment Method</span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#718096]" />
                <span className="text-[#39434F] text-[14px] font-medium">{bookingData.paymentMethod}</span>
              </div>
            </div>

            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Transaction Status</span>
              <span className={`px-2.5 py-1 rounded-[6px] text-[11px] font-medium ${
                bookingData.transactionStatus === 'completed'
                  ? 'bg-[#E8F5F1] text-[#0A8F58]'
                  : 'bg-[#FFF7ED] text-[#FF8A00]'
              }`}>
                {bookingData.transactionStatus === 'completed' ? 'Completed' : 'Pending'}
              </span>
            </div>
          </div>

          <button
            onClick={() => navigate('admin-transaction-detail', { transactionId: bookingData.transactionId })}
            className="w-full mt-4 px-4 py-2.5 bg-[#E8F5F1] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#D1F0E4] transition-colors"
          >
            View Transaction Details
          </button>
        </div>

        {/* Rebook Option */}
        {bookingData.status === 'Completed' && (
          <button
            onClick={() => navigate('admin-add-booking')}
            className="w-full px-4 py-3 bg-gradient-to-r from-[#0A8F58] to-[#086650] text-white rounded-[12px] font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Rebook Same Slot
          </button>
        )}
      </div>

      {/* Cancel Confirmation Dialog */}
      {showCancelDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Cancel Booking?</h3>
            <p className="text-[#718096] text-[14px] mb-4">
              Are you sure you want to cancel booking #{bookingData.id} for {bookingData.userName}?
            </p>
            <div className="bg-[#FFF7ED] rounded-[8px] p-3 mb-6">
              <p className="text-[#C2410C] text-[11px] leading-relaxed">
                <strong>Note:</strong> The refund will be processed to the original payment method. Cancellation charges may apply based on the policy.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelDialog(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Keep Booking
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Cancel Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}