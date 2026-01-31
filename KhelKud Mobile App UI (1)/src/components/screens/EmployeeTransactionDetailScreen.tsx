import { ArrowLeft, DollarSign, Calendar, Clock, User, CreditCard, AlertCircle, FileText } from 'lucide-react';

interface EmployeeTransactionDetailScreenProps {
  navigate: (screen: string) => void;
  transaction: any;
}

export default function EmployeeTransactionDetailScreen({ navigate, transaction }: EmployeeTransactionDetailScreenProps) {
  if (!transaction) {
    return (
      <div className="h-full flex items-center justify-center bg-[#F5F6F8]">
        <p className="text-[#718096]">No transaction data</p>
      </div>
    );
  }

  const getTypeIcon = (type: string) => {
    const icons: any = {
      booking: '📅',
      membership: '👑',
      event: '🏆',
    };
    return icons[type] || '💰';
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('employee-transactions')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">Transaction Details</h2>
            <p className="text-[#718096] text-[12px]">#{transaction.id}</p>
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
                You can view transaction details but cannot modify transactions, initiate refunds, or change payment status.
              </p>
            </div>
          </div>
        </div>

        {/* Transaction Card */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="text-[40px]">{getTypeIcon(transaction.type)}</div>
              <div>
                <h3 className="text-[#39434F] font-semibold text-[16px]">{transaction.description}</h3>
                <p className="text-[#718096] text-[13px]">{transaction.type.charAt(0).toUpperCase() + transaction.type.slice(1)}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[#39434F] font-semibold text-[20px]">{transaction.amount}</p>
              <div className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium border bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]">
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-[#ECEFF2]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#E8F5F1] rounded-[8px] flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#0A6659]" />
              </div>
              <div>
                <p className="text-[#718096] text-[10px]">Date</p>
                <p className="text-[#39434F] text-[13px] font-medium">{transaction.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
                <Clock className="w-4 h-4 text-[#1E90FF]" />
              </div>
              <div>
                <p className="text-[#718096] text-[10px]">Time</p>
                <p className="text-[#39434F] text-[13px] font-medium">{transaction.time}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Member Information */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Member Information</h3>
          
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold">
              {transaction.member.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div>
              <p className="text-[#39434F] font-medium text-[14px]">{transaction.member}</p>
              <p className="text-[#718096] text-[12px]">Member ID: M001</p>
            </div>
          </div>

          <div className="space-y-2 text-[13px]">
            <div className="flex items-center gap-3 text-[#718096]">
              <User className="w-4 h-4" />
              <span>Premium Member</span>
            </div>
          </div>
        </div>

        {/* Payment Details */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Payment Details</h3>
          
          <div className="space-y-3">
            <div className="flex justify-between items-center py-2">
              <span className="text-[#718096] text-[13px]">Transaction ID</span>
              <span className="text-[#39434F] text-[13px] font-medium">#{transaction.id}</span>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Payment Method</span>
              <div className="flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[#718096]" />
                <span className="text-[#39434F] text-[13px] font-medium">{transaction.method}</span>
              </div>
            </div>
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Payment Status</span>
              <div className="px-2 py-1 bg-[#ECFDF5] text-[#10B981] rounded-[6px] text-[10px] font-medium border border-[#BBF7D0]">
                {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
              </div>
            </div>
            {transaction.bookingId && (
              <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
                <span className="text-[#718096] text-[13px]">Related Booking</span>
                <span className="text-[#0A6659] text-[13px] font-medium">#{transaction.bookingId}</span>
              </div>
            )}
            <div className="flex justify-between items-center py-2 border-t border-[#ECEFF2]">
              <span className="text-[#718096] text-[13px]">Processing Fee</span>
              <span className="text-[#39434F] text-[13px] font-medium">₹0</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t-2 border-[#ECEFF2]">
              <span className="text-[#39434F] text-[14px] font-semibold">Total Amount</span>
              <span className="text-[#39434F] text-[16px] font-semibold">{transaction.amount}</span>
            </div>
          </div>
        </div>

        {/* Transaction Timeline */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Transaction Timeline</h3>
          
          <div className="space-y-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#ECFDF5] rounded-full flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 bg-[#10B981] rounded-full" />
              </div>
              <div>
                <p className="text-[#39434F] font-medium text-[13px] mb-1">Payment Completed</p>
                <p className="text-[#718096] text-[11px]">{transaction.date} • {transaction.time}</p>
              </div>
            </div>
            <div className="flex gap-3">
              <div className="w-8 h-8 bg-[#EFF6FF] rounded-full flex items-center justify-center flex-shrink-0">
                <div className="w-2 h-2 bg-[#1E90FF] rounded-full" />
              </div>
              <div>
                <p className="text-[#39434F] font-medium text-[13px] mb-1">Payment Initiated</p>
                <p className="text-[#718096] text-[11px]">{transaction.date} • {transaction.time}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Disabled Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            disabled
            className="py-3 bg-[#F5F6F8] text-[#9CA3AF] rounded-[10px] font-semibold cursor-not-allowed border border-[#ECEFF2]"
          >
            Initiate Refund
          </button>
          <button
            disabled
            className="py-3 bg-[#F5F6F8] text-[#9CA3AF] rounded-[10px] font-semibold cursor-not-allowed border border-[#ECEFF2]"
          >
            Update Status
          </button>
        </div>
      </div>
    </div>
  );
}
