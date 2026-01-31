import { ArrowLeft, Trophy, TrendingUp, Target, Activity } from 'lucide-react';

interface PlayerDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  playerId: string;
  player: any;
}

export default function PlayerDetailScreen({ navigate, playerId, player }: PlayerDetailScreenProps) {
  const defaultPlayer = {
    id: 'player-1',
    name: 'Rohit Sharma',
    team: 'Warriors XI',
    teamLogo: '⚔️',
    teamId: 'team-1',
    role: 'Batsman',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm off-break',
    jerseyNumber: '45',
  };

  const playerData = { ...defaultPlayer, ...player };

  const tournamentStats = {
    matches: 4,
    innings: 4,
    runs: 345,
    average: '86.25',
    strikeRate: '165.23',
    highScore: '98*',
    fifties: 3,
    hundreds: 0,
    fours: 38,
    sixes: 18,
    catches: 3,
    wickets: 0,
    economy: '-',
  };

  const matchByMatchPerformance = [
    {
      matchId: 'match-1',
      opponent: 'Strikers',
      opponentLogo: '⚡',
      date: 'Dec 18, 2024',
      runs: 78,
      balls: 45,
      fours: 8,
      sixes: 4,
      sr: '173.33',
      result: 'Won',
    },
    {
      matchId: 'match-2',
      opponent: 'Lions',
      opponentLogo: '🦁',
      date: 'Dec 16, 2024',
      runs: 92,
      balls: 58,
      fours: 10,
      sixes: 4,
      sr: '158.62',
      result: 'Won',
    },
    {
      matchId: 'match-3',
      opponent: 'Panthers',
      opponentLogo: '🐆',
      date: 'Dec 14, 2024',
      runs: 98,
      balls: 52,
      fours: 12,
      sixes: 5,
      sr: '188.46',
      result: 'Won',
      badge: 'Player of Match',
    },
    {
      matchId: 'match-4',
      opponent: 'Tigers',
      opponentLogo: '🐯',
      date: 'Dec 12, 2024',
      runs: 77,
      balls: 48,
      fours: 8,
      sixes: 5,
      sr: '160.42',
      result: 'Won',
    },
  ];

  const milestones = [
    { achievement: 'Most runs in tournament', value: '345 runs', icon: Trophy, color: 'text-[#FF8A00]' },
    { achievement: 'Highest Strike Rate', value: '165.23', icon: TrendingUp, color: 'text-[#0A6659]' },
    { achievement: 'Most Boundaries', value: '56 (38x4, 18x6)', icon: Target, color: 'text-[#1E90FF]' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('registered-event-detail')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F] flex-1">Player Profile</h2>
        </div>
      </div>

      {/* Player Header */}
      <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] px-[18px] py-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-[72px] h-[72px] bg-white rounded-full flex items-center justify-center">
            <div className="text-[28px] font-bold text-[#0A6659]">{playerData.jerseyNumber}</div>
          </div>
          <div className="flex-1">
            <h1 className="text-[24px] font-bold mb-1">{playerData.name}</h1>
            <button
              onClick={() => navigate('team-detail', { teamId: playerData.teamId, team: { id: playerData.teamId, name: playerData.team } })}
              className="flex items-center gap-2 text-[13px] text-white/90 hover:text-white"
            >
              <span className="text-[16px]">{playerData.teamLogo}</span>
              <span>{playerData.team}</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/20">
          <div>
            <div className="text-[11px] text-white/80 mb-1">Role</div>
            <div className="font-semibold">{playerData.role}</div>
          </div>
          <div>
            <div className="text-[11px] text-white/80 mb-1">Batting Style</div>
            <div className="font-semibold text-[13px]">{playerData.battingStyle}</div>
          </div>
        </div>
      </div>

      <div className="px-[18px] pt-4 pb-[100px]">
        {/* Tournament Statistics */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#0A6659]" />
            Tournament Statistics
          </h3>

          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="text-center">
              <div className="text-[24px] font-bold text-[#0A6659]">{tournamentStats.matches}</div>
              <div className="text-[11px] text-[#718096] mt-1">Matches</div>
            </div>
            <div className="text-center border-l border-r border-[#ECEFF2]">
              <div className="text-[24px] font-bold text-[#0A6659]">{tournamentStats.runs}</div>
              <div className="text-[11px] text-[#718096] mt-1">Runs</div>
            </div>
            <div className="text-center">
              <div className="text-[24px] font-bold text-[#0A6659]">{tournamentStats.average}</div>
              <div className="text-[11px] text-[#718096] mt-1">Average</div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-[#ECEFF2]">
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#718096]">Strike Rate</span>
              <span className="text-[14px] font-semibold text-[#39434F]">{tournamentStats.strikeRate}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#718096]">Highest Score</span>
              <span className="text-[14px] font-semibold text-[#39434F]">{tournamentStats.highScore}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#718096]">50s / 100s</span>
              <span className="text-[14px] font-semibold text-[#39434F]">{tournamentStats.fifties} / {tournamentStats.hundreds}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#718096]">Boundaries</span>
              <span className="text-[14px] font-semibold text-[#39434F]">{tournamentStats.fours} Fours • {tournamentStats.sixes} Sixes</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[13px] text-[#718096]">Catches</span>
              <span className="text-[14px] font-semibold text-[#39434F]">{tournamentStats.catches}</span>
            </div>
          </div>
        </div>

        {/* Milestones & Achievements */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#FF8A00]" />
            Achievements
          </h3>

          <div className="space-y-3">
            {milestones.map((milestone, idx) => {
              const Icon = milestone.icon;
              return (
                <div key={idx} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[12px]">
                  <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center ${milestone.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <div className="text-[13px] text-[#718096]">{milestone.achievement}</div>
                    <div className="font-semibold text-[#39434F]">{milestone.value}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Match-by-Match Performance */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#0A6659]" />
            Match-by-Match Performance
          </h3>

          <div className="space-y-3">
            {matchByMatchPerformance.map((match, idx) => (
              <button
                key={idx}
                onClick={() => navigate('match-detail', { matchId: match.matchId, match })}
                className="w-full p-4 bg-[#F5F6F8] rounded-[12px] text-left hover:bg-[#ECEFF2] transition-colors"
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[20px]">{match.opponentLogo}</span>
                    <div>
                      <div className="font-medium text-[#39434F]">vs {match.opponent}</div>
                      <div className="text-[11px] text-[#718096]">{match.date}</div>
                    </div>
                  </div>
                  {match.badge && (
                    <div className="bg-[#FF8A00] text-white px-2 py-1 rounded-[6px] text-[10px] font-semibold">
                      {match.badge}
                    </div>
                  )}
                </div>

                <div className="grid grid-cols-5 gap-2 text-center">
                  <div>
                    <div className="text-[18px] font-bold text-[#0A6659]">{match.runs}</div>
                    <div className="text-[10px] text-[#718096]">Runs</div>
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-[#39434F]">{match.balls}</div>
                    <div className="text-[10px] text-[#718096]">Balls</div>
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-[#39434F]">{match.fours}</div>
                    <div className="text-[10px] text-[#718096]">4s</div>
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-[#39434F]">{match.sixes}</div>
                    <div className="text-[10px] text-[#718096]">6s</div>
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-[#39434F]">{match.sr}</div>
                    <div className="text-[10px] text-[#718096]">SR</div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-white/50">
                  <div className={`text-[12px] font-medium ${
                    match.result === 'Won' ? 'text-[#0A6659]' : 'text-[#FF4444]'
                  }`}>
                    Match {match.result}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Performance Graph Placeholder */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4">Performance Trend</h3>
          
          <div className="h-[180px] flex items-end justify-between gap-2">
            {matchByMatchPerformance.map((match, idx) => {
              const maxRuns = Math.max(...matchByMatchPerformance.map(m => m.runs));
              const height = (match.runs / maxRuns) * 100;
              
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full bg-gradient-to-t from-[#0A6659] to-[#1E90FF] rounded-t-[4px] relative" style={{ height: `${height}%` }}>
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[11px] font-semibold text-[#39434F] whitespace-nowrap">
                      {match.runs}
                    </div>
                  </div>
                  <div className="text-[10px] text-[#718096] text-center">
                    M{idx + 1}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-[#ECEFF2] text-center">
            <div className="text-[12px] text-[#718096]">
              Average: <span className="font-semibold text-[#0A6659]">{tournamentStats.average}</span> runs per match
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
