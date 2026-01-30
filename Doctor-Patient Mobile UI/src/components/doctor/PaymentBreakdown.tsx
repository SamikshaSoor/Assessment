import { ArrowLeft, IndianRupee, CreditCard, Smartphone, Wallet } from 'lucide-react';
import { useState } from 'react';

interface PaymentBreakdownProps {
  onNavigate: (screen: string) => void;
}

export function PaymentBreakdown({ onNavigate }: PaymentBreakdownProps) {
  const [activePaymentType, setActivePaymentType] = useState(0);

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
  ];

  // Calculate payment type breakdowns for today
  const todayPayments = allPayments.filter(p => p.category === 'today' && p.status === 'completed');
  const cashPayments = todayPayments.filter(p => p.mode === 'Cash');
  const upiPayments = todayPayments.filter(p => p.mode === 'UPI');
  const cardPayments = todayPayments.filter(p => p.mode === 'Card');

  const cashTotal = cashPayments.reduce((sum, p) => sum + p.amount, 0);
  const upiTotal = upiPayments.reduce((sum, p) => sum + p.amount, 0);
  const cardTotal = cardPayments.reduce((sum, p) => sum + p.amount, 0);

  const paymentTypes = [
    { 
      id: 0, 
      name: 'All', 
      icon: IndianRupee, 
      amount: cashTotal + upiTotal + cardTotal,
      count: todayPayments.length,
      color: 'from-[#0A6659] to-[#00D9FF]'
    },
    { 
      id: 1, 
      name: 'Cash', 
      icon: Wallet, 
      amount: cashTotal,
      count: cashPayments.length,
      color: 'from-emerald-500 to-emerald-600'
    },
    { 
      id: 2, 
      name: 'UPI', 
      icon: Smartphone, 
      amount: upiTotal,
      count: upiPayments.length,
      color: 'from-purple-500 to-purple-600'
    },
    { 
      id: 3, 
      name: 'Card', 
      icon: CreditCard, 
      amount: cardTotal,
      count: cardPayments.length,
      color: 'from-blue-500 to-blue-600'
    },
  ];

  const getPaymentsByType = () => {
    if (activePaymentType === 0) return todayPayments; // All
    if (activePaymentType === 1) return cashPayments; // Cash
    if (activePaymentType === 2) return upiPayments; // UPI
    if (activePaymentType === 3) return cardPayments; // Card
    return todayPayments;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-6">
          <button
            onClick={() => onNavigate('payments')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Payment Breakdown</h2>
            <p className="text-[#718096] text-sm">Today&apos;s earnings analysis</p>
          </div>
        </div>
      </div>

      {/* Total Earnings Banner */}
      <div className="px-5 pt-6 pb-4">
        <div className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-6 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <IndianRupee size={24} className="text-white" />
            </div>
            <div className="text-right">
              <p className="text-white/80 text-sm mb-1">Total Earnings</p>
              <p className="text-white text-3xl font-bold">₹2,000</p>
            </div>
          </div>
          <div className="pt-3 border-t border-white/20 flex items-center justify-between text-white/90 text-sm">
            <span>2 transactions completed</span>
            <span>Dec 8, 2025</span>
          </div>
        </div>
      </div>

      {/* Payment Type Tabs */}
      <div className="px-5 pt-4 pb-3">
        <h3 className="text-[#2D3748] mb-4">Payment Methods</h3>
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {paymentTypes.map((type) => {
            const Icon = type.icon;
            const isActive = activePaymentType === type.id;
            return (
              <button
                key={type.id}
                onClick={() => setActivePaymentType(type.id)}
                className={`flex items-center space-x-2 px-5 py-3 rounded-2xl whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-br ' + type.color + ' shadow-lg scale-105'
                    : 'bg-white shadow-sm hover:shadow-md'
                }`}
              >
                <Icon
                  size={18}
                  className={isActive ? 'text-white' : 'text-[#718096]'}
                />
                <span
                  className={`text-sm font-semibold ${
                    isActive ? 'text-white' : 'text-[#2D3748]'
                  }`}
                >
                  {type.name}
                </span>
                {type.count > 0 && (
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      isActive 
                        ? 'bg-white/20 text-white' 
                        : 'bg-gray-100 text-[#718096]'
                    }`}
                  >
                    {type.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Card */}
      <div className="px-5 pt-3 pb-4">
        <div className="bg-gradient-to-br from-gray-50 to-gray-100/50 rounded-[24px] p-6 border-2 border-gray-200/60 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-[#718096] text-sm mb-2">
                {paymentTypes[activePaymentType].name} Payments
              </p>
              <p className="text-[#2D3748] text-3xl font-bold">₹{paymentTypes[activePaymentType].amount}</p>
            </div>
            <div className="text-right bg-white rounded-2xl px-5 py-3 shadow-sm">
              <p className="text-[#718096] text-xs mb-1">Transactions</p>
              <p className="text-[#0A6659] text-2xl font-bold">{paymentTypes[activePaymentType].count}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-[#2D3748]">Transaction Details</h3>
          <span className="text-[#718096] text-sm">{getPaymentsByType().length} items</span>
        </div>

        {getPaymentsByType().length > 0 ? (
          <div className="space-y-3">
            {getPaymentsByType().map((payment) => (
              <div
                key={payment.id}
                className="bg-white rounded-[24px] p-5 shadow-sm border border-gray-100"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex-1">
                    <p className="text-[#2D3748] font-semibold mb-1">{payment.patientName}</p>
                    <p className="text-[#718096] text-sm">{payment.type}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[#0A6659] text-xl font-bold">₹{payment.amount}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-[#718096] text-sm">{payment.time}</span>
                  <div className="flex items-center space-x-2 bg-gray-50 px-3 py-1.5 rounded-xl">
                    <CreditCard size={14} className="text-[#A0AEC0]" />
                    <span className="text-[#718096] text-sm font-medium">{payment.mode}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-[24px] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CreditCard size={24} className="text-[#A0AEC0]" />
            </div>
            <p className="text-[#2D3748] font-semibold mb-2">No Transactions</p>
            <p className="text-[#718096] text-sm">
              No {paymentTypes[activePaymentType].name.toLowerCase()} payments received today
            </p>
          </div>
        )}
      </div>
    </div>
  );
}