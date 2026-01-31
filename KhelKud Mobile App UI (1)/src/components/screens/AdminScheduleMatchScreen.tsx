import { ArrowLeft, Calendar, Clock, MapPin, Users, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminScheduleMatchScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminScheduleMatchScreen({ navigate, event }: AdminScheduleMatchScreenProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    teamA: '',
    teamB: '',
    date: '',
    time: '',
    venue: '',
    group: '',
  });

  const [selectedPlayersTeamA, setSelectedPlayersTeamA] = useState<string[]>([]);
  const [selectedPlayersTeamB, setSelectedPlayersTeamB] = useState<string[]>([]);

  // Mock teams from registered teams
  const teams = [
    { id: 'team-1', name: 'Warriors XI', logo: '⚔️' },
    { id: 'team-2', name: 'Knights', logo: '🛡️' },
    { id: 'team-3', name: 'Challengers', logo: '🔥' },
    { id: 'team-4', name: 'Strikers', logo: '⚡' },
    { id: 'team-5', name: 'Royals', logo: '👑' },
    { id: 'team-6', name: 'Tigers', logo: '🐯' },
  ];

  const groups = [
    { id: 'group-a', name: 'Group A' },
    { id: 'group-b', name: 'Group B' },
    { id: 'group-c', name: 'Group C' },
    { id: 'group-d', name: 'Group D' },
  ];

  const venues = [
    'Ground A',
    'Ground B',
    'Ground C',
    'Main Stadium',
  ];

  // Mock players for selected teams
  const getPlayersForTeam = (teamId: string) => {
    return [
      { id: `${teamId}-p1`, name: 'Player 1', role: 'Batsman' },
      { id: `${teamId}-p2`, name: 'Player 2', role: 'Bowler' },
      { id: `${teamId}-p3`, name: 'Player 3', role: 'All-rounder' },
      { id: `${teamId}-p4`, name: 'Player 4', role: 'Batsman' },
      { id: `${teamId}-p5`, name: 'Player 5', role: 'Wicketkeeper' },
      { id: `${teamId}-p6`, name: 'Player 6', role: 'Bowler' },
      { id: `${teamId}-p7`, name: 'Player 7', role: 'Batsman' },
      { id: `${teamId}-p8`, name: 'Player 8', role: 'All-rounder' },
      { id: `${teamId}-p9`, name: 'Player 9', role: 'Bowler' },
      { id: `${teamId}-p10`, name: 'Player 10', role: 'Batsman' },
      { id: `${teamId}-p11`, name: 'Player 11', role: 'Bowler' },
    ];
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const togglePlayerSelection = (teamType: 'A' | 'B', playerId: string) => {
    if (teamType === 'A') {
      setSelectedPlayersTeamA(prev => 
        prev.includes(playerId) 
          ? prev.filter(id => id !== playerId)
          : prev.length < 11 ? [...prev, playerId] : prev
      );
    } else {
      setSelectedPlayersTeamB(prev => 
        prev.includes(playerId) 
          ? prev.filter(id => id !== playerId)
          : prev.length < 11 ? [...prev, playerId] : prev
      );
    }
  };

  const validateStep1 = () => {
    if (!formData.teamA || !formData.teamB) {
      toast.error('Please select both teams');
      return false;
    }
    if (formData.teamA === formData.teamB) {
      toast.error('Please select different teams');
      return false;
    }
    if (!formData.date || !formData.time) {
      toast.error('Please select date and time');
      return false;
    }
    if (!formData.venue) {
      toast.error('Please select a venue');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleSchedule = () => {
    if (selectedPlayersTeamA.length !== 11) {
      toast.error('Please select exactly 11 players for Team A');
      return;
    }
    if (selectedPlayersTeamB.length !== 11) {
      toast.error('Please select exactly 11 players for Team B');
      return;
    }

    toast.success('Match scheduled successfully!');
    navigate('admin-event-matches', { event });
  };

  const teamAData = teams.find(t => t.id === formData.teamA);
  const teamBData = teams.find(t => t.id === formData.teamB);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-event-matches', { event })}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Schedule Match</h2>
            <p className="text-[#718096] text-[12px]">{event?.name}</p>
          </div>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mt-4">
          <div className={`flex-1 h-1 rounded-full ${currentStep >= 1 ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'}`} />
          <div className={`flex-1 h-1 rounded-full ${currentStep >= 2 ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'}`} />
        </div>
        <div className="flex items-center justify-between mt-2">
          <span className={`text-[11px] ${currentStep === 1 ? 'text-[#0A6659] font-medium' : 'text-[#718096]'}`}>
            Match Details
          </span>
          <span className={`text-[11px] ${currentStep === 2 ? 'text-[#0A6659] font-medium' : 'text-[#718096]'}`}>
            Select Players
          </span>
        </div>
      </div>

      <div className="px-[18px] py-6 pb-[100px]">
        {/* Step 1: Match Details */}
        {currentStep === 1 && (
          <div className="space-y-4">
            {/* Team Selection */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <h3 className="text-[#39434F] font-medium text-[14px] mb-3">Select Teams</h3>
              
              <div className="space-y-3">
                {/* Team A */}
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Team A *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {teams.map((team) => (
                      <button
                        key={team.id}
                        onClick={() => handleInputChange('teamA', team.id)}
                        className={`p-3 rounded-[10px] border-2 transition-all ${
                          formData.teamA === team.id
                            ? 'bg-[#E8F5F1] border-[#0A6659]'
                            : 'bg-[#F5F6F8] border-[#ECEFF2]'
                        }`}
                      >
                        <div className="text-[20px] mb-1">{team.logo}</div>
                        <div className="text-[10px] text-[#39434F] font-medium leading-tight">
                          {team.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Team B */}
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Team B *</label>
                  <div className="grid grid-cols-3 gap-2">
                    {teams.map((team) => (
                      <button
                        key={team.id}
                        onClick={() => handleInputChange('teamB', team.id)}
                        disabled={formData.teamA === team.id}
                        className={`p-3 rounded-[10px] border-2 transition-all ${
                          formData.teamB === team.id
                            ? 'bg-[#E8F5F1] border-[#0A6659]'
                            : formData.teamA === team.id
                              ? 'bg-[#F5F6F8] border-[#ECEFF2] opacity-40'
                              : 'bg-[#F5F6F8] border-[#ECEFF2]'
                        }`}
                      >
                        <div className="text-[20px] mb-1">{team.logo}</div>
                        <div className="text-[10px] text-[#39434F] font-medium leading-tight">
                          {team.name}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Date & Time */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <h3 className="text-[#39434F] font-medium text-[14px] mb-3">Date & Time</h3>
              
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Date *</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) => handleInputChange('date', e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Time *</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) => handleInputChange('time', e.target.value)}
                      className="w-full pl-10 pr-3 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Venue */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <h3 className="text-[#39434F] font-medium text-[14px] mb-3">Venue</h3>
              
              <div className="grid grid-cols-2 gap-2">
                {venues.map((venue) => (
                  <button
                    key={venue}
                    onClick={() => handleInputChange('venue', venue)}
                    className={`px-4 py-2.5 rounded-[10px] border-2 text-[13px] font-medium transition-all ${
                      formData.venue === venue
                        ? 'bg-[#E8F5F1] border-[#0A6659] text-[#0A6659]'
                        : 'bg-[#F5F6F8] border-[#ECEFF2] text-[#718096]'
                    }`}
                  >
                    <MapPin className="w-3 h-3 inline mr-1" />
                    {venue}
                  </button>
                ))}
              </div>
            </div>

            {/* Group (Optional) */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <h3 className="text-[#39434F] font-medium text-[14px] mb-3">Group (Optional)</h3>
              
              <div className="grid grid-cols-2 gap-2">
                {groups.map((group) => (
                  <button
                    key={group.id}
                    onClick={() => handleInputChange('group', group.id)}
                    className={`px-4 py-2.5 rounded-[10px] border-2 text-[13px] font-medium transition-all ${
                      formData.group === group.id
                        ? 'bg-[#E8F5F1] border-[#0A6659] text-[#0A6659]'
                        : 'bg-[#F5F6F8] border-[#ECEFF2] text-[#718096]'
                    }`}
                  >
                    {group.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Player Selection */}
        {currentStep === 2 && (
          <div className="space-y-4">
            {/* Team A Players */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#F5F6F8] rounded-[8px] flex items-center justify-center text-[20px]">
                  {teamAData?.logo}
                </div>
                <div className="flex-1">
                  <h3 className="text-[#39434F] font-medium text-[14px]">{teamAData?.name}</h3>
                  <span className="text-[#0A6659] text-[12px] font-semibold">
                    {selectedPlayersTeamA.length}/11 selected
                  </span>
                </div>
              </div>

              <div className="space-y-2 max-h-[300px] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
                {getPlayersForTeam(formData.teamA).map((player) => {
                  const isSelected = selectedPlayersTeamA.includes(player.id);
                  
                  return (
                    <button
                      key={player.id}
                      onClick={() => togglePlayerSelection('A', player.id)}
                      className={`w-full p-3 rounded-[10px] border-2 transition-all text-left ${
                        isSelected
                          ? 'bg-[#E8F5F1] border-[#0A6659]'
                          : 'bg-[#F5F6F8] border-[#ECEFF2]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className={`w-5 h-5 rounded-[6px] border-2 flex items-center justify-center ${
                            isSelected 
                              ? 'bg-[#0A6659] border-[#0A6659]' 
                              : 'bg-white border-[#D1D5DB]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="flex-1">
                          <div className="text-[#39434F] font-medium text-[13px]">{player.name}</div>
                          <div className="text-[#718096] text-[11px]">{player.role}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Team B Players */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-[#F5F6F8] rounded-[8px] flex items-center justify-center text-[20px]">
                  {teamBData?.logo}
                </div>
                <div className="flex-1">
                  <h3 className="text-[#39434F] font-medium text-[14px]">{teamBData?.name}</h3>
                  <span className="text-[#0A6659] text-[12px] font-semibold">
                    {selectedPlayersTeamB.length}/11 selected
                  </span>
                </div>
              </div>

              <div className="space-y-2 max-h-[300px] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
                {getPlayersForTeam(formData.teamB).map((player) => {
                  const isSelected = selectedPlayersTeamB.includes(player.id);
                  
                  return (
                    <button
                      key={player.id}
                      onClick={() => togglePlayerSelection('B', player.id)}
                      className={`w-full p-3 rounded-[10px] border-2 transition-all text-left ${
                        isSelected
                          ? 'bg-[#E8F5F1] border-[#0A6659]'
                          : 'bg-[#F5F6F8] border-[#ECEFF2]'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className={`w-5 h-5 rounded-[6px] border-2 flex items-center justify-center ${
                            isSelected 
                              ? 'bg-[#0A6659] border-[#0A6659]' 
                              : 'bg-white border-[#D1D5DB]'
                          }`}
                        >
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <div className="flex-1">
                          <div className="text-[#39434F] font-medium text-[13px]">{player.name}</div>
                          <div className="text-[#718096] text-[11px]">{player.role}</div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="flex gap-3">
          {currentStep === 1 ? (
            <>
              <button
                onClick={() => navigate('admin-event-matches', { event })}
                className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleNext}
                className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
              >
                Next: Select Players
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setCurrentStep(1)}
                className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSchedule}
                className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
              >
                Schedule Match
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
