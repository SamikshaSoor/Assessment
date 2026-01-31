import { ArrowLeft, Search, DollarSign, Calendar, Filter, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface EmployeeTransactionsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function EmployeeTransactionsScreen({ navigate }: EmployeeTransactionsScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: 'All', count: 1247 },
    { id: 'booking', label: 'Bookings', count: 890 },
    { id: 'membership', label: 'Membership', count: 234 },
    { id: 'event', label: 'Events', count: 123 },
  ];

  const transactions = [
    {
      id: 'TXN4528',
      type: 'booking',
      description: 'Badminton Court Booking',
      member: 'Gaurav Kumar',
      amount: '₹500',
      status: 'success',
      method: 'UPI',
      date: 'Dec 4, 2024',
      time: '3:45 PM',
      bookingId: 'BK4528'
    },
    {
      id: 'TXN4527',
      type: 'membership',
      description: 'Premium Monthly Membership',
      member: 'Priya Singh',
      amount: '₹999',
      status: 'success',
      method: 'Card',
      date: 'Dec 4, 2024',
      time: '2:30 PM',
      bookingId: null
    },
    {
      id: 'TXN4526',
      type: 'event',
      description: 'Weekend Tournament Registration',
      member: 'Rahul Verma',
      amount: '₹299',
      status: 'success',
      method: 'UPI',
      date: 'Dec 3, 2024',
      time: '5:15 PM',
      bookingId: null
    },
    {
      id: 'TXN4525',
      type: 'booking',
      description: 'Football Field Booking',
      member: 'Amit Patel',
      amount: '₹600',
      status: 'success',
      method: 'Cash',
      date: 'Dec 3, 2024',
      time: '4:20 PM',
      bookingId: 'BK4525'
    },
    {
      id: 'TXN4524',
      type: 'membership',
      description: 'Premium Annual Membership',
      member: 'Sneha Sharma',
      amount: '₹8,999',
      status: 'success',
      method: 'Card',
      date: 'Dec 2, 2024',
      time: '11:00 AM',
      bookingId: null
    },
  ];

  const getTypeIcon = (type: string) => {
    const icons: any = {
      booking: '📅',
      membership: '👑',
      event: '🏆',
    };
    return icons[type] || '💰';
  };

  const getTypeBadge = (type: string) => {
    const styles: any = {
      booking: 'bg-[#E8F5F1] text-[#0A6659] border-[#0A6659]/20',
      membership: 'bg-[#FFF7ED] text-[#FF8A00] border-[#FF8A00]/20',
      event: 'bg-[#EFF6FF] text-[#1E90FF] border-[#1E90FF]/20',
    };
    return styles[type] || 'bg-[#F5F6F8] text-[#718096] border-[#ECEFF2]';
  };

  const filteredTransactions = transactions.filter(txn => {
    if (selectedFilter === 'all') return true;
    return txn.type === selectedFilter;
  });

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('employee-dashboard')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">All Transactions</h2>
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search by transaction ID, member name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-[8px] text-[12px] font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[#0A6659] text-white'
                  : 'bg-[#F5F6F8] text-[#718096] hover:bg-[#E5E7EB]'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Transactions List */}
      <div className="px-[18px] py-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <p className="text-[#718096] text-[11px] mb-1">Today's Revenue</p>
            <p className="text-[#39434F] font-semibold text-[18px]">₹12,450</p>
            <p className="text-[#10B981] text-[10px]">+18 transactions</p>
          </div>
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <p className="text-[#718096] text-[11px] mb-1">This Month</p>
            <p className="text-[#39434F] font-semibold text-[18px]">₹1,24,500</p>
            <p className="text-[#10B981] text-[10px]">234 transactions</p>
          </div>
        </div>

        <div className="space-y-3">
          {filteredTransactions.map((txn) => (
            <button
              key={txn.id}
              onClick={() => navigate('employee-transaction-detail', { transaction: txn })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-[28px]">{getTypeIcon(txn.type)}</div>
                  <div>
                    <p className="text-[#39434F] font-semibold text-[14px] mb-0.5">{txn.description}</p>
                    <p className="text-[#718096] text-[12px]">#{txn.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#39434F] font-semibold text-[14px]">{txn.amount}</p>
                  <div className="inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium border bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0] mt-1">
                    {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="grid grid-cols-2 gap-3 mb-3 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Member:</span>
                  <span className="text-[#39434F]">{txn.member}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Method:</span>
                  <span className="text-[#39434F]">{txn.method}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Date:</span>
                  <span className="text-[#39434F]">{txn.date}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Time:</span>
                  <span className="text-[#39434F]">{txn.time}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium border ${getTypeBadge(txn.type)}`}>
                  {txn.type.charAt(0).toUpperCase() + txn.type.slice(1)}
                </div>
                <ChevronRight className="w-4 h-4 text-[#718096]" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}