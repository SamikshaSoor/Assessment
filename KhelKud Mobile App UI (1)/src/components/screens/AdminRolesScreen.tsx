import { ArrowLeft, Search, Plus, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';

interface AdminRolesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminRolesScreen({ navigate }: AdminRolesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const roles = [
    { id: 'R001', name: 'Super Administrator', permissions: 'Full CRUD', users: 3, dashboardAccess: true, mobileAccess: true },
    { id: 'R002', name: 'Facility Manager', permissions: 'Limited', users: 8, dashboardAccess: true, mobileAccess: true },
    { id: 'R003', name: 'Front Desk', permissions: 'Read Only', users: 12, dashboardAccess: false, mobileAccess: true },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-profile')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Roles & Access Management</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-role')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Role
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search roles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => navigate('admin-role-detail', { role })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#F0FDF4] rounded-[8px] flex items-center justify-center">
                    <ShieldCheck className="w-5 h-5 text-[#10B981]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-semibold text-[14px] mb-0.5">{role.name}</h3>
                    <p className="text-[#718096] text-[12px]">{role.permissions} Access</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-[#718096] text-[12px]">
                  <Users className="w-4 h-4" />
                  <span>{role.users} users</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#ECEFF2]">
                <div className={`px-3 py-1.5 rounded-[6px] text-[11px] font-medium text-center ${
                  role.dashboardAccess ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#F5F6F8] text-[#718096]'
                }`}>
                  Dashboard Access
                </div>
                <div className={`px-3 py-1.5 rounded-[6px] text-[11px] font-medium text-center ${
                  role.mobileAccess ? 'bg-[#EFF6FF] text-[#1E90FF]' : 'bg-[#F5F6F8] text-[#718096]'
                }`}>
                  Mobile Access
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
