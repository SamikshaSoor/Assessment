import { ArrowLeft, Search, ChevronRight, TrendingUp, IndianRupee, Calendar, Users, CreditCard, Trophy } from 'lucide-react';
import { useState } from 'react';

interface AdminTransactionsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminTransactionsScreen({ navigate }: AdminTransactionsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All' },
    { id: 'today', label: 'Today' },
    { id: 'week', label: 'This Week' },
    { id: 'month', label: 'This Month' },
  ];

  const transactions = [
    { id: 'TXN001', user: 'Gaurav Kumar', amount: '₹500', type: 'booking', status: 'success', date: 'Dec 4, 2024', time: '4:30 PM' },
    { id: 'TXN002', user: 'Priya Singh', amount: '₹1200', type: 'membership', status: 'success', date: 'Dec 4, 2024', time: '2:15 PM' },
    { id: 'TXN003', user: 'Rahul Verma', amount: '₹400', type: 'booking', status: 'success', date: 'Dec 3, 2024', time: '6:45 PM' },
    { id: 'TXN004', user: 'Amit Patel', amount: '₹2500', type: 'event', status: 'success', date: 'Dec 3, 2024', time: '11:20 AM' },
    { id: 'TXN005', user: 'Sneha Sharma', amount: '₹300', type: 'booking', status: 'success', date: 'Dec 2, 2024', time: '5:00 PM' },
  ];

  // Group transactions by date
  const groupTransactionsByDate = (transactions: typeof transactions) => {
    const today = 'Dec 4, 2024';
    const yesterday = 'Dec 3, 2024';
    
    const grouped: { [key: string]: typeof transactions } = {};
    
    transactions.forEach(transaction => {
      let dateLabel = transaction.date;
      if (transaction.date === today) {
        dateLabel = 'Today';
      } else if (transaction.date === yesterday) {
        dateLabel = 'Yesterday';
      }
      
      if (!grouped[dateLabel]) {
        grouped[dateLabel] = [];
      }
      grouped[dateLabel].push(transaction);
    });
    
    return grouped;
  };

  const groupedTransactions = groupTransactionsByDate(transactions);
  
  const sortedDateLabels = Object.keys(groupedTransactions).sort((a, b) => {
    if (a === 'Today') return -1;
    if (b === 'Today') return 1;
    if (a === 'Yesterday') return -1;
    if (b === 'Yesterday') return 1;
    return 0;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'booking': return '🏸';
      case 'membership': return '👤';
      case 'event': return '🏆';
      default: return '💳';
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'booking': return 'Booking';
      case 'membership': return 'Membership';
      case 'event': return 'Event Registration';
      default: return 'Payment';
    }
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => navigate('admin-dashboard')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Transactions</h2>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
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
                  ? 'bg-[#0A8F58] text-white'
                  : 'bg-[#F5F6F8] text-[#718096] hover:bg-[#E5E7EB]'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-[18px] py-4">
        {/* Revenue Today Card */}
        <div className="bg-gradient-to-br from-[#0A8F58] to-[#0A6659] rounded-[16px] p-5 mb-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <p className="text-white/80 text-[12px] mb-1">Total Revenue Today</p>
              <h1 className="text-white font-bold text-[32px] mb-1">₹24,580</h1>
              <div className="flex items-center gap-2">
                <span className="text-white/70 text-[11px]">vs Yesterday</span>
                <div className="flex items-center gap-1 px-2 py-0.5 bg-white/20 rounded-full">
                  <TrendingUp className="w-3 h-3 text-white" />
                  <span className="text-white text-[11px] font-medium">+12%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Revenue Distribution */}
          <div className="mb-2">
            <p className="text-white/70 text-[10px] mb-2">Revenue Distribution</p>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden flex">
              <div className="bg-white/90" style={{ width: '48.5%' }}></div>
              <div className="bg-white/60" style={{ width: '32.3%' }}></div>
              <div className="bg-white/30" style={{ width: '19.2%' }}></div>
            </div>
          </div>
          <div className="flex items-center justify-between text-white/80 text-[10px]">
            <span>48.5% Members</span>
            <span>32.3% Guests</span>
            <span>19.2% Events</span>
          </div>
        </div>

        {/* Month-over-Month Growth */}
        <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] mb-4">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-[#0A8F58]" />
            <h3 className="text-[#39434F] font-semibold text-[14px]">Month-over-Month Growth</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-[#F5F6F8] rounded-[12px] p-3">
              <p className="text-[#718096] text-[11px] mb-1">Last Month</p>
              <p className="text-[#39434F] font-bold text-[20px]">₹6.55L</p>
            </div>
            <div className="bg-[#E8F5F1] rounded-[12px] p-3">
              <p className="text-[#0A8F58] text-[11px] mb-1">This Month</p>
              <p className="text-[#0A8F58] font-bold text-[20px]">₹7.28L</p>
            </div>
          </div>

          <div className="flex items-center justify-between p-3 bg-[#E8F5F1] rounded-[10px]">
            <p className="text-[#39434F] text-[12px] font-medium">Overall Growth</p>
            <div className="flex items-center gap-1 text-[#0A8F58]">
              <TrendingUp className="w-4 h-4" />
              <span className="font-bold text-[14px]">+11.2%</span>
            </div>
          </div>
        </div>

        {/* Revenue by Category */}
        <div className="bg-white rounded-[16px] p-4 border border-[#ECEFF2] mb-4">
          <div className="flex items-center gap-2 mb-4">
            <IndianRupee className="w-4 h-4 text-[#0A8F58]" />
            <h3 className="text-[#39434F] font-semibold text-[14px]">Revenue by Category</h3>
          </div>

          {/* Bookings Revenue */}
          <div className="mb-4">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-[#E8F5F1] rounded-[10px] flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#0A8F58]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[#39434F] font-medium text-[13px]">Bookings Revenue</p>
                  <p className="text-[#0A8F58] font-bold text-[16px]">₹12,450</p>
                </div>
                <p className="text-[#718096] text-[11px] mb-2">48.5% of total revenue</p>
                
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <p className="text-[#718096] text-[10px]">Last Month</p>
                    <p className="text-[#39434F] text-[12px] font-semibold">₹3.29L</p>
                  </div>
                  <div>
                    <p className="text-[#0A8F58] text-[10px]">This Month</p>
                    <p className="text-[#0A8F58] text-[12px] font-semibold">₹3.75L</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 bg-[#E8F5F1] rounded-[8px]">
                  <p className="text-[#39434F] text-[11px] font-medium">Growth Rate</p>
                  <div className="flex items-center gap-1 text-[#0A8F58]">
                    <TrendingUp className="w-3 h-3" />
                    <span className="font-bold text-[12px]">+14.1%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Membership Revenue */}
          <div className="mb-4 pt-4 border-t border-[#ECEFF2]">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-[#EFF6FF] rounded-[10px] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[#39434F] font-medium text-[13px]">Membership Revenue</p>
                  <p className="text-[#1E90FF] font-bold text-[16px]">₹7,920</p>
                </div>
                <p className="text-[#718096] text-[11px] mb-2">32.3% of total revenue</p>
                
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <p className="text-[#718096] text-[10px]">Last Month</p>
                    <p className="text-[#39434F] text-[12px] font-semibold">₹2.18L</p>
                  </div>
                  <div>
                    <p className="text-[#1E90FF] text-[10px]">This Month</p>
                    <p className="text-[#1E90FF] text-[12px] font-semibold">₹2.38L</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 bg-[#EFF6FF] rounded-[8px]">
                  <p className="text-[#39434F] text-[11px] font-medium">Growth Rate</p>
                  <div className="flex items-center gap-1 text-[#1E90FF]">
                    <TrendingUp className="w-3 h-3" />
                    <span className="font-bold text-[12px]">+9.2%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Event Revenue */}
          <div className="pt-4 border-t border-[#ECEFF2]">
            <div className="flex items-start gap-3 mb-3">
              <div className="w-10 h-10 bg-[#FFF7ED] rounded-[10px] flex items-center justify-center">
                <Trophy className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="text-[#39434F] font-medium text-[13px]">Event Revenue</p>
                  <p className="text-[#FF8A00] font-bold text-[16px]">₹4,210</p>
                </div>
                <p className="text-[#718096] text-[11px] mb-2">19.2% of total revenue</p>
                
                <div className="grid grid-cols-2 gap-2 mb-2">
                  <div>
                    <p className="text-[#718096] text-[10px]">Last Month</p>
                    <p className="text-[#39434F] text-[12px] font-semibold">₹1.08L</p>
                  </div>
                  <div>
                    <p className="text-[#FF8A00] text-[10px]">This Month</p>
                    <p className="text-[#FF8A00] text-[12px] font-semibold">₹1.15L</p>
                  </div>
                </div>

                <div className="flex items-center justify-between p-2 bg-[#FFF7ED] rounded-[8px]">
                  <p className="text-[#39434F] text-[11px] font-medium">Growth Rate</p>
                  <div className="flex items-center gap-1 text-[#FF8A00]">
                    <TrendingUp className="w-3 h-3" />
                    <span className="font-bold text-[12px]">+6.5%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions Section */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#39434F] font-semibold text-[14px]">Recent Transactions</h3>
            <button className="text-[#0A8F58] text-[12px] font-medium">View All</button>
          </div>
        </div>

        {/* Transactions List */}
        {sortedDateLabels.map(dateLabel => (
          <div key={dateLabel} className="mb-5">
            {/* Date Header */}
            <div className="text-[#39434F] font-semibold text-[14px] mb-3 px-1">{dateLabel}</div>
            
            {/* Transactions for this date */}
            <div className="space-y-3">
              {groupedTransactions[dateLabel].map((txn) => (
                <button
                  key={txn.id}
                  onClick={() => navigate('admin-transaction-detail', { transaction: txn })}
                  className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all active:scale-[0.98] text-left"
                >
                  <div className="flex items-start gap-3">
                    <div className="text-[24px]">{getTypeIcon(txn.type)}</div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <div className="flex-1 min-w-0">
                          <p className="text-[#39434F] font-semibold text-[14px] mb-0.5">{txn.user}</p>
                          <p className="text-[#718096] text-[11px]">{getTypeLabel(txn.type)} • {txn.id}</p>
                        </div>
                        <p className="text-[#0A8F58] font-bold text-[16px] ml-2">{txn.amount}</p>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-[#ECEFF2] mt-2">
                        <p className="text-[#718096] text-[11px]">{txn.time}</p>
                        <div className="flex items-center gap-1">
                          <div className="w-1.5 h-1.5 bg-[#10B981] rounded-full"></div>
                          <span className="text-[#10B981] text-[11px] font-medium">Success</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}