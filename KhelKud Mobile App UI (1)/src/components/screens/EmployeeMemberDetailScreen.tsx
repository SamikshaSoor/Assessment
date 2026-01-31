import { ArrowLeft, Mail, Phone, MapPin, Calendar, Crown, AlertCircle, FileText, Activity } from 'lucide-react';

interface EmployeeMemberDetailScreenProps {
  navigate: (screen: string) => void;
  member: any;
}

export default function EmployeeMemberDetailScreen({ navigate, member }: EmployeeMemberDetailScreenProps) {
  if (!member) {
    return (
      <div className="h-full flex items-center justify-center bg-[#F5F6F8]">
        <p className="text-[#718096]">No member data</p>
      </div>
    );
  }

  const recentBookings = [
    { sport: 'Badminton', date: 'Dec 3, 2024', time: '4:00 PM', status: 'completed' },
    { sport: 'Tennis', date: 'Dec 1, 2024', time: '6:00 PM', status: 'completed' },
    { sport: 'Football', date: 'Nov 28, 2024', time: '5:00 PM', status: 'completed' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('employee-members')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">Member Details</h2>
            <p className="text-[#718096] text-[12px]">ID: {member.id}</p>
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
                You can view member details but cannot edit member information, status, or wallet balance.
              </p>
            </div>
          </div>
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white text-[24px] font-semibold">
              {member.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div className="flex-1">
              <h3 className="text-[#39434F] font-semibold mb-1">{member.name}</h3>
              <div className={`inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium ${
                member.memberType === 'Premium'
                  ? 'bg-[#0A6659] text-white'
                  : 'bg-[#F5F6F8] text-[#718096]'
              }`}>
                {member.memberType === 'Premium' && <Crown className="w-3 h-3 mr-1" />}
                {member.memberType}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[13px]">
            <div className="flex items-center gap-3 text-[#718096]">
              <Mail className="w-4 h-4" />
              <span>{member.email}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Phone className="w-4 h-4" />
              <span>{member.phone}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <MapPin className="w-4 h-4" />
              <span>{member.branch} Branch</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Calendar className="w-4 h-4" />
              <span>Member since {member.joinedDate}</span>
            </div>
          </div>
        </div>

        {/* Membership Status */}
        <div className={`rounded-[12px] p-5 mb-4 ${
          member.status === 'active' 
            ? 'bg-gradient-to-br from-[#0A6659] to-[#1E90FF] text-white' 
            : 'bg-[#FEF2F2] border border-[#FECACA]'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className={`font-semibold mb-1 ${member.status === 'active' ? 'text-white' : 'text-[#EF4444]'}`}>
                Membership Status
              </h3>
              <p className={`text-[13px] ${member.status === 'active' ? 'text-white/80' : 'text-[#EF4444]'}`}>
                {member.status === 'active' ? 'Active' : 'Expired'}
              </p>
            </div>
            <Crown className={`w-8 h-8 ${member.status === 'active' ? 'text-white' : 'text-[#EF4444]'}`} />
          </div>
          
          <div className={`grid grid-cols-2 gap-4 pt-4 ${member.status === 'active' ? 'border-t border-white/20' : 'border-t border-[#EF4444]/20'}`}>
            <div>
              <div className={`text-[12px] mb-1 ${member.status === 'active' ? 'text-white/80' : 'text-[#EF4444]/80'}`}>Valid Until</div>
              <div className="font-semibold">{member.validUntil}</div>
            </div>
            <div>
              <div className={`text-[12px] mb-1 ${member.status === 'active' ? 'text-white/80' : 'text-[#EF4444]/80'}`}>Total Bookings</div>
              <div className="font-semibold">{member.totalBookings}</div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Member Statistics</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E8F5F1] rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-[#0A6659]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">{member.totalBookings}</p>
              <p className="text-[#718096] text-[10px]">Bookings</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#FFF7ED] rounded-full flex items-center justify-center mx-auto mb-2">
                <Activity className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">48</p>
              <p className="text-[#718096] text-[10px]">Hours Played</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#EFF6FF] rounded-full flex items-center justify-center mx-auto mb-2">
                <FileText className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">3</p>
              <p className="text-[#718096] text-[10px]">Events Joined</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Recent Bookings</h3>
          
          <div className="space-y-3">
            {recentBookings.map((booking, index) => (
              <div key={index} className="flex items-center justify-between py-3 border-b border-[#ECEFF2] last:border-0">
                <div>
                  <p className="text-[#39434F] font-medium text-[13px] mb-1">{booking.sport}</p>
                  <p className="text-[#718096] text-[11px]">{booking.date} • {booking.time}</p>
                </div>
                <div className="px-2 py-1 bg-[#ECFDF5] text-[#10B981] rounded-[6px] text-[10px] font-medium border border-[#BBF7D0]">
                  Completed
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Disabled Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            disabled
            className="py-3 bg-[#F5F6F8] text-[#9CA3AF] rounded-[10px] font-semibold cursor-not-allowed border border-[#ECEFF2]"
          >
            Edit Details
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
