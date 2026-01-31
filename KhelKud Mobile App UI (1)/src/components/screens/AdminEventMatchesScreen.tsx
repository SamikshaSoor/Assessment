import { ArrowLeft, Plus, Calendar, MapPin, ChevronRight, Play, CheckCircle } from 'lucide-react';
import { useState } from 'react';

interface AdminEventMatchesScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventMatchesScreen({ navigate, event }: AdminEventMatchesScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', count: 32 },
    { id: 'upcoming', label: 'Upcoming', count: 18 },
    { id: 'live', label: 'Live', count: 2 },
    { id: 'completed', label: 'Completed', count: 12 },
  ];

  const matches = [
    {
      id: 'match-001',
      teamA: { name: 'Warriors XI', logo: '⚔️', score: '145/4', overs: '16.3', id: 'team-1' },
      teamB: { name: 'Knights', logo: '🛡️', score: '128/8', overs: '20.0', id: 'team-2' },
      date: 'Dec 20, 2024',
      time: '2:00 PM',
      venue: 'Ground A',
      status: 'live',
    },
    {
      id: 'match-002',
      teamA: { name: 'Challengers', logo: '🔥', id: 'team-3' },
      teamB: { name: 'Strikers', logo: '⚡', id: 'team-4' },
      date: 'Dec 20, 2024',
      time: '6:00 PM',
      venue: 'Ground B',
      status: 'upcoming',
    },
    {
      id: 'match-003',
      teamA: { name: 'Royals', logo: '👑', score: '185/6', id: 'team-5' },
      teamB: { name: 'Tigers', logo: '🐯', score: '172/9', id: 'team-6' },
      winner: 'Royals',
      date: 'Dec 18, 2024',
      time: '2:00 PM',
      venue: 'Ground A',
      status: 'completed',
    },
    {
      id: 'match-004',
      teamA: { name: 'Panthers', logo: '🐆', id: 'team-7' },
      teamB: { name: 'Lions', logo: '🦁', id: 'team-8' },
      date: 'Dec 21, 2024',
      time: '10:00 AM',
      venue: 'Ground C',
      status: 'upcoming',
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      upcoming: 'bg-[#EFF6FF] text-[#1E90FF] border-[#BFDBFE]',
      live: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
      completed: 'bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]',
    };
    return styles[status as keyof typeof styles] || styles.upcoming;
  };

  const filteredMatches = matches.filter(match => {
    if (selectedFilter === 'all') return true;
    return match.status === selectedFilter;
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
              <h2 className="text-[#39434F]">Matches</h2>
              <p className="text-[#718096] text-[12px]">{event?.name}</p>
            </div>
          </div>
          <button
            onClick={() => navigate('admin-schedule-match', { event })}
            className="h-[36px] px-4 flex items-center gap-2 bg-[#0A6659] text-white rounded-[10px] font-medium text-[13px] hover:bg-[#086650] transition-colors"
          >
            <Calendar className="w-4 h-4" />
            Schedule Match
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

      {/* Matches List */}
      <div className="px-[18px] py-4">
        {filteredMatches.length === 0 ? (
          <div className="text-center py-12">
            <Calendar className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
            <p className="text-[#718096] text-[14px]">No matches found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredMatches.map((match) => (
              <button
                key={match.id}
                onClick={() => navigate('admin-match-detail', { match, event })}
                className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
              >
                {/* Match Teams */}
                <div className="mb-3">
                  {/* Team A */}
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-[20px]">{match.teamA.logo}</span>
                      <div className="flex-1">
                        <div className="text-[#39434F] font-medium text-[14px]">{match.teamA.name}</div>
                        {match.status !== 'upcoming' && match.teamA.score && (
                          <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                            <span className="font-semibold text-[#39434F]">{match.teamA.score}</span>
                            {match.teamA.overs && <span>({match.teamA.overs} ov)</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Team B */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-[20px]">{match.teamB.logo}</span>
                      <div className="flex-1">
                        <div className="text-[#39434F] font-medium text-[14px]">{match.teamB.name}</div>
                        {match.status !== 'upcoming' && match.teamB.score && (
                          <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                            <span className="font-semibold text-[#39434F]">{match.teamB.score}</span>
                            {match.teamB.overs && <span>({match.teamB.overs} ov)</span>}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Winner */}
                {match.status === 'completed' && match.winner && (
                  <div className="bg-[#E8F5F1] rounded-[8px] px-3 py-2 mb-3">
                    <div className="flex items-center gap-2 text-[#0A6659] text-[12px] font-medium">
                      <CheckCircle className="w-3 h-3" />
                      <span>{match.winner} won</span>
                    </div>
                  </div>
                )}

                {/* Match Info */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1 text-[11px] text-[#718096]">
                      <Calendar className="w-3 h-3" />
                      <span>{match.date}</span>
                      {match.time && <span>• {match.time}</span>}
                    </div>
                    <div className="flex items-center gap-1 text-[11px] text-[#718096]">
                      <MapPin className="w-3 h-3" />
                      <span>{match.venue}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`px-2 py-1 rounded-[6px] text-[10px] font-medium border ${getStatusBadge(match.status)}`}>
                      {match.status === 'live' && <Play className="w-2 h-2 inline mr-1" />}
                      {match.status.charAt(0).toUpperCase() + match.status.slice(1)}
                    </span>
                    <ChevronRight className="w-4 h-4 text-[#D1D5DB]" />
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