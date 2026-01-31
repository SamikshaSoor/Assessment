import { ArrowLeft, Download, RefreshCw, CreditCard, Calendar, User, Receipt, CheckCircle, XCircle, Clock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminTransactionDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  transaction?: any;
}

export default function AdminTransactionDetailScreen({ navigate, transaction }: AdminTransactionDetailScreenProps) {
  const [showRefundDialog, setShowRefundDialog] = useState(false);

  const transactionData = transaction || {
    id: 'TXN89451',
    bookingId: 'BK4528',
    userId: 'U001',
    userName: 'Gaurav Kumar',
    userType: 'Premium Member',
    adminName: 'Rajesh Kumar',
    adminId: 'E001',
    amount: 590,
    basePrice: 500,
    tax: 90,
    discount: 0,
    offerApplied: null,
    paymentMethod: 'UPI',
    paymentStatus: 'completed',
    transactionDate: '2024-12-04',
    transactionTime: '02:45 PM',
    sport: 'Badminton',
    facility: 'Dharampeth Sports Complex',
    refundable: true,
  };

  // Ensure values exist
  if (!transactionData.id) transactionData.id = 'N/A';
  if (!transactionData.amount) transactionData.amount = 0;
  if (!transactionData.basePrice) transactionData.basePrice = 0;
  if (!transactionData.tax) transactionData.tax = 0;
  if (!transactionData.discount) transactionData.discount = 0;
  if (!transactionData.paymentMethod) transactionData.paymentMethod = 'N/A';
  if (!transactionData.paymentStatus) transactionData.paymentStatus = 'pending';
  if (!transactionData.userType) transactionData.userType = 'Regular User';

  // Convert to numbers to ensure .toFixed() works
  transactionData.amount = Number(transactionData.amount) || 0;
  transactionData.basePrice = Number(transactionData.basePrice) || 0;
  transactionData.tax = Number(transactionData.tax) || 0;
  transactionData.discount = Number(transactionData.discount) || 0;

  const handleRefund = () => {
    toast.success('Refund processed successfully!');
    setShowRefundDialog(false);
    navigate('admin-transactions');
  };

  const handleDownloadInvoice = () => {
    toast.success('Invoice downloaded successfully!');
  };

  const getStatusConfig = (status: string) => {
    const configs: any = {
      completed: {
        bg: 'bg-[#E8F5F1]',
        text: 'text-[#0A8F58]',
        border: 'border-[#BBF7D0]',
        icon: CheckCircle,
        label: 'Completed',
      },
      pending: {
        bg: 'bg-[#FFF7ED]',
        text: 'text-[#FF8A00]',
        border: 'border-[#FED7AA]',
        icon: Clock,
        label: 'Pending',
      },
      failed: {
        bg: 'bg-[#FEF2F2]',
        text: 'text-[#EF4444]',
        border: 'border-[#FECACA]',
        icon: XCircle,
        label: 'Failed',
      },
      refunded: {
        bg: 'bg-[#EFF6FF]',
        text: 'text-[#1E90FF]',
        border: 'border-[#BFDBFE]',
        icon: RefreshCw,
        label: 'Refunded',
      },
    };
    return configs[status] || configs.pending;
  };

  const statusConfig = getStatusConfig(transactionData.paymentStatus);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-transactions')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Transaction Details</h2>
          </div>
          <div className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
            <StatusIcon className="w-3.5 h-3.5" />
            {statusConfig.label}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleDownloadInvoice}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Download className="w-4 h-4" />
            Download Invoice
          </button>
          {transactionData.refundable && transactionData.paymentStatus === 'completed' && (
            <button
              onClick={() => setShowRefundDialog(true)}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#DC2626] transition-colors"
            >
              <RefreshCw className="w-4 h-4" />
              Refund
            </button>
          )}
        </div>
      </div>

      <div className="px-[18px] py-6">
        {/* Transaction Overview */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-[12px] flex items-center justify-center">
              <Receipt className="w-7 h-7 text-white" />
            </div>
            <div>
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">₹{transactionData.amount.toFixed(2)}</h3>
              <p className="text-[#718096] text-[12px]">Transaction #{transactionData.id}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Date & Time</span>
              <span className="text-[#39434F] text-[14px] font-medium">{transactionData.transactionDate} • {transactionData.transactionTime}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Payment Method</span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#718096]" />
                <span className="text-[#39434F] text-[14px] font-medium">{transactionData.paymentMethod}</span>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Booking ID</span>
              <button
                onClick={() => navigate('admin-booking-detail', { bookingId: transactionData.bookingId })}
                className="text-[#0A8F58] text-[14px] font-medium hover:underline"
              >
                #{transactionData.bookingId}
              </button>
            </div>
          </div>
        </div>

        {/* User & Admin Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">User & Admin Details</h3>
          
          <div className="space-y-4">
            {/* User Info */}
            <div className="p-3 bg-[#F5F6F8] rounded-[10px]">
              <div className="flex items-center justify-between mb-2">
                <p className="text-[#718096] text-[11px]">Customer</p>
                <div className={`px-2 py-0.5 rounded-[4px] text-[10px] font-medium ${
                  transactionData.userType.includes('Premium')
                    ? 'bg-[#E8F5F1] text-[#0A8F58]'
                    : 'bg-[#F5F6F8] text-[#718096]'
                }`}>
                  {transactionData.userType}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-4 h-4 text-[#718096]" />
                <button
                  onClick={() => navigate('admin-user-detail', { userId: transactionData.userId })}
                  className="text-[#39434F] text-[14px] font-medium hover:text-[#0A8F58]"
                >
                  {transactionData.userName}
                </button>
              </div>
              <p className="text-[#718096] text-[12px] ml-6">User ID: {transactionData.userId}</p>
            </div>

            {/* Admin Info */}
            {transactionData.adminName && (
              <div className="p-3 bg-[#EFF6FF] rounded-[10px]">
                <p className="text-[#718096] text-[11px] mb-2">Processed By</p>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-[#1E90FF]" />
                  <button
                    onClick={() => navigate('admin-employee-detail', { employeeId: transactionData.adminId })}
                    className="text-[#39434F] text-[14px] font-medium hover:text-[#1E90FF]"
                  >
                    {transactionData.adminName}
                  </button>
                </div>
                <p className="text-[#718096] text-[12px] ml-6">Admin ID: {transactionData.adminId}</p>
              </div>
            )}
          </div>
        </div>

        {/* Payment Breakdown */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Payment Breakdown</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[14px]">Base Price</span>
              <span className="text-[#39434F] text-[15px] font-medium">₹{transactionData.basePrice.toFixed(2)}</span>
            </div>
            
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[14px]">Tax (18%)</span>
              <span className="text-[#39434F] text-[15px] font-medium">₹{transactionData.tax.toFixed(2)}</span>
            </div>

            {transactionData.offerApplied && (
              <div className="flex items-center justify-between py-2 bg-[#FFF7ED] -mx-3 px-3 rounded-[8px]">
                <div>
                  <span className="text-[#FF8A00] text-[14px] font-medium">Offer Applied</span>
                  <p className="text-[#718096] text-[11px]">{transactionData.offerApplied}</p>
                </div>
                <span className="text-[#FF8A00] text-[15px] font-medium">-₹{transactionData.discount.toFixed(2)}</span>
              </div>
            )}

            {transactionData.discount > 0 && !transactionData.offerApplied && (
              <div className="flex items-center justify-between py-2">
                <span className="text-[#10B981] text-[14px]">Discount</span>
                <span className="text-[#10B981] text-[15px] font-medium">-₹{transactionData.discount.toFixed(2)}</span>
              </div>
            )}

            <div className="h-[1px] bg-[#ECEFF2] my-2" />
            
            <div className="flex items-center justify-between py-2">
              <span className="text-[#39434F] font-semibold text-[16px]">Total Amount</span>
              <span className="text-[#0A8F58] font-semibold text-[20px]">₹{transactionData.amount.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Booking Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Linked Booking Details</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Sport</span>
              <span className="text-[#39434F] text-[14px] font-medium">{transactionData.sport || 'N/A'}</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Facility</span>
              <span className="text-[#39434F] text-[14px] font-medium">{transactionData.facility || 'N/A'}</span>
            </div>
          </div>

          <button
            onClick={() => navigate('admin-booking-detail', { bookingId: transactionData.bookingId })}
            className="w-full mt-4 px-4 py-2.5 bg-[#E8F5F1] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#D1F0E4] transition-colors"
          >
            View Full Booking Details
          </button>
        </div>

        {/* Timeline */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Transaction Timeline</h3>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#E8F5F1] rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-[#0A8F58]" />
              </div>
              <div>
                <p className="text-[#39434F] text-[13px] font-medium">Payment Initiated</p>
                <p className="text-[#718096] text-[11px]">{transactionData.transactionDate} • {transactionData.transactionTime}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#E8F5F1] rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-[#0A8F58]" />
              </div>
              <div>
                <p className="text-[#39434F] text-[13px] font-medium">Payment Verified</p>
                <p className="text-[#718096] text-[11px]">{transactionData.transactionDate} • {transactionData.transactionTime}</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#E8F5F1] rounded-full flex items-center justify-center flex-shrink-0">
                <CheckCircle className="w-4 h-4 text-[#0A8F58]" />
              </div>
              <div>
                <p className="text-[#39434F] text-[13px] font-medium">Booking Confirmed</p>
                <p className="text-[#718096] text-[11px]">{transactionData.transactionDate} • {transactionData.transactionTime}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Refund Confirmation Dialog */}
      {showRefundDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Process Refund?</h3>
            <p className="text-[#718096] text-[14px] mb-4">
              Are you sure you want to refund ₹{transactionData.amount.toFixed(2)} to {transactionData.userName}?
            </p>
            <div className="bg-[#FFF7ED] rounded-[8px] p-3 mb-6">
              <p className="text-[#C2410C] text-[11px] leading-relaxed">
                <strong>Note:</strong> This action cannot be undone. The refund will be processed to the original payment method within 5-7 business days.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowRefundDialog(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleRefund}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Process Refund
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}