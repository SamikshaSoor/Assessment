import { ArrowLeft, Play, Trophy, Users as UsersIcon, TrendingUp, MessageSquare } from 'lucide-react';
import { useState } from 'react';

interface MatchDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  matchId: string;
  match: any;
}

export default function MatchDetailScreen({ navigate, matchId, match }: MatchDetailScreenProps) {
  const [activeTab, setActiveTab] = useState('live');

  const defaultMatch = {
    id: 'match-3',
    teamA: { 
      name: 'Warriors XI', 
      logo: '⚔️', 
      score: '185/6', 
      overs: '20.0',
      id: 'team-1',
      innings: [
        { batsman: 'Rohit Sharma', runs: 78, balls: 45, fours: 8, sixes: 4, sr: '173.33', out: 'c Kohli b Bumrah' },
        { batsman: 'Shikhar Dhawan', runs: 45, balls: 32, fours: 6, sixes: 1, sr: '140.63', out: 'lbw b Chahal' },
        { batsman: 'Virat Kohli', runs: 32, balls: 25, fours: 3, sixes: 1, sr: '128.00', out: 'not out' },
        { batsman: 'MS Dhoni', runs: 18, balls: 12, fours: 1, sixes: 1, sr: '150.00', out: 'not out' },
      ],
      bowling: [
        { bowler: 'J Bumrah', overs: 4, maidens: 0, runs: 28, wickets: 2, economy: '7.00' },
        { bowler: 'Y Chahal', overs: 4, maidens: 0, runs: 35, wickets: 2, economy: '8.75' },
        { bowler: 'R Jadeja', overs: 4, maidens: 0, runs: 32, wickets: 1, economy: '8.00' },
        { bowler: 'H Pandya', overs: 4, maidens: 0, runs: 38, wickets: 1, economy: '9.50' },
      ],
      extras: { total: 12, wides: 6, noBalls: 3, byes: 2, legByes: 1 },
    },
    teamB: { 
      name: 'Strikers', 
      logo: '⚡', 
      score: '172/9', 
      overs: '20.0',
      id: 'team-7',
      innings: [
        { batsman: 'AB de Villiers', runs: 56, balls: 38, fours: 5, sixes: 3, sr: '147.37', out: 'b Shami' },
        { batsman: 'Chris Gayle', runs: 42, balls: 28, fours: 4, sixes: 3, sr: '150.00', out: 'c Dhoni b Chahal' },
        { batsman: 'Glenn Maxwell', runs: 28, balls: 22, fours: 2, sixes: 2, sr: '127.27', out: 'run out' },
        { batsman: 'Steve Smith', runs: 24, balls: 20, fours: 2, sixes: 1, sr: '120.00', out: 'c & b Jadeja' },
      ],
      bowling: [
        { bowler: 'M Shami', overs: 4, maidens: 0, runs: 35, wickets: 3, economy: '8.75' },
        { bowler: 'Y Chahal', overs: 4, maidens: 0, runs: 28, wickets: 2, economy: '7.00' },
        { bowler: 'R Jadeja', overs: 4, maidens: 1, runs: 25, wickets: 2, economy: '6.25' },
        { bowler: 'J Bumrah', overs: 4, maidens: 0, runs: 30, wickets: 2, economy: '7.50' },
      ],
      extras: { total: 8, wides: 4, noBalls: 2, byes: 1, legByes: 1 },
    },
    status: 'completed',
    winner: 'Warriors XI',
    mvp: { name: 'Rohit Sharma', stats: '78(45) - 8 fours, 4 sixes', team: 'Warriors XI', playerId: 'player-1' },
    venue: 'Ground A',
    date: 'Dec 18, 2024',
    time: '2:00 PM',
    result: 'Warriors XI won by 13 runs',
  };

  const matchData = { ...defaultMatch, ...match };

  const commentary = [
    { over: '20.0', ball: 6, text: 'Full toss, smashed for SIX! What a way to end the innings!', runs: 6, type: 'six' },
    { over: '20.0', ball: 5, text: 'Short ball, pulled away for FOUR!', runs: 4, type: 'four' },
    { over: '20.0', ball: 4, text: 'Good length delivery, defended back to the bowler', runs: 0, type: 'dot' },
    { over: '20.0', ball: 3, text: 'WICKET! Caught at long-off. Great catch!', runs: 0, type: 'wicket' },
    { over: '20.0', ball: 2, text: 'Quick single taken, good running between the wickets', runs: 1, type: 'run' },
    { over: '20.0', ball: 1, text: 'Wide down the leg side', runs: 1, type: 'wide' },
    { over: '19.6', ball: 6, text: 'Yorker length, dug out for a single', runs: 1, type: 'run' },
    { over: '19.5', ball: 5, text: 'Full and wide, driven through covers for FOUR!', runs: 4, type: 'four' },
    { over: '19.4', ball: 4, text: 'Short of length, pulled for a couple', runs: 2, type: 'run' },
    { over: '19.3', ball: 3, text: 'Good length, blocked defensively', runs: 0, type: 'dot' },
  ];

  const matchStats = [
    { label: 'Boundaries', teamA: '42 (8x4, 4x6)', teamB: '35 (7x4, 3x6)' },
    { label: 'Dot Balls', teamA: '45', teamB: '52' },
    { label: 'Run Rate', teamA: '9.25', teamB: '8.60' },
    { label: 'Extras', teamA: '12', teamB: '8' },
  ];

  const tabs = [
    ...(matchData.status === 'live' ? [{ id: 'live', label: 'Live', icon: Play }] : []),
    { id: 'scorecard', label: 'Scorecard', icon: TrendingUp },
    { id: 'commentary', label: 'Commentary', icon: MessageSquare },
    { id: 'lineups', label: 'Lineups', icon: UsersIcon },
    { id: 'stats', label: 'Stats', icon: Trophy },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('registered-event-detail')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">Match Details</h2>
            <p className="text-[#718096] text-[13px]">{matchData.date} • {matchData.venue}</p>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-[12px] font-semibold ${
            matchData.status === 'live' 
              ? 'bg-[#FF4444] text-white animate-pulse' 
              : matchData.status === 'upcoming'
              ? 'bg-[#FF8A00] text-white'
              : 'bg-[#0A6659] text-white'
          }`}>
            {matchData.status === 'live' ? 'LIVE' : matchData.status === 'upcoming' ? 'UPCOMING' : 'COMPLETED'}
          </div>
        </div>
      </div>

      {/* Match Header */}
      <div className="bg-white px-[18px] py-5 border-b border-[#ECEFF2]">
        {/* Team A */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('team-detail', { teamId: matchData.teamA.id, team: matchData.teamA })}
            className="flex items-center gap-3 flex-1"
          >
            <span className="text-[32px]">{matchData.teamA.logo}</span>
            <div className="text-left">
              <div className="font-semibold text-[16px] text-[#39434F]">{matchData.teamA.name}</div>
              {matchData.status !== 'upcoming' && (
                <>
                  <div className="text-[20px] font-bold text-[#39434F]">{matchData.teamA.score}</div>
                  <div className="text-[12px] text-[#718096]">({matchData.teamA.overs} overs)</div>
                </>
              )}
            </div>
          </button>
        </div>

        {/* Team B */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('team-detail', { teamId: matchData.teamB.id, team: matchData.teamB })}
            className="flex items-center gap-3 flex-1"
          >
            <span className="text-[32px]">{matchData.teamB.logo}</span>
            <div className="text-left">
              <div className="font-semibold text-[16px] text-[#39434F]">{matchData.teamB.name}</div>
              {matchData.status !== 'upcoming' && (
                <>
                  <div className="text-[20px] font-bold text-[#39434F]">{matchData.teamB.score}</div>
                  <div className="text-[12px] text-[#718096]">({matchData.teamB.overs} overs)</div>
                </>
              )}
            </div>
          </button>
        </div>

        {/* Result */}
        {matchData.status === 'completed' && matchData.result && (
          <div className="bg-[#E6F4F1] border border-[#0A6659]/20 rounded-[12px] px-4 py-3 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-[#0A6659]" />
            <span className="text-[14px] font-semibold text-[#0A6659]">{matchData.result}</span>
          </div>
        )}
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-0 bg-white border-b border-[#ECEFF2] z-10 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="flex px-[18px] gap-1 min-w-max">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-[14px] font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-2 ${
                activeTab === tab.id
                  ? 'text-[#0A6659] border-[#0A6659]'
                  : 'text-[#718096] border-transparent'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-[18px] pt-4 pb-[100px]">
        
        {/* LIVE TAB */}
        {activeTab === 'live' && matchData.status === 'live' && (
          <div className="space-y-4">
            <div className="bg-white rounded-[12px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4 flex items-center gap-2">
                <div className="w-3 h-3 bg-[#FF4444] rounded-full animate-pulse" />
                Live Updates
              </h3>
              <div className="space-y-3">
                {commentary.slice(0, 5).map((item, idx) => (
                  <div key={idx} className="border-b border-[#ECEFF2] pb-3 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[12px] font-semibold text-[#718096]">{item.over}.{item.ball}</span>
                      <div className={`px-2 py-1 rounded-full text-[11px] font-semibold ${
                        item.type === 'six' ? 'bg-[#9333EA] text-white' :
                        item.type === 'four' ? 'bg-[#0A6659] text-white' :
                        item.type === 'wicket' ? 'bg-[#FF4444] text-white' :
                        item.type === 'wide' ? 'bg-[#FF8A00] text-white' :
                        'bg-[#F5F6F8] text-[#39434F]'
                      }`}>
                        {item.runs} {item.type === 'six' ? '6' : item.type === 'four' ? '4' : item.type === 'wicket' ? 'W' : ''}
                      </div>
                    </div>
                    <p className="text-[13px] text-[#39434F]">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SCORECARD TAB */}
        {activeTab === 'scorecard' && (
          <div className="space-y-4">
            {/* Team A Innings */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
              <div className="bg-[#0A6659] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[20px]">{matchData.teamA.logo}</span>
                  <span className="text-white font-semibold">{matchData.teamA.name}</span>
                </div>
                <span className="text-white font-bold">{matchData.teamA.score}</span>
              </div>

              {/* Batting */}
              <div className="p-4">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">BATTING</h4>
                <div className="space-y-2">
                  {matchData.teamA.innings.map((player: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between text-[13px] pb-2 border-b border-[#ECEFF2] last:border-0">
                      <div className="flex-1">
                        <div className="font-medium text-[#39434F]">{player.batsman}</div>
                        <div className="text-[11px] text-[#718096]">{player.out}</div>
                      </div>
                      <div className="flex gap-4 text-[#39434F]">
                        <span className="w-10 text-right font-semibold">{player.runs}</span>
                        <span className="w-8 text-right text-[#718096]">({player.balls})</span>
                        <span className="w-8 text-right text-[#718096]">{player.fours}</span>
                        <span className="w-8 text-right text-[#718096]">{player.sixes}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Extras */}
                <div className="mt-3 pt-3 border-t border-[#ECEFF2]">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#718096]">Extras</span>
                    <span className="text-[#39434F] font-medium">{matchData.teamA.extras.total} (wd {matchData.teamA.extras.wides}, nb {matchData.teamA.extras.noBalls}, b {matchData.teamA.extras.byes}, lb {matchData.teamA.extras.legByes})</span>
                  </div>
                </div>
              </div>

              {/* Bowling */}
              <div className="p-4 bg-[#F5F6F8] border-t border-[#ECEFF2]">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">BOWLING</h4>
                <div className="space-y-2">
                  {matchData.teamB.bowling.map((bowler: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between text-[13px]">
                      <div className="flex-1 font-medium text-[#39434F]">{bowler.bowler}</div>
                      <div className="flex gap-4 text-[#39434F]">
                        <span className="w-8 text-right">{bowler.overs}</span>
                        <span className="w-8 text-right">{bowler.maidens}</span>
                        <span className="w-10 text-right">{bowler.runs}</span>
                        <span className="w-8 text-right font-semibold">{bowler.wickets}</span>
                        <span className="w-12 text-right text-[#718096]">{bowler.economy}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Team B Innings */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
              <div className="bg-[#1E90FF] px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-[20px]">{matchData.teamB.logo}</span>
                  <span className="text-white font-semibold">{matchData.teamB.name}</span>
                </div>
                <span className="text-white font-bold">{matchData.teamB.score}</span>
              </div>

              {/* Batting */}
              <div className="p-4">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">BATTING</h4>
                <div className="space-y-2">
                  {matchData.teamB.innings.map((player: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between text-[13px] pb-2 border-b border-[#ECEFF2] last:border-0">
                      <div className="flex-1">
                        <div className="font-medium text-[#39434F]">{player.batsman}</div>
                        <div className="text-[11px] text-[#718096]">{player.out}</div>
                      </div>
                      <div className="flex gap-4 text-[#39434F]">
                        <span className="w-10 text-right font-semibold">{player.runs}</span>
                        <span className="w-8 text-right text-[#718096]">({player.balls})</span>
                        <span className="w-8 text-right text-[#718096]">{player.fours}</span>
                        <span className="w-8 text-right text-[#718096]">{player.sixes}</span>
                      </div>
                    </div>
                  ))}
                </div>
                
                {/* Extras */}
                <div className="mt-3 pt-3 border-t border-[#ECEFF2]">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#718096]">Extras</span>
                    <span className="text-[#39434F] font-medium">{matchData.teamB.extras.total} (wd {matchData.teamB.extras.wides}, nb {matchData.teamB.extras.noBalls}, b {matchData.teamB.extras.byes}, lb {matchData.teamB.extras.legByes})</span>
                  </div>
                </div>
              </div>

              {/* Bowling */}
              <div className="p-4 bg-[#F5F6F8] border-t border-[#ECEFF2]">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">BOWLING</h4>
                <div className="space-y-2">
                  {matchData.teamA.bowling.map((bowler: any, idx: number) => (
                    <div key={idx} className="flex items-center justify-between text-[13px]">
                      <div className="flex-1 font-medium text-[#39434F]">{bowler.bowler}</div>
                      <div className="flex gap-4 text-[#39434F]">
                        <span className="w-8 text-right">{bowler.overs}</span>
                        <span className="w-8 text-right">{bowler.maidens}</span>
                        <span className="w-10 text-right">{bowler.runs}</span>
                        <span className="w-8 text-right font-semibold">{bowler.wickets}</span>
                        <span className="w-12 text-right text-[#718096]">{bowler.economy}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Player of the Match */}
            {matchData.status === 'completed' && matchData.mvp && (
              <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-[12px] p-5 text-white">
                <div className="flex items-center gap-3 mb-2">
                  <Trophy className="w-6 h-6" />
                  <h3 className="font-semibold">Player of the Match</h3>
                </div>
                <button
                  onClick={() => navigate('player-detail', { playerId: matchData.mvp.playerId, player: matchData.mvp })}
                  className="w-full text-left"
                >
                  <div className="text-[18px] font-bold mb-1">{matchData.mvp.name}</div>
                  <div className="text-[13px] text-white/80">{matchData.mvp.team}</div>
                  <div className="text-[14px] mt-2">{matchData.mvp.stats}</div>
                </button>
              </div>
            )}
          </div>
        )}

        {/* COMMENTARY TAB */}
        {activeTab === 'commentary' && (
          <div className="space-y-3">
            {commentary.map((item, idx) => (
              <div key={idx} className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[13px] font-semibold text-[#718096]">Over {item.over}.{item.ball}</span>
                  <div className={`px-3 py-1 rounded-full text-[12px] font-semibold ${
                    item.type === 'six' ? 'bg-[#9333EA] text-white' :
                    item.type === 'four' ? 'bg-[#0A6659] text-white' :
                    item.type === 'wicket' ? 'bg-[#FF4444] text-white' :
                    item.type === 'wide' ? 'bg-[#FF8A00] text-white' :
                    'bg-[#F5F6F8] text-[#39434F]'
                  }`}>
                    {item.type === 'six' ? '6 RUNS' :
                     item.type === 'four' ? '4 RUNS' :
                     item.type === 'wicket' ? 'WICKET' :
                     item.type === 'wide' ? 'WIDE' :
                     item.runs === 0 ? 'DOT' : `${item.runs} RUN${item.runs > 1 ? 'S' : ''}`}
                  </div>
                </div>
                <p className="text-[14px] text-[#39434F]">{item.text}</p>
              </div>
            ))}
          </div>
        )}

        {/* LINEUPS TAB */}
        {activeTab === 'lineups' && (
          <div className="space-y-4">
            {/* Team A Squad */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
              <div className="bg-[#0A6659] px-4 py-3 flex items-center gap-2">
                <span className="text-[20px]">{matchData.teamA.logo}</span>
                <span className="text-white font-semibold">{matchData.teamA.name}</span>
              </div>
              <div className="p-4">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">PLAYING XI</h4>
                <div className="space-y-2">
                  {matchData.teamA.innings.map((player: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => navigate('player-detail', { playerId: `player-${idx}`, player: { name: player.batsman, team: matchData.teamA.name } })}
                      className="w-full flex items-center justify-between p-3 rounded-[10px] hover:bg-[#F5F6F8] transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#E6F4F1] flex items-center justify-center text-[#0A6659] font-semibold text-[13px]">
                          {idx + 1}
                        </div>
                        <div>
                          <div className="font-medium text-[#39434F]">{player.batsman}</div>
                          <div className="text-[11px] text-[#718096]">All-rounder</div>
                        </div>
                      </div>
                      <div className="text-[#0A6659]">→</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Team B Squad */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
              <div className="bg-[#1E90FF] px-4 py-3 flex items-center gap-2">
                <span className="text-[20px]">{matchData.teamB.logo}</span>
                <span className="text-white font-semibold">{matchData.teamB.name}</span>
              </div>
              <div className="p-4">
                <h4 className="text-[13px] font-semibold text-[#718096] mb-3">PLAYING XI</h4>
                <div className="space-y-2">
                  {matchData.teamB.innings.map((player: any, idx: number) => (
                    <button
                      key={idx}
                      onClick={() => navigate('player-detail', { playerId: `player-${idx + 20}`, player: { name: player.batsman, team: matchData.teamB.name } })}
                      className="w-full flex items-center justify-between p-3 rounded-[10px] hover:bg-[#F5F6F8] transition-colors text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#E6F4F1] flex items-center justify-center text-[#1E90FF] font-semibold text-[13px]">
                          {idx + 1}
                        </div>
                        <div>
                          <div className="font-medium text-[#39434F]">{player.batsman}</div>
                          <div className="text-[11px] text-[#718096]">Batsman</div>
                        </div>
                      </div>
                      <div className="text-[#1E90FF]">→</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* STATS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <div className="bg-white rounded-[12px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Match Statistics</h3>
              <div className="space-y-4">
                {matchStats.map((stat, idx) => (
                  <div key={idx}>
                    <div className="text-[13px] text-[#718096] mb-2">{stat.label}</div>
                    <div className="flex items-center justify-between">
                      <div className="text-[14px] font-medium text-[#39434F]">{stat.teamA}</div>
                      <div className="text-[14px] font-medium text-[#39434F]">{stat.teamB}</div>
                    </div>
                    {idx < matchStats.length - 1 && <div className="h-px bg-[#ECEFF2] mt-4" />}
                  </div>
                ))}
              </div>
            </div>

            {/* Top Performers */}
            <div className="bg-white rounded-[12px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Top Performers</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
                  <div>
                    <div className="text-[12px] text-[#718096] mb-1">Top Scorer</div>
                    <div className="font-semibold text-[#39434F]">Rohit Sharma</div>
                    <div className="text-[13px] text-[#0A6659]">78 runs (45 balls)</div>
                  </div>
                  <Trophy className="w-6 h-6 text-[#FF8A00]" />
                </div>
                <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
                  <div>
                    <div className="text-[12px] text-[#718096] mb-1">Best Bowler</div>
                    <div className="font-semibold text-[#39434F]">M Shami</div>
                    <div className="text-[13px] text-[#0A6659]">3 wickets (8.75 economy)</div>
                  </div>
                  <Trophy className="w-6 h-6 text-[#1E90FF]" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
