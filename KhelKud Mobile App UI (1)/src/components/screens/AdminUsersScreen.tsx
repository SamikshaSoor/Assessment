import { ArrowLeft, Search, Plus, Crown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AdminUsersScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminUsersScreen({ navigate }: AdminUsersScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: 'All Users', count: 456 },
    { id: 'premium', label: 'Premium', count: 234 },
    { id: 'standard', label: 'Standard', count: 178 },
    { id: 'expired', label: 'Expired', count: 44 },
  ];

  const users = [
    {
      id: 'U001',
      name: 'Gaurav Kumar',
      email: 'gaurav.kumar@email.com',
      phone: '+91 98765 43210',
      memberType: 'Premium',
      validUntil: 'Dec 31, 2024',
      totalBookings: 24,
      status: 'active',
      joinedDate: 'Jan 15, 2024',
      branch: 'Dharampeth'
    },
    {
      id: 'U002',
      name: 'Priya Singh',
      email: 'priya.singh@email.com',
      phone: '+91 98765 43211',
      memberType: 'Premium',
      validUntil: 'Nov 30, 2024',
      totalBookings: 18,
      status: 'active',
      joinedDate: 'Feb 10, 2024',
      branch: 'Manish Nagar'
    },
    {
      id: 'U003',
      name: 'Rahul Verma',
      email: 'rahul.verma@email.com',
      phone: '+91 98765 43212',
      memberType: 'Standard',
      validUntil: 'Jan 15, 2025',
      totalBookings: 12,
      status: 'active',
      joinedDate: 'Mar 20, 2024',
      branch: 'Dharampeth'
    },
    {
      id: 'U004',
      name: 'Amit Patel',
      email: 'amit.patel@email.com',
      phone: '+91 98765 43213',
      memberType: 'Standard',
      validUntil: 'Dec 20, 2024',
      totalBookings: 8,
      status: 'active',
      joinedDate: 'Apr 5, 2024',
      branch: 'Ayodhya Nagar'
    },
    {
      id: 'U005',
      name: 'Sneha Sharma',
      email: 'sneha.sharma@email.com',
      phone: '+91 98765 43214',
      memberType: 'Premium',
      validUntil: 'Oct 30, 2024',
      totalBookings: 32,
      status: 'expired',
      joinedDate: 'Jan 1, 2024',
      branch: 'Mankapur'
    },
  ];

  const filteredUsers = users.filter(user => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'premium') return user.memberType === 'Premium';
    if (selectedFilter === 'standard') return user.memberType === 'Standard';
    if (selectedFilter === 'expired') return user.status === 'expired';
    return true;
  });

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-dashboard')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">All Users</h2>
          </div>
          <button
            onClick={() => navigate('admin-add-user')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add User
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search by name, email, or phone..."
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
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Users List */}
      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {filteredUsers.map((user) => (
            <button
              key={user.id}
              onClick={() => navigate('admin-user-detail', { user })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left active:scale-[0.98]"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-semibold text-[16px]">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[#39434F] font-medium text-[14px]">{user.name}</p>
                    {user.memberType === 'Premium' && (
                      <Crown className="w-3.5 h-3.5 text-[#FF8A00]" />
                    )}
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${
                      user.status === 'active'
                        ? 'bg-[#ECFDF5] text-[#10B981]'
                        : 'bg-[#FEF2F2] text-[#EF4444]'
                    }`}>
                      {user.status === 'active' ? 'Active' : 'Expired'}
                    </span>
                  </div>
                  <p className="text-[#718096] text-[12px] mb-1">{user.email}</p>
                  <p className="text-[#718096] text-[12px]">{user.phone}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-[#718096] flex-shrink-0 mt-1" />
              </div>

              {/* User Details Grid */}
              <div className="grid grid-cols-3 gap-4 pt-3 border-t border-[#ECEFF2]">
                <div>
                  <p className="text-[#718096] text-[10px] mb-1">Membership</p>
                  <p className="text-[#39434F] text-[12px] font-medium">{user.memberType}</p>
                </div>
                <div>
                  <p className="text-[#718096] text-[10px] mb-1">Valid Until</p>
                  <p className="text-[#39434F] text-[12px] font-medium">{user.validUntil}</p>
                </div>
                <div>
                  <p className="text-[#718096] text-[10px] mb-1">Bookings</p>
                  <p className="text-[#39434F] text-[12px] font-medium">{user.totalBookings}</p>
                </div>
              </div>

              {/* Additional Info */}
              <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#ECEFF2]">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#0A8F58]" />
                  <p className="text-[#718096] text-[11px]">{user.branch}</p>
                </div>
                <p className="text-[#718096] text-[11px]">Joined {user.joinedDate}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
