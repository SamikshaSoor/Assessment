import { ArrowLeft, Users, User, Phone, Mail, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddRegistrationScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

interface Player {
  id: string;
  name: string;
  role: 'batsman' | 'bowler' | 'allrounder' | 'wicketkeeper' | '';
}

export default function AdminAddRegistrationScreen({ navigate, event }: AdminAddRegistrationScreenProps) {
  const [formData, setFormData] = useState({
    teamName: '',
    teamLogo: '',
    captainName: '',
    mobile: '',
    email: '',
  });

  const [players, setPlayers] = useState<Player[]>([
    { id: '1', name: '', role: '' },
  ]);

  const logoOptions = ['⚔️', '🔥', '🛡️', '⚡', '👑', '🐯', '🐆', '🦁', '🏆', '💪', '🎯', '⭐'];
  const playerRoles = [
    { id: 'batsman', label: 'Batsman', icon: '🏏' },
    { id: 'bowler', label: 'Bowler', icon: '⚾' },
    { id: 'allrounder', label: 'All-rounder', icon: '🎯' },
    { id: 'wicketkeeper', label: 'Wicketkeeper', icon: '🧤' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handlePlayerChange = (id: string, field: 'name' | 'role', value: string) => {
    setPlayers(prev => prev.map(player => 
      player.id === id ? { ...player, [field]: value } : player
    ));
  };

  const addPlayer = () => {
    const newId = (players.length + 1).toString();
    setPlayers(prev => [...prev, { id: newId, name: '', role: '' }]);
  };

  const removePlayer = (id: string) => {
    if (players.length > 1) {
      setPlayers(prev => prev.filter(player => player.id !== id));
    }
  };

  const handleSave = () => {
    // Validation
    if (!formData.teamName.trim()) {
      toast.error('Please enter team name');
      return;
    }
    if (!formData.teamLogo) {
      toast.error('Please select a team logo');
      return;
    }
    if (!formData.captainName.trim()) {
      toast.error('Please enter captain name');
      return;
    }
    if (!formData.mobile.trim()) {
      toast.error('Please enter mobile number');
      return;
    }
    if (!formData.email.trim()) {
      toast.error('Please enter email address');
      return;
    }

    // Check if at least one player is added
    const validPlayers = players.filter(p => p.name.trim() !== '');
    if (validPlayers.length === 0) {
      toast.error('Please add at least one player');
      return;
    }

    toast.success('Team registration created successfully!');
    navigate('admin-event-registrations', { event });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-event-registrations', { event })}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Add Registration</h2>
            <p className="text-[#718096] text-[12px]">{event?.name}</p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-6 pb-[100px]">
        {/* Team Details Section */}
        <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <Users className="w-4 h-4 text-[#0A6659]" />
            <h3 className="text-[#39434F] font-medium text-[14px]">Team Details</h3>
          </div>

          {/* Team Name */}
          <div className="mb-4">
            <label className="block text-[#39434F] font-medium mb-2 text-[13px]">
              Team Name *
            </label>
            <input
              type="text"
              value={formData.teamName}
              onChange={(e) => handleInputChange('teamName', e.target.value)}
              placeholder="e.g., Warriors XI"
              className="w-full px-4 py-3 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
            />
          </div>

          {/* Team Logo */}
          <div className="mb-4">
            <label className="block text-[#39434F] font-medium mb-2 text-[13px]">
              Team Logo *
            </label>
            <div className="grid grid-cols-6 gap-2">
              {logoOptions.map((logo) => (
                <button
                  key={logo}
                  onClick={() => handleInputChange('teamLogo', logo)}
                  className={`w-full aspect-square rounded-[10px] border-2 flex items-center justify-center text-[24px] transition-all ${
                    formData.teamLogo === logo
                      ? 'bg-[#E8F5F1] border-[#0A6659]'
                      : 'bg-white border-[#ECEFF2] hover:border-[#0A6659]'
                  }`}
                >
                  {logo}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Captain Details Section */}
        <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4 mb-4">
          <div className="flex items-center gap-2 mb-4">
            <User className="w-4 h-4 text-[#0A6659]" />
            <h3 className="text-[#39434F] font-medium text-[14px]">Team Captain Details</h3>
          </div>

          {/* Captain Name */}
          <div className="mb-4">
            <label className="block text-[#718096] text-[12px] mb-2">Captain Name *</label>
            <input
              type="text"
              value={formData.captainName}
              onChange={(e) => handleInputChange('captainName', e.target.value)}
              placeholder="e.g., Rohit Sharma"
              className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
            />
          </div>

          {/* Mobile */}
          <div className="mb-4">
            <label className="block text-[#718096] text-[12px] mb-2">Mobile Number *</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="tel"
                value={formData.mobile}
                onChange={(e) => handleInputChange('mobile', e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#718096] text-[12px] mb-2">Email Address *</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                placeholder="captain@team.com"
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Players Section */}
        <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4 mb-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-[#0A6659]" />
              <h3 className="text-[#39434F] font-medium text-[14px]">Team Players</h3>
            </div>
            <span className="text-[#718096] text-[12px]">{players.length} players</span>
          </div>

          <div className="space-y-3">
            {players.map((player, index) => (
              <div key={player.id} className="bg-[#F5F6F8] rounded-[10px] p-3">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-[#718096] text-[12px] font-medium">Player {index + 1}</span>
                  {players.length > 1 && (
                    <button
                      onClick={() => removePlayer(player.id)}
                      className="ml-auto w-6 h-6 flex items-center justify-center rounded-[6px] bg-[#FEF2F2] text-[#EF4444] hover:bg-[#FEE2E2] transition-colors"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </div>

                {/* Player Name */}
                <input
                  type="text"
                  value={player.name}
                  onChange={(e) => handlePlayerChange(player.id, 'name', e.target.value)}
                  placeholder="Player name"
                  className="w-full px-3 py-2 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors mb-2"
                />

                {/* Player Role */}
                <div className="grid grid-cols-2 gap-2">
                  {playerRoles.map((role) => (
                    <button
                      key={role.id}
                      onClick={() => handlePlayerChange(player.id, 'role', role.id)}
                      className={`px-3 py-2 rounded-[8px] text-[11px] font-medium transition-all flex items-center justify-center gap-1 ${
                        player.role === role.id
                          ? 'bg-[#E8F5F1] text-[#0A6659] border border-[#0A6659]'
                          : 'bg-white text-[#718096] border border-[#ECEFF2]'
                      }`}
                    >
                      <span>{role.icon}</span>
                      <span>{role.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Add Player Button */}
          <button
            onClick={addPlayer}
            className="w-full mt-3 h-[40px] bg-[#F5F6F8] border-2 border-dashed border-[#D1D5DB] text-[#718096] rounded-[10px] font-medium hover:border-[#0A6659] hover:text-[#0A6659] transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Add Player
          </button>
        </div>

        {/* Info Note */}
        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[12px] p-4">
          <p className="text-[#1E90FF] text-[12px] leading-relaxed">
            <strong>Note:</strong> This registration will be automatically approved. You can add more players later from the team details page.
          </p>
        </div>
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="flex gap-3">
          <button
            onClick={() => navigate('admin-event-registrations', { event })}
            className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
          >
            Create Registration
          </button>
        </div>
      </div>
    </div>
  );
}
