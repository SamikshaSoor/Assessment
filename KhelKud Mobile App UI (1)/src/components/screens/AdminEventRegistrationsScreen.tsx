import { ArrowLeft, Check, X, Users, Phone, Mail, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEventRegistrationsScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventRegistrationsScreen({ navigate, event }: AdminEventRegistrationsScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', count: 18 },
    { id: 'pending', label: 'Pending', count: 2 },
    { id: 'approved', label: 'Approved', count: 14 },
    { id: 'rejected', label: 'Rejected', count: 2 },
  ];

  const registrations = [
    {
      id: 'reg-001',
      teamName: 'Warriors XI',
      teamLogo: '⚔️',
      captainName: 'Rohit Sharma',
      mobile: '+91 98765 43210',
      email: 'rohit@warriors.com',
      playersCount: 15,
      registrationDate: 'Dec 1, 2024',
      status: 'pending',
    },
    {
      id: 'reg-002',
      teamName: 'Challengers',
      teamLogo: '🔥',
      captainName: 'Virat Kohli',
      mobile: '+91 98765 43211',
      email: 'virat@challengers.com',
      playersCount: 15,
      registrationDate: 'Nov 30, 2024',
      status: 'approved',
    },
    {
      id: 'reg-003',
      teamName: 'Knights',
      teamLogo: '🛡️',
      captainName: 'MS Dhoni',
      mobile: '+91 98765 43212',
      email: 'dhoni@knights.com',
      playersCount: 15,
      registrationDate: 'Nov 29, 2024',
      status: 'approved',
    },
    {
      id: 'reg-004',
      teamName: 'Strikers',
      teamLogo: '⚡',
      captainName: 'AB de Villiers',
      mobile: '+91 98765 43213',
      email: 'ab@strikers.com',
      playersCount: 12,
      registrationDate: 'Nov 28, 2024',
      status: 'pending',
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: 'bg-[#FFF7ED] text-[#FF8A00] border-[#FFD8A8]',
      approved: 'bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]',
      rejected: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
    };
    return styles[status as keyof typeof styles] || styles.pending;
  };

  const handleApprove = (regId: string, teamName: string) => {
    toast.success(`${teamName} registration approved!`);
  };

  const handleReject = (regId: string, teamName: string) => {
    toast.error(`${teamName} registration rejected!`);
  };

  const filteredRegistrations = registrations.filter(reg => {
    if (selectedFilter === 'all') return true;
    return reg.status === selectedFilter;
  });

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-event-detail', { event })}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <div>
              <h2 className="text-[#39434F]">Registrations</h2>
              <p className="text-[#718096] text-[12px]">{event?.name}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('admin-add-registration', { event })}
            className="h-[36px] px-4 flex items-center gap-2 bg-[#0A6659] text-white rounded-[10px] font-medium text-[13px] hover:bg-[#086650] transition-colors"
          >
            <Users className="w-4 h-4" />
            Add Registration
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[#0A6659] text-white'
                  : 'bg-white text-[#718096] border border-[#ECEFF2]'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Registrations List */}
      <div className="px-[18px] py-4">
        {filteredRegistrations.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
            <p className="text-[#718096] text-[14px]">No registrations found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredRegistrations.map((registration) => (
              <div
                key={registration.id}
                className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]"
              >
                {/* Team Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-12 h-12 bg-[#F5F6F8] rounded-[10px] flex items-center justify-center text-[24px] flex-shrink-0">
                      {registration.teamLogo}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">
                        {registration.teamName}
                      </h3>
                      <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                        <Users className="w-3 h-3" />
                        <span>{registration.playersCount} Players</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-[6px] text-[11px] font-medium border ${getStatusBadge(registration.status)}`}>
                    {registration.status.charAt(0).toUpperCase() + registration.status.slice(1)}
                  </span>
                </div>

                {/* Captain Details */}
                <div className="bg-[#F5F6F8] rounded-[8px] p-3 mb-3">
                  <div className="text-[11px] text-[#718096] mb-2">Team Captain</div>
                  <div className="text-[13px] text-[#39434F] font-medium mb-2">{registration.captainName}</div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                      <Phone className="w-3 h-3" />
                      <span>{registration.mobile}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                      <Mail className="w-3 h-3" />
                      <span>{registration.email}</span>
                    </div>
                  </div>
                </div>

                {/* Registration Date */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] mb-3">
                  <span className="text-[11px] text-[#718096]">Registered on {registration.registrationDate}</span>
                  <span className="text-[11px] text-[#718096]">{registration.id.toUpperCase()}</span>
                </div>

                {/* Action Buttons */}
                {registration.status === 'pending' && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleReject(registration.id, registration.teamName)}
                      className="flex-1 h-[40px] bg-white border border-[#FECACA] text-[#EF4444] rounded-[10px] font-medium hover:bg-[#FEF2F2] transition-colors flex items-center justify-center gap-2"
                    >
                      <X className="w-4 h-4" />
                      Reject
                    </button>
                    <button
                      onClick={() => handleApprove(registration.id, registration.teamName)}
                      className="flex-1 h-[40px] bg-[#10B981] text-white rounded-[10px] font-medium hover:bg-[#059669] transition-colors flex items-center justify-center gap-2"
                    >
                      <Check className="w-4 h-4" />
                      Approve
                    </button>
                  </div>
                )}

                {registration.status === 'approved' && (
                  <button
                    onClick={() => navigate('admin-team-detail', { team: registration })}
                    className="w-full h-[40px] bg-[#F5F6F8] text-[#39434F] rounded-[10px] font-medium hover:bg-[#ECEFF2] transition-colors flex items-center justify-center gap-2"
                  >
                    View Team Details
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}