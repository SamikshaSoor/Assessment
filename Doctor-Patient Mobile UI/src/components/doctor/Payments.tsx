import { ArrowLeft, Clock, IndianRupee, CreditCard } from 'lucide-react';
import { useState } from 'react';

interface PaymentsProps {
  onNavigate: (screen: string) => void;
}

export function Payments({ onNavigate }: PaymentsProps) {
  const [activeFilter, setActiveFilter] = useState(0);
  const filterOptions = ['All', 'Today', 'This Week', 'This Month'];

  const allPayments = [
    {
      id: 1,
      patientName: 'Priya Sharma',
      amount: 800,
      date: 'Dec 8, 2025',
      time: '09:45 AM',
      mode: 'UPI',
      status: 'completed',
      type: 'Consultation',
      category: 'today'
    },
    {
      id: 2,
      patientName: 'Rajesh Kumar',
      amount: 1200,
      date: 'Dec 8, 2025',
      time: '08:30 AM',
      mode: 'Cash',
      status: 'completed',
      type: 'Follow-up',
      category: 'today'
    },
    {
      id: 3,
      patientName: 'Amit Patel',
      amount: 800,
      date: 'Dec 7, 2025',
      time: '06:15 PM',
      mode: 'Card',
      status: 'completed',
      type: 'Consultation',
      category: 'week'
    },
    {
      id: 4,
      patientName: 'Sneha Reddy',
      amount: 500,
      date: 'Dec 7, 2025',
      time: '04:00 PM',
      mode: 'UPI',
      status: 'pending',
      type: 'Consultation',
      category: 'week'
    },
    {
      id: 5,
      patientName: 'Vikram Singh',
      amount: 1500,
      date: 'Dec 6, 2025',
      time: '05:30 PM',
      mode: 'UPI',
      status: 'completed',
      type: 'Diabetes Checkup',
      category: 'week'
    },
    {
      id: 6,
      patientName: 'Neha Gupta',
      amount: 900,
      date: 'Dec 6, 2025',
      time: '03:15 PM',
      mode: 'Cash',
      status: 'completed',
      type: 'Consultation',
      category: 'week'
    },
    {
      id: 7,
      patientName: 'Arjun Malhotra',
      amount: 1100,
      date: 'Dec 5, 2025',
      time: '02:00 PM',
      mode: 'Card',
      status: 'completed',
      type: 'Follow-up',
      category: 'week'
    },
    {
      id: 8,
      patientName: 'Kavya Iyer',
      amount: 700,
      date: 'Dec 5, 2025',
      time: '11:30 AM',
      mode: 'UPI',
      status: 'completed',
      type: 'Consultation',
      category: 'week'
    },
    {
      id: 9,
      patientName: 'Sonal Kapoor',
      amount: 1300,
      date: 'Nov 30, 2025',
      time: '03:00 PM',
      mode: 'UPI',
      status: 'completed',
      type: 'Regular Checkup',
      category: 'month'
    },
    {
      id: 10,
      patientName: 'Rohit Sharma',
      amount: 950,
      date: 'Nov 28, 2025',
      time: '10:00 AM',
      mode: 'Cash',
      status: 'completed',
      type: 'Consultation',
      category: 'month'
    },
  ];

  const getFilteredPayments = () => {
    if (activeFilter === 0) return allPayments; // All
    if (activeFilter === 1) return allPayments.filter(p => p.category === 'today'); // Today
    if (activeFilter === 2) return allPayments.filter(p => p.category === 'today' || p.category === 'week'); // This Week
    return allPayments; // This Month
  };

  const payments = getFilteredPayments();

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
            <h2 className="text-[#2D3748]">Payments</h2>
            <p className="text-[#718096] text-sm">Track your earnings</p>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-5 py-6">
        <div className="grid grid-cols-2 gap-4 mb-4">
          <button
            onClick={() => onNavigate('paymentBreakdown')}
            className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-5 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 border border-white/30">
              <IndianRupee size={20} className="text-white" />
            </div>
            <p className="text-white/80 text-sm mb-1 text-left">Today&apos;s Earnings</p>
            <p className="text-white mb-2 text-left">₹2,000</p>
            <p className="text-white/70 text-xs text-left">Tap to view breakdown</p>
          </button>

          <div className="bg-gradient-to-br from-orange-400 to-orange-600 rounded-[24px] p-5 shadow-lg">
            <div className="w-11 h-11 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mb-4 border border-white/30">
              <Clock size={20} className="text-white" />
            </div>
            <p className="text-white/80 text-sm mb-1">Pending</p>
            <p className="text-white mb-2">₹500</p>
            <div className="flex items-center space-x-1 text-white/90 text-xs">
              <span>1 payment pending</span>
            </div>
          </div>
        </div>

        
      </div>

      {/* Payment History */}
      <div className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#2D3748]">Transactions</h3>
        </div>

        {/* Filter Options */}
        <div className="flex space-x-2 mb-4 overflow-x-auto pb-2">
          {filterOptions.map((filter, index) => (
            <button
              key={index}
              onClick={() => setActiveFilter(index)}
              className={`px-5 py-2.5 rounded-2xl text-sm whitespace-nowrap transition-all ${
                index === activeFilter
                  ? 'bg-[#0A6659] text-white shadow-sm'
                  : 'bg-white text-[#718096] shadow-sm'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {payments.map((payment) => (
            <div
              key={payment.id}
              className="bg-white rounded-[24px] p-5 shadow-sm"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex-1">
                  <p className="text-[#2D3748] mb-1">{payment.patientName}</p>
                  <p className="text-[#718096] text-sm">{payment.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#2D3748] mb-1">₹{payment.amount}</p>
                  <span
                    className={`inline-block px-3 py-1 rounded-lg text-xs ${
                      payment.status === 'completed'
                        ? 'bg-green-50 text-green-600'
                        : 'bg-orange-50 text-orange-600'
                    }`}
                  >
                    {payment.status === 'completed' ? 'Paid' : 'Pending'}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-[#718096]">
                  <span>{payment.date}</span>
                  <span>•</span>
                  <span>{payment.time}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <CreditCard size={14} className="text-[#A0AEC0]" />
                  <span className="text-[#718096] text-sm">{payment.mode}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}