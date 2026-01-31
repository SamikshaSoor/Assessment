import { ArrowLeft, Trophy, TrendingUp } from 'lucide-react';

interface GroupDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  groupId: string;
  group: any;
}

export default function GroupDetailScreen({ navigate, groupId, group }: GroupDetailScreenProps) {
  const defaultGroup = {
    id: 'group-a',
    name: 'Group A',
    teams: 8,
  };

  const groupData = { ...defaultGroup, ...group };

  const pointsTable = [
    { rank: 1, team: 'Warriors XI', teamId: 'team-1', logo: '⚔️', played: 4, won: 4, lost: 0, points: 8, nrr: '+1.45' },
    { rank: 2, team: 'Knights', teamId: 'team-5', logo: '🛡️', played: 4, won: 3, lost: 1, points: 6, nrr: '+0.85' },
    { rank: 3, team: 'Royals', teamId: 'team-6', logo: '👑', played: 4, won: 3, lost: 1, points: 6, nrr: '+0.62' },
    { rank: 4, team: 'Challengers', teamId: 'team-2', logo: '🔥', played: 4, won: 2, lost: 2, points: 4, nrr: '+0.35' },
    { rank: 5, team: 'Tigers', teamId: 'team-3', logo: '🐯', played: 4, won: 2, lost: 2, points: 4, nrr: '-0.15' },
    { rank: 6, team: 'Lions', teamId: 'team-4', logo: '🦁', played: 4, won: 1, lost: 3, points: 2, nrr: '-0.55' },
    { rank: 7, team: 'Strikers', teamId: 'team-7', logo: '⚡', played: 4, won: 1, lost: 3, points: 2, nrr: '-0.85' },
    { rank: 8, team: 'Panthers', teamId: 'team-8', logo: '🐆', played: 4, won: 0, lost: 4, points: 0, nrr: '-1.25' },
  ];

  const groupMatches = [
    {
      id: 'match-1',
      teamA: { name: 'Warriors XI', logo: '⚔️', score: '185/6', id: 'team-1' },
      teamB: { name: 'Strikers', logo: '⚡', score: '172/9', id: 'team-7' },
      winner: 'Warriors XI',
      date: 'Dec 18, 2024',
      status: 'completed',
    },
    {
      id: 'match-2',
      teamA: { name: 'Knights', logo: '🛡️', score: '165/5', id: 'team-5' },
      teamB: { name: 'Challengers', logo: '🔥', score: '162/8', id: 'team-2' },
      winner: 'Knights',
      date: 'Dec 18, 2024',
      status: 'completed',
    },
    {
      id: 'match-3',
      teamA: { name: 'Royals', logo: '👑', id: 'team-6' },
      teamB: { name: 'Tigers', logo: '🐯', id: 'team-3' },
      date: 'Dec 20, 2024',
      time: '2:00 PM',
      status: 'upcoming',
    },
    {
      id: 'match-4',
      teamA: { name: 'Lions', logo: '🦁', id: 'team-4' },
      teamB: { name: 'Panthers', logo: '🐆', id: 'team-8' },
      date: 'Dec 20, 2024',
      time: '6:00 PM',
      status: 'upcoming',
    },
  ];

  const topPerformers = [
    { 
      playerId: 'player-1',
      player: 'Rohit Sharma', 
      team: 'Warriors XI', 
      teamLogo: '⚔️',
      stat: 'Most Runs', 
      value: '345 runs',
      teamId: 'team-1',
    },
    { 
      playerId: 'player-2',
      player: 'Jasprit Bumrah', 
      team: 'Knights', 
      teamLogo: '🛡️',
      stat: 'Most Wickets', 
      value: '12 wickets',
      teamId: 'team-5',
    },
    { 
      playerId: 'player-3',
      player: 'AB de Villiers', 
      team: 'Royals', 
      teamLogo: '👑',
      stat: 'Best Strike Rate', 
      value: '178.45',
      teamId: 'team-6',
    },
  ];

  const completedMatches = groupMatches.filter(m => m.status === 'completed');
  const upcomingMatches = groupMatches.filter(m => m.status === 'upcoming');

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('registered-event-detail')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F] flex-1">{groupData.name}</h2>
        </div>
      </div>

      {/* Group Header */}
      <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] px-[18px] py-5 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-[24px] font-bold mb-1">{groupData.name}</h1>
            <div className="text-[13px] text-white/80">{groupData.teams} teams competing</div>
          </div>
          <div className="text-[48px]">🏆</div>
        </div>
      </div>

      <div className="px-[18px] pt-4 pb-[100px]">
        
        {/* Points Table */}
        <div className="bg-white rounded-[16px] border border-[#ECEFF2] overflow-hidden mb-4">
          <div className="bg-[#F5F6F8] px-4 py-3 border-b border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#0A6659]" />
              Points Table
            </h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F5F6F8] border-b border-[#ECEFF2]">
                  <th className="text-left px-3 py-3 text-[11px] text-[#718096] font-medium">#</th>
                  <th className="text-left px-3 py-3 text-[11px] text-[#718096] font-medium">Team</th>
                  <th className="text-center px-2 py-3 text-[11px] text-[#718096] font-medium">P</th>
                  <th className="text-center px-2 py-3 text-[11px] text-[#718096] font-medium">W</th>
                  <th className="text-center px-2 py-3 text-[11px] text-[#718096] font-medium">L</th>
                  <th className="text-center px-2 py-3 text-[11px] text-[#718096] font-medium">Pts</th>
                  <th className="text-center px-2 py-3 text-[11px] text-[#718096] font-medium">NRR</th>
                </tr>
              </thead>
              <tbody>
                {pointsTable.map((row, idx) => (
                  <tr
                    key={row.teamId}
                    onClick={() => navigate('team-detail', { teamId: row.teamId, team: row })}
                    className={`border-b border-[#ECEFF2] cursor-pointer hover:bg-[#F5F6F8] transition-colors ${
                      idx < 4 ? 'bg-[#E6F4F1]/30' : ''
                    }`}
                  >
                    <td className="px-3 py-3">
                      <div className={`text-[13px] font-medium ${
                        idx < 4 ? 'text-[#0A6659]' : 'text-[#718096]'
                      }`}>
                        {row.rank}
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-2">
                        <span className="text-[16px]">{row.logo}</span>
                        <span className="text-[13px] font-medium text-[#39434F]">{row.team}</span>
                      </div>
                    </td>
                    <td className="text-center px-2 py-3 text-[13px] text-[#39434F]">{row.played}</td>
                    <td className="text-center px-2 py-3 text-[13px] text-[#39434F]">{row.won}</td>
                    <td className="text-center px-2 py-3 text-[13px] text-[#39434F]">{row.lost}</td>
                    <td className="text-center px-2 py-3 text-[13px] font-semibold text-[#0A6659]">{row.points}</td>
                    <td className="text-center px-2 py-3 text-[12px] text-[#718096]">{row.nrr}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-4 py-3 bg-[#E6F4F1] border-t border-[#0A6659]/20">
            <div className="text-[11px] text-[#0A6659]">
              ✓ Top 4 teams qualify for knockout stage
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#0A6659]" />
            Top Performers
          </h3>

          <div className="space-y-3">
            {topPerformers.map((performer, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[12px]">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-white font-bold text-[14px]">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="text-[11px] text-[#718096] mb-1">{performer.stat}</div>
                  <button
                    onClick={() => navigate('player-detail', { playerId: performer.playerId, player: performer })}
                    className="font-semibold text-[#39434F] hover:text-[#0A6659]"
                  >
                    {performer.player}
                  </button>
                  <button
                    onClick={() => navigate('team-detail', { teamId: performer.teamId, team: { id: performer.teamId, name: performer.team } })}
                    className="flex items-center gap-1 text-[12px] text-[#718096] hover:text-[#0A6659]"
                  >
                    <span>{performer.teamLogo}</span>
                    <span>{performer.team}</span>
                  </button>
                </div>
                <div className="text-[14px] font-bold text-[#0A6659]">{performer.value}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Group Matches */}
        <div className="space-y-4">
          
          {/* Upcoming Matches */}
          {upcomingMatches.length > 0 && (
            <div>
              <h3 className="text-[#39434F] mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FF8A00] rounded-full" />
                Upcoming Matches
              </h3>
              <div className="space-y-3">
                {upcomingMatches.map(match => (
                  <button
                    key={match.id}
                    onClick={() => navigate('match-detail', { matchId: match.id, match })}
                    className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] text-left hover:border-[#0A6659] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[24px]">{match.teamA.logo}</span>
                        <span className="font-medium text-[#39434F]">{match.teamA.name}</span>
                      </div>
                    </div>
                    <div className="text-center text-[12px] text-[#718096] my-2">VS</div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <span className="text-[24px]">{match.teamB.logo}</span>
                        <span className="font-medium text-[#39434F]">{match.teamB.name}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] text-[12px]">
                      <span className="text-[#718096]">{match.date} • {match.time}</span>
                      <span className="px-2 py-1 bg-[#FF8A00] text-white rounded-[6px] text-[11px] font-semibold">Upcoming</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Completed Matches */}
          {completedMatches.length > 0 && (
            <div>
              <h3 className="text-[#39434F] mb-3 flex items-center gap-2">
                <div className="w-3 h-3 bg-[#0A6659] rounded-full" />
                Completed Matches
              </h3>
              <div className="space-y-3">
                {completedMatches.map(match => (
                  <button
                    key={match.id}
                    onClick={() => navigate('match-detail', { matchId: match.id, match })}
                    className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] text-left hover:border-[#0A6659] transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-[20px]">{match.teamA.logo}</span>
                        <div className="flex-1">
                          <div className="font-medium text-[#39434F]">{match.teamA.name}</div>
                          <div className="text-[12px] text-[#718096]">{match.teamA.score}</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3 flex-1">
                        <span className="text-[20px]">{match.teamB.logo}</span>
                        <div className="flex-1">
                          <div className="font-medium text-[#39434F]">{match.teamB.name}</div>
                          <div className="text-[12px] text-[#718096]">{match.teamB.score}</div>
                        </div>
                      </div>
                    </div>
                    <div className="pt-3 border-t border-[#ECEFF2] flex items-center justify-between">
                      <div className="text-[13px] text-[#0A6659] font-medium">{match.winner} won</div>
                      <div className="text-[11px] text-[#718096]">{match.date}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
