import { ArrowLeft, Users, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminCreateGroupScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminCreateGroupScreen({ navigate, event }: AdminCreateGroupScreenProps) {
  const [groupName, setGroupName] = useState('');
  const [selectedTeams, setSelectedTeams] = useState<string[]>([]);

  // Mock registered teams - in real app, this would come from approved registrations
  const registeredTeams = [
    { id: 'team-1', name: 'Warriors XI', logo: '⚔️', playersCount: 15 },
    { id: 'team-2', name: 'Challengers', logo: '🔥', playersCount: 15 },
    { id: 'team-3', name: 'Knights', logo: '🛡️', playersCount: 15 },
    { id: 'team-4', name: 'Strikers', logo: '⚡', playersCount: 15 },
    { id: 'team-5', name: 'Royals', logo: '👑', playersCount: 15 },
    { id: 'team-6', name: 'Tigers', logo: '🐯', playersCount: 15 },
    { id: 'team-7', name: 'Panthers', logo: '🐆', playersCount: 15 },
    { id: 'team-8', name: 'Lions', logo: '🦁', playersCount: 15 },
    { id: 'team-9', name: 'Eagles', logo: '🦅', playersCount: 14 },
    { id: 'team-10', name: 'Wolves', logo: '🐺', playersCount: 14 },
    { id: 'team-11', name: 'Bulls', logo: '🐂', playersCount: 14 },
    { id: 'team-12', name: 'Hawks', logo: '🦅', playersCount: 14 },
  ];

  const toggleTeamSelection = (teamId: string) => {
    setSelectedTeams(prev => 
      prev.includes(teamId) 
        ? prev.filter(id => id !== teamId)
        : [...prev, teamId]
    );
  };

  const handleSave = () => {
    // Validation
    if (!groupName.trim()) {
      toast.error('Please enter group name');
      return;
    }
    if (selectedTeams.length < 2) {
      toast.error('Please select at least 2 teams for the group');
      return;
    }

    toast.success(`${groupName} created with ${selectedTeams.length} teams!`);
    navigate('admin-event-groups', { event });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-event-groups', { event })}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Create Group</h2>
            <p className="text-[#718096] text-[12px]">{event?.name}</p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-6 pb-[100px]">
        {/* Group Name */}
        <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4 mb-4">
          <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
            Group Name *
          </label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            placeholder="e.g., Group A"
            className="w-full px-4 py-3 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
          />
        </div>

        {/* Team Selection */}
        <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0A6659]" />
              <h3 className="text-[#39434F] font-medium text-[14px]">Select Teams</h3>
            </div>
            <span className="text-[#0A6659] text-[12px] font-semibold">
              {selectedTeams.length} selected
            </span>
          </div>

          <div className="space-y-2">
            {registeredTeams.map((team) => {
              const isSelected = selectedTeams.includes(team.id);
              
              return (
                <button
                  key={team.id}
                  onClick={() => toggleTeamSelection(team.id)}
                  className={`w-full p-3 rounded-[10px] border-2 transition-all text-left ${
                    isSelected
                      ? 'bg-[#E8F5F1] border-[#0A6659]'
                      : 'bg-[#F5F6F8] border-[#ECEFF2] hover:border-[#0A6659]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Checkbox */}
                    <div 
                      className={`w-5 h-5 rounded-[6px] border-2 flex items-center justify-center transition-all ${
                        isSelected 
                          ? 'bg-[#0A6659] border-[#0A6659]' 
                          : 'bg-white border-[#D1D5DB]'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 text-white" />}
                    </div>

                    {/* Team Logo */}
                    <div className="w-10 h-10 bg-white rounded-[8px] flex items-center justify-center text-[20px] flex-shrink-0">
                      {team.logo}
                    </div>

                    {/* Team Info */}
                    <div className="flex-1">
                      <div className="text-[#39434F] font-medium text-[14px] mb-0.5">
                        {team.name}
                      </div>
                      <div className="text-[#718096] text-[12px]">
                        {team.playersCount} players
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Info Note */}
        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[12px] p-4">
          <p className="text-[#1E90FF] text-[12px] leading-relaxed">
            <strong>Note:</strong> Only approved and registered teams are shown. Teams can only be assigned to one group.
          </p>
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="flex gap-3">
          <button
            onClick={() => navigate('admin-event-groups', { event })}
            className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
          >
            Create Group
          </button>
        </div>
      </div>
    </div>
  );
}
