import { ArrowLeft, Search, Plus, MapPin } from 'lucide-react';
import { useState } from 'react';

interface AdminFacilitiesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminFacilitiesScreen({ navigate }: AdminFacilitiesScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const facilities = [
    { id: 'F001', name: 'Dharampeth Sports Complex', location: 'Dharampeth, Nagpur', sports: 5, status: 'active' },
    { id: 'F002', name: 'Manish Nagar Stadium', location: 'Manish Nagar, Nagpur', sports: 4, status: 'active' },
    { id: 'F003', name: 'Ayodhya Nagar Arena', location: 'Ayodhya Nagar, Nagpur', sports: 6, status: 'active' },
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
            <h2 className="text-[#39434F]">Facilities Management</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-facility')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Facility
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search facilities..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {facilities.map((facility) => (
            <button
              key={facility.id}
              onClick={() => navigate('admin-facility-detail', { facility })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1">
                  <h3 className="text-[#39434F] font-semibold text-[14px] mb-1">{facility.name}</h3>
                  <div className="flex items-center gap-2 text-[#718096] text-[12px]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{facility.location}</span>
                  </div>
                </div>
                <div className="px-3 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
                  {facility.status}
                </div>
              </div>
              <div className="pt-3 border-t border-[#ECEFF2] text-[12px] text-[#718096]">
                {facility.sports} sports available
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
