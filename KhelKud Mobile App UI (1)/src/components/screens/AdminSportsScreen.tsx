import { ArrowLeft, Search, Plus } from 'lucide-react';
import { useState } from 'react';

interface AdminSportsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminSportsScreen({ navigate }: AdminSportsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const sports = [
    { id: 'S001', name: 'Badminton', icon: '🏸', courts: 3, status: 'active' },
    { id: 'S002', name: 'Football', icon: '⚽', courts: 2, status: 'active' },
    { id: 'S003', name: 'Tennis', icon: '🎾', courts: 2, status: 'active' },
    { id: 'S004', name: 'Basketball', icon: '🏀', courts: 1, status: 'active' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-dashboard')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Sports Management</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-sport')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Sport
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search sports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {sports.map((sport) => (
            <button
              key={sport.id}
              onClick={() => navigate('admin-sport-detail', { sport })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="text-[32px]">{sport.icon}</div>
                  <div>
                    <p className="text-[#39434F] font-semibold">{sport.name}</p>
                    <p className="text-[#718096] text-[12px]">{sport.courts} courts available</p>
                  </div>
                </div>
                <div className="px-3 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
                  {sport.status}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}