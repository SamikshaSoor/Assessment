import { ArrowLeft, Users, Plus, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AdminEventGroupsScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventGroupsScreen({ navigate, event }: AdminEventGroupsScreenProps) {
  const groups = [
    {
      id: 'group-a',
      name: 'Group A',
      teams: ['Warriors XI', 'Knights', 'Challengers', 'Strikers'],
      teamsCount: 4,
      matchesPlayed: 4,
      matchesTotal: 6,
    },
    {
      id: 'group-b',
      name: 'Group B',
      teams: ['Royals', 'Tigers', 'Panthers', 'Lions'],
      teamsCount: 4,
      matchesPlayed: 3,
      matchesTotal: 6,
    },
    {
      id: 'group-c',
      name: 'Group C',
      teams: ['Eagles', 'Wolves', 'Bulls', 'Hawks'],
      teamsCount: 4,
      matchesPlayed: 2,
      matchesTotal: 6,
    },
    {
      id: 'group-d',
      name: 'Group D',
      teams: ['Falcons', 'Sharks', 'Cobras', 'Vipers'],
      teamsCount: 4,
      matchesPlayed: 1,
      matchesTotal: 6,
    },
  ];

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
              <h2 className="text-[#39434F]">Groups</h2>
              <p className="text-[#718096] text-[12px]">{event?.name}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('admin-create-group', { event })}
            className="h-[36px] px-4 flex items-center gap-2 bg-[#0A6659] text-white rounded-[10px] font-medium text-[13px] hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Create Group
          </button>
        </div>
      </div>

      {/* Groups List */}
      <div className="px-[18px] py-4">
        {groups.length === 0 ? (
          <div className="text-center py-12">
            <Users className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
            <p className="text-[#718096] text-[14px] mb-4">No groups created yet</p>
            <button
              onClick={() => navigate('admin-create-group', { event })}
              className="h-[44px] px-6 bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Create First Group
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {groups.map((group) => (
              <button
                key={group.id}
                onClick={() => navigate('admin-group-detail', { group, event })}
                className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
              >
                {/* Group Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[10px] flex items-center justify-center text-white font-bold text-[16px]">
                      {group.name.split(' ')[1]}
                    </div>
                    <div>
                      <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">
                        {group.name}
                      </h3>
                      <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                        <Users className="w-3 h-3" />
                        <span>{group.teamsCount} Teams</span>
                      </div>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#D1D5DB]" />
                </div>

                {/* Teams Grid */}
                <div className="grid grid-cols-2 gap-2 mb-3">
                  {group.teams.map((team, index) => (
                    <div key={index} className="bg-[#F5F6F8] rounded-[8px] px-3 py-2">
                      <span className="text-[#39434F] text-[12px] font-medium truncate block">
                        {team}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Match Progress */}
                <div className="pt-3 border-t border-[#ECEFF2]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] text-[#718096]">Match Progress</span>
                    <span className="text-[11px] text-[#0A6659] font-semibold">
                      {group.matchesPlayed}/{group.matchesTotal}
                    </span>
                  </div>
                  <div className="w-full h-2 bg-[#F5F6F8] rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] transition-all"
                      style={{ width: `${(group.matchesPlayed / group.matchesTotal) * 100}%` }}
                    />
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
