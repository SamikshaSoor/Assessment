import { ArrowLeft, Search, User, Phone, Crown } from 'lucide-react';
import { useState } from 'react';

interface AdminMemberBookingSearchScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminMemberBookingSearchScreen({ navigate }: AdminMemberBookingSearchScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const members = [
    {
      id: 'U001',
      name: 'Gaurav Kumar',
      mobile: '+91 98765 43210',
      email: 'gaurav.kumar@example.com',
      userType: 'Premium Member',
      walletBalance: 450,
    },
    {
      id: 'U002',
      name: 'Priya Sharma',
      mobile: '+91 98765 43211',
      email: 'priya.sharma@example.com',
      userType: 'Regular Member',
      walletBalance: 200,
    },
    {
      id: 'U003',
      name: 'Rahul Verma',
      mobile: '+91 98765 43212',
      email: 'rahul.verma@example.com',
      userType: 'Premium Member',
      walletBalance: 800,
    },
  ];

  const filteredMembers = members.filter(member =>
    member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    member.mobile.includes(searchQuery) ||
    member.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => navigate('admin-add-booking')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Select Member</h2>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search by name, mobile, or User ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] placeholder:text-[#718096] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
          />
        </div>
      </div>

      <div className="px-[18px] py-5">
        {filteredMembers.length > 0 ? (
          <div className="space-y-3">
            {filteredMembers.map((member) => (
              <button
                key={member.id}
                onClick={() => navigate('admin-create-booking', { selectedUser: member })}
                className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-[16px] font-semibold">{member.name.charAt(0)}</span>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[#39434F] font-semibold text-[15px]">{member.name}</h3>
                      {member.userType.includes('Premium') && (
                        <Crown className="w-3.5 h-3.5 text-[#FF8A00]" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mb-1">
                      <Phone className="w-3 h-3 text-[#718096]" />
                      <p className="text-[#718096] text-[12px]">{member.mobile}</p>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <span className={`px-2 py-0.5 rounded-[4px] text-[10px] font-medium ${
                        member.userType.includes('Premium')
                          ? 'bg-[#FFF7ED] text-[#FF8A00]'
                          : 'bg-[#F5F6F8] text-[#718096]'
                      }`}>
                        {member.userType}
                      </span>
                      <span className="text-[#0A8F58] text-[12px] font-medium">
                        Wallet: ₹{member.walletBalance}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <User className="w-12 h-12 text-[#CBD5E0] mx-auto mb-3" />
            <p className="text-[#718096] text-[14px]">No members found</p>
            <p className="text-[#CBD5E0] text-[12px] mt-1">Try a different search term</p>
          </div>
        )}
      </div>
    </div>
  );
}
