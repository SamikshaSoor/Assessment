import { ArrowLeft, Download, CreditCard, CheckCircle } from 'lucide-react';

interface PatientPaymentsProps {
  onNavigate: (screen: string) => void;
}

export function PatientPayments({ onNavigate }: PatientPaymentsProps) {
  const payments = [
    {
      id: 1,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 800,
      date: 'Dec 8, 2025',
      time: '10:30 AM',
      mode: 'UPI',
      status: 'completed',
      type: 'Consultation',
      invoiceId: 'INV-2025-001'
    },
    {
      id: 2,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 600,
      date: 'Dec 5, 2025',
      time: '03:15 PM',
      mode: 'Card',
      status: 'completed',
      type: 'Video Consultation',
      invoiceId: 'INV-2025-002'
    },
    {
      id: 3,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 1200,
      date: 'Nov 28, 2025',
      time: '11:00 AM',
      mode: 'Cash',
      status: 'completed',
      type: 'Follow-up',
      invoiceId: 'INV-2025-003'
    },
    {
      id: 4,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 700,
      date: 'Nov 25, 2025',
      time: '02:30 PM',
      mode: 'UPI',
      status: 'completed',
      type: 'Consultation',
      invoiceId: 'INV-2025-004'
    },
    {
      id: 5,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 1500,
      date: 'Nov 20, 2025',
      time: '09:00 AM',
      mode: 'Card',
      status: 'completed',
      type: 'Checkup',
      invoiceId: 'INV-2025-005'
    },
    {
      id: 6,
      doctorName: 'Dr. Rajesh Mehta',
      amount: 900,
      date: 'Nov 15, 2025',
      time: '04:45 PM',
      mode: 'UPI',
      status: 'completed',
      type: 'Consultation',
      invoiceId: 'INV-2025-006'
    },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Payment History</h2>
            <p className="text-[#718096] text-sm">All transactions</p>
          </div>
        </div>
      </div>

      {/* Total Spent Card */}
      <div className="px-5 py-6">
        <div className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <p className="text-white/80">Total Spent This Month</p>
            <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
              <CheckCircle size={20} className="text-white" />
            </div>
          </div>
          <p className="text-white mb-1">₹2,600</p>
          <p className="text-white/70 text-sm">3 consultations completed</p>
        </div>
      </div>

      {/* Payment List */}
      <div className="px-5 pb-6">
        <h3 className="text-[#2D3748] mb-4">Recent Payments</h3>
        <div className="space-y-3">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="bg-white rounded-[24px] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <p className="text-[#2D3748] mb-1">{payment.doctorName}</p>
                  <p className="text-[#718096] text-sm">{payment.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#2D3748] mb-1">₹{payment.amount}</p>
                  <span className="inline-block px-3 py-1 bg-green-50 text-green-600 text-xs rounded-lg">
                    Paid
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-[#718096]">
                  <span>{payment.date}</span>
                  <span>•</span>
                  <span>{payment.time}</span>
                  <span>•</span>
                  <div className="flex items-center space-x-1">
                    <CreditCard size={14} className="text-[#A0AEC0]" />
                    <span>{payment.mode}</span>
                  </div>
                </div>
                <button className="text-[#0A6659] text-sm flex items-center space-x-1">
                  <Download size={16} />
                  <span>Invoice</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}