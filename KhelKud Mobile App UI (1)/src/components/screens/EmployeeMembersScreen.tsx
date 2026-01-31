import { ArrowLeft, Search, Plus, Users, Crown, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface EmployeeMembersScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function EmployeeMembersScreen({ navigate }: EmployeeMembersScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: 'All Members', count: 456 },
    { id: 'premium', label: 'Premium', count: 234 },
    { id: 'standard', label: 'Standard', count: 178 },
    { id: 'expired', label: 'Expired', count: 44 },
  ];

  const members = [
    {
      id: 'M001',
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
      id: 'M002',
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
      id: 'M003',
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
      id: 'M004',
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
      id: 'M005',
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

  const filteredMembers = members.filter(member => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'premium') return member.memberType === 'Premium';
    if (selectedFilter === 'standard') return member.memberType === 'Standard';
    if (selectedFilter === 'expired') return member.status === 'expired';
    return true;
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
            <h2 className="text-[#39434F]">All Members</h2>
          </div>
          <button
            onClick={() => navigate('employee-add-member')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A6659] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Member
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

      {/* Members List */}
      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {filteredMembers.map((member) => (
            <button
              key={member.id}
              onClick={() => navigate('employee-member-detail', { member })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-[#39434F] font-semibold text-[14px] mb-0.5">{member.name}</p>
                    <p className="text-[#718096] text-[12px]">ID: {member.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium mb-1 ${
                    member.memberType === 'Premium'
                      ? 'bg-[#0A6659] text-white'
                      : 'bg-[#F5F6F8] text-[#718096]'
                  }`}>
                    {member.memberType === 'Premium' && <Crown className="w-3 h-3 mr-1" />}
                    {member.memberType}
                  </div>
                  {member.status === 'expired' && (
                    <div className="text-[#EF4444] text-[10px] font-medium">Expired</div>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-3 text-[12px]">
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Phone:</span>
                  <span className="text-[#39434F]">{member.phone}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Valid Until:</span>
                  <span className={member.status === 'expired' ? 'text-[#EF4444]' : 'text-[#39434F]'}>
                    {member.validUntil}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Total Bookings:</span>
                  <span className="text-[#39434F] font-medium">{member.totalBookings}</span>
                </div>
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                <div className="flex items-center gap-2">
                  <div className="px-2 py-1 bg-[#F5F6F8] rounded-[6px] text-[10px] text-[#718096]">
                    {member.branch}
                  </div>
                  <span className="text-[#718096] text-[10px]">Joined {member.joinedDate}</span>
                </div>
                <ChevronRight className="w-4 h-4 text-[#718096]" />
              </div>
            </button>
          ))}
        </div>

        {/* Empty State */}
        {filteredMembers.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#F5F6F8] rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-[#718096]" />
            </div>
            <p className="text-[#39434F] font-medium mb-2">No members found</p>
            <p className="text-[#718096] text-[13px]">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}