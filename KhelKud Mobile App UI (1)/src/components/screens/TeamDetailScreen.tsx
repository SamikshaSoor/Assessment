import { ArrowLeft, Trophy, TrendingUp, Users, Calendar, QrCode, Download, Share2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface TeamDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  teamId: string;
  team: any;
}

export default function TeamDetailScreen({ navigate, teamId, team }: TeamDetailScreenProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const defaultTeam = {
    id: 'team-1',
    name: 'Warriors XI',
    logo: '⚔️',
    group: 'Group A',
    rank: 1,
    points: 8,
    played: 4,
    won: 4,
    lost: 0,
    nrr: '+1.45',
    form: ['W', 'W', 'W', 'W'],
  };

  const teamData = { ...defaultTeam, ...team };

  const squad = [
    { id: 'player-1', name: 'Rohit Sharma', role: 'Batsman', matches: 4, runs: 345, average: '86.25', sr: '165.23' },
    { id: 'player-2', name: 'Shikhar Dhawan', role: 'Batsman', matches: 4, runs: 298, average: '74.50', sr: '142.35' },
    { id: 'player-3', name: 'Virat Kohli', role: 'Batsman', matches: 4, runs: 312, average: '78.00', sr: '155.76' },
    { id: 'player-4', name: 'MS Dhoni', role: 'Wicket-keeper', matches: 4, runs: 178, average: '44.50', sr: '148.33' },
    { id: 'player-5', name: 'Hardik Pandya', role: 'All-rounder', matches: 4, runs: 142, average: '35.50', sr: '168.45', wickets: 8 },
    { id: 'player-6', name: 'Ravindra Jadeja', role: 'All-rounder', matches: 4, runs: 98, average: '24.50', sr: '135.42', wickets: 10 },
    { id: 'player-7', name: 'Jasprit Bumrah', role: 'Bowler', matches: 4, wickets: 12, economy: '6.85' },
    { id: 'player-8', name: 'Yuzvendra Chahal', role: 'Bowler', matches: 4, wickets: 11, economy: '7.25' },
    { id: 'player-9', name: 'Mohammed Shami', role: 'Bowler', matches: 4, wickets: 9, economy: '7.50' },
    { id: 'player-10', name: 'Kuldeep Yadav', role: 'Bowler', matches: 4, wickets: 8, economy: '6.95' },
    { id: 'player-11', name: 'Bhuvneshwar Kumar', role: 'Bowler', matches: 4, wickets: 7, economy: '7.10' },
  ];

  const upcomingMatches = [
    {
      id: 'match-1',
      opponent: { name: 'Challengers', logo: '🔥', id: 'team-2' },
      date: 'Dec 20, 2024',
      time: '2:00 PM',
      venue: 'Ground A',
    },
    {
      id: 'match-5',
      opponent: { name: 'Tigers', logo: '🐯', id: 'team-3' },
      date: 'Dec 22, 2024',
      time: '6:00 PM',
      venue: 'Ground B',
    },
  ];

  const completedMatches = [
    {
      id: 'match-3',
      opponent: { name: 'Strikers', logo: '⚡', id: 'team-7' },
      result: 'Won by 13 runs',
      teamScore: '185/6',
      opponentScore: '172/9',
      date: 'Dec 18, 2024',
    },
    {
      id: 'match-6',
      opponent: { name: 'Lions', logo: '🦁', id: 'team-4' },
      result: 'Won by 7 wickets',
      teamScore: '156/3',
      opponentScore: '152/8',
      date: 'Dec 16, 2024',
    },
    {
      id: 'match-7',
      opponent: { name: 'Panthers', logo: '🐆', id: 'team-8' },
      result: 'Won by 45 runs',
      teamScore: '198/5',
      opponentScore: '153/10',
      date: 'Dec 14, 2024',
    },
  ];

  const teamStats = {
    totalRuns: 1873,
    totalWickets: 65,
    highestScore: '198/5',
    lowestScore: '156/3',
    winPercentage: '100%',
    averageScore: '178.5',
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'squad', label: 'Squad' },
    { id: 'matches', label: 'Matches' },
    { id: 'stats', label: 'Stats' },
  ];

  const qrCodeRef = useRef<HTMLCanvasElement>(null);
  const teamQRData = `TEAM-${teamData.id}-${teamData.name}`;

  // Generate QR Code
  const generateQRCode = (data: string) => {
    const canvas = qrCodeRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 180;
    const qrSize = 25;
    const moduleSize = size / qrSize;

    canvas.width = size;
    canvas.height = size;
    
    // White background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Generate pattern based on data
    ctx.fillStyle = '#000000';
    const seed = data.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    for (let i = 0; i < qrSize; i++) {
      for (let j = 0; j < qrSize; j++) {
        const value = ((seed * (i + 1) * (j + 1)) % 3);
        if (value === 0) {
          ctx.fillRect(j * moduleSize, i * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    // Add corner squares
    const cornerSize = moduleSize * 7;
    
    // Top-left
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(moduleSize, moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(moduleSize * 2, moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);

    // Top-right
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cornerSize, 0, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(size - cornerSize + moduleSize, moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cornerSize + moduleSize * 2, moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);

    // Bottom-left
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, size - cornerSize, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(moduleSize, size - cornerSize + moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(moduleSize * 2, size - cornerSize + moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);
  };

  useEffect(() => {
    generateQRCode(teamQRData);
  }, [teamQRData]);

  const downloadQRCode = () => {
    const canvas = qrCodeRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `${teamData.name}-QR.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const shareQRCode = () => {
    alert('QR Code sharing functionality would be implemented here!');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('registered-event-detail')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F] flex-1">Team Details</h2>
        </div>
      </div>

      {/* Team Header */}
      <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] px-[18px] py-6 text-white">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-[64px] h-[64px] bg-white rounded-full flex items-center justify-center text-[36px]">
            {teamData.logo}
          </div>
          <div className="flex-1">
            <h1 className="text-[22px] font-bold mb-1">{teamData.name}</h1>
            <div className="text-[13px] text-white/80">{teamData.group}</div>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-3">
          <div className="text-center">
            <div className="text-[20px] font-bold">#{teamData.rank}</div>
            <div className="text-[11px] text-white/80">Rank</div>
          </div>
          <div className="text-center border-l border-white/20">
            <div className="text-[20px] font-bold">{teamData.points}</div>
            <div className="text-[11px] text-white/80">Points</div>
          </div>
          <div className="text-center border-l border-white/20">
            <div className="text-[20px] font-bold">{teamData.won}/{teamData.played}</div>
            <div className="text-[11px] text-white/80">W/P</div>
          </div>
          <div className="text-center border-l border-white/20">
            <div className="text-[20px] font-bold">{teamData.nrr}</div>
            <div className="text-[11px] text-white/80">NRR</div>
          </div>
        </div>

        {/* Recent Form */}
        <div className="mt-4 pt-4 border-t border-white/20">
          <div className="text-[12px] text-white/80 mb-2">Recent Form</div>
          <div className="flex gap-2">
            {teamData.form.map((result: string, idx: number) => (
              <div
                key={idx}
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[12px] font-semibold ${
                  result === 'W' ? 'bg-[#0A6659] text-white' :
                  result === 'L' ? 'bg-[#FF4444] text-white' :
                  'bg-[#718096] text-white'
                }`}
              >
                {result}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-0 bg-white border-b border-[#ECEFF2] z-10 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="flex px-[18px] gap-1 min-w-max">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-[14px] font-medium whitespace-nowrap border-b-2 transition-colors ${
                activeTab === tab.id
                  ? 'text-[#0A6659] border-[#0A6659]'
                  : 'text-[#718096] border-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-[18px] pt-4 pb-[100px]">
        
        {/* OVERVIEW TAB */}
        {activeTab === 'overview' && (
          <div className="space-y-4">
            {/* Team QR Code - Prominent Display */}
            <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 text-white border-2 border-[#0A6659]">
              <div className="flex items-center gap-2 mb-4">
                <QrCode className="w-6 h-6" />
                <h3 className="font-semibold text-[18px]">Team Access QR Code</h3>
              </div>
              
              <div className="bg-white rounded-[12px] p-4 mb-4">
                <canvas
                  ref={qrCodeRef}
                  className="w-full h-auto mx-auto"
                  style={{ maxWidth: '180px', display: 'block' }}
                />
                <div className="mt-3 text-center">
                  <div className="text-[11px] text-[#718096] mb-1">Team ID</div>
                  <div className="text-[#39434F] font-bold text-[14px] tracking-wider">{teamData.id.toUpperCase()}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 mb-3">
                <button
                  onClick={downloadQRCode}
                  className="h-[40px] bg-white/20 backdrop-blur-sm text-white rounded-[10px] font-medium text-[13px] flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button
                  onClick={shareQRCode}
                  className="h-[40px] bg-white/20 backdrop-blur-sm text-white rounded-[10px] font-medium text-[13px] flex items-center justify-center gap-2 hover:bg-white/30 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </button>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-[10px] p-3">
                <p className="text-[12px] text-white/90 text-center">
                  Show this QR code for lodging check-in, transport boarding, and facility entry throughout the tournament.
                </p>
              </div>
            </div>

            {/* Team Performance */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
                <Trophy className="w-5 h-5 text-[#0A6659]" />
                Team Performance
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-[11px] text-[#718096] mb-1">Matches Played</div>
                  <div className="text-[20px] font-semibold text-[#39434F]">{teamData.played}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#718096] mb-1">Matches Won</div>
                  <div className="text-[20px] font-semibold text-[#0A6659]">{teamData.won}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#718096] mb-1">Matches Lost</div>
                  <div className="text-[20px] font-semibold text-[#FF4444]">{teamData.lost}</div>
                </div>
                <div>
                  <div className="text-[11px] text-[#718096] mb-1">Win Rate</div>
                  <div className="text-[20px] font-semibold text-[#0A6659]">{teamStats.winPercentage}</div>
                </div>
              </div>
            </div>

            {/* Top Performers */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Top Performers</h3>
              
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
                  <div>
                    <div className="text-[11px] text-[#718096] mb-1">Leading Run Scorer</div>
                    <button
                      onClick={() => navigate('player-detail', { playerId: squad[0].id, player: squad[0] })}
                      className="font-semibold text-[#39434F] hover:text-[#0A6659]"
                    >
                      {squad[0].name}
                    </button>
                    <div className="text-[13px] text-[#0A6659]">{squad[0].runs} runs</div>
                  </div>
                  <Trophy className="w-6 h-6 text-[#FF8A00]" />
                </div>

                <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
                  <div>
                    <div className="text-[11px] text-[#718096] mb-1">Leading Wicket Taker</div>
                    <button
                      onClick={() => navigate('player-detail', { playerId: squad[6].id, player: squad[6] })}
                      className="font-semibold text-[#39434F] hover:text-[#0A6659]"
                    >
                      {squad[6].name}
                    </button>
                    <div className="text-[13px] text-[#0A6659]">{squad[6].wickets} wickets</div>
                  </div>
                  <Trophy className="w-6 h-6 text-[#1E90FF]" />
                </div>
              </div>
            </div>

            {/* Next Match */}
            {upcomingMatches.length > 0 && (
              <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FF8A00]" />
                  Next Match
                </h3>
                <button
                  onClick={() => navigate('match-detail', { matchId: upcomingMatches[0].id, match: upcomingMatches[0] })}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[24px]">{teamData.logo}</span>
                      <span className="font-medium text-[#39434F]">{teamData.name}</span>
                    </div>
                  </div>
                  <div className="text-center text-[12px] text-[#718096] my-2">VS</div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[24px]">{upcomingMatches[0].opponent.logo}</span>
                      <span className="font-medium text-[#39434F]">{upcomingMatches[0].opponent.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] text-[13px] text-[#718096]">
                    <span>{upcomingMatches[0].date} • {upcomingMatches[0].time}</span>
                    <span>{upcomingMatches[0].venue}</span>
                  </div>
                </button>
              </div>
            )}
          </div>
        )}

        {/* SQUAD TAB */}
        {activeTab === 'squad' && (
          <div className="space-y-3">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[#39434F] flex items-center gap-2">
                <Users className="w-5 h-5 text-[#0A6659]" />
                Team Squad
              </h3>
              <span className="text-[13px] text-[#718096]">{squad.length} Players</span>
            </div>

            {squad.map((player, idx) => (
              <button
                key={player.id}
                onClick={() => navigate('player-detail', { playerId: player.id, player })}
                className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] text-left hover:border-[#0A6659] transition-colors"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-white font-semibold">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-[#39434F]">{player.name}</div>
                    <div className="text-[12px] text-[#718096]">{player.role}</div>
                  </div>
                </div>
                <div className="flex gap-4 text-[12px] pt-3 border-t border-[#ECEFF2]">
                  <div>
                    <div className="text-[#718096]">Matches</div>
                    <div className="font-semibold text-[#39434F]">{player.matches}</div>
                  </div>
                  {player.runs !== undefined && (
                    <>
                      <div className="border-l border-[#ECEFF2] pl-4">
                        <div className="text-[#718096]">Runs</div>
                        <div className="font-semibold text-[#39434F]">{player.runs}</div>
                      </div>
                      <div className="border-l border-[#ECEFF2] pl-4">
                        <div className="text-[#718096]">Avg</div>
                        <div className="font-semibold text-[#39434F]">{player.average}</div>
                      </div>
                      <div className="border-l border-[#ECEFF2] pl-4">
                        <div className="text-[#718096]">SR</div>
                        <div className="font-semibold text-[#39434F]">{player.sr}</div>
                      </div>
                    </>
                  )}
                  {player.wickets !== undefined && !player.runs && (
                    <>
                      <div className="border-l border-[#ECEFF2] pl-4">
                        <div className="text-[#718096]">Wickets</div>
                        <div className="font-semibold text-[#39434F]">{player.wickets}</div>
                      </div>
                      <div className="border-l border-[#ECEFF2] pl-4">
                        <div className="text-[#718096]">Economy</div>
                        <div className="font-semibold text-[#39434F]">{player.economy}</div>
                      </div>
                    </>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* MATCHES TAB */}
        {activeTab === 'matches' && (
          <div className="space-y-4">
            {/* Upcoming */}
            {upcomingMatches.length > 0 && (
              <div>
                <h3 className="text-[#39434F] mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FF8A00]" />
                  Upcoming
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
                          <span className="text-[20px]">{teamData.logo}</span>
                          <span className="font-medium text-[#39434F]">{teamData.name}</span>
                        </div>
                      </div>
                      <div className="text-center text-[11px] text-[#718096] my-2">VS</div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[20px]">{match.opponent.logo}</span>
                          <span className="font-medium text-[#39434F]">{match.opponent.name}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] text-[12px] text-[#718096]">
                        <span>{match.date} • {match.time}</span>
                        <span>{match.venue}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Completed */}
            {completedMatches.length > 0 && (
              <div>
                <h3 className="text-[#39434F] mb-3 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#0A6659]" />
                  Completed
                </h3>
                <div className="space-y-3">
                  {completedMatches.map(match => (
                    <button
                      key={match.id}
                      onClick={() => navigate('match-detail', { matchId: match.id, match })}
                      className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] text-left hover:border-[#0A6659] transition-colors"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <span className="text-[18px]">{teamData.logo}</span>
                          <div>
                            <div className="font-medium text-[#39434F]">{teamData.name}</div>
                            <div className="text-[12px] text-[#718096]">{match.teamScore}</div>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <span className="text-[18px]">{match.opponent.logo}</span>
                          <div>
                            <div className="font-medium text-[#39434F]">{match.opponent.name}</div>
                            <div className="text-[12px] text-[#718096]">{match.opponentScore}</div>
                          </div>
                        </div>
                      </div>
                      <div className="pt-3 border-t border-[#ECEFF2]">
                        <div className="text-[13px] font-medium text-[#0A6659] mb-1">{match.result}</div>
                        <div className="text-[11px] text-[#718096]">{match.date}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* STATS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#0A6659]" />
                Team Statistics
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Total Runs Scored</span>
                  <span className="font-semibold text-[#39434F]">{teamStats.totalRuns}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Total Wickets Taken</span>
                  <span className="font-semibold text-[#39434F]">{teamStats.totalWickets}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Highest Score</span>
                  <span className="font-semibold text-[#0A6659]">{teamStats.highestScore}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Lowest Score</span>
                  <span className="font-semibold text-[#39434F]">{teamStats.lowestScore}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Average Score</span>
                  <span className="font-semibold text-[#39434F]">{teamStats.averageScore}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#718096]">Win Percentage</span>
                  <span className="font-semibold text-[#0A6659]">{teamStats.winPercentage}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}