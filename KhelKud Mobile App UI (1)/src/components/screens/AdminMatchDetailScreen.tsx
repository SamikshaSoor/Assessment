import { ArrowLeft, Edit, Play, Pause, RotateCcw, Save, X as XIcon } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminMatchDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  match: any;
  event: any;
}

export default function AdminMatchDetailScreen({ navigate, match, event }: AdminMatchDetailScreenProps) {
  const [isLiveScoring, setIsLiveScoring] = useState(match?.status === 'live');
  const [currentScore, setCurrentScore] = useState({
    teamA: { runs: 145, wickets: 4, overs: 16.3 },
    teamB: { runs: 128, wickets: 8, overs: 20.0 },
  });
  
  // Team and Player Selection
  const [battingTeam, setBattingTeam] = useState('');
  const [bowlingTeam, setBowlingTeam] = useState('');
  const [batsman1, setBatsman1] = useState('');
  const [batsman2, setBatsman2] = useState('');
  const [onStrikeBatsman, setOnStrikeBatsman] = useState<'batsman1' | 'batsman2'>('batsman1');
  const [currentBowler, setCurrentBowler] = useState('');
  const [recentBalls, setRecentBalls] = useState(['4', '1', '0', 'W', '6', '2']);

  // Mock player data
  const teamAPlayers = [
    'Rohit Sharma', 'Virat Kohli', 'KL Rahul', 'Hardik Pandya', 'Ravindra Jadeja',
    'Jasprit Bumrah', 'Mohammed Shami', 'Yuzvendra Chahal', 'Rishabh Pant', 'Shubman Gill'
  ];
  
  const teamBPlayers = [
    'MS Dhoni', 'Suresh Raina', 'Faf du Plessis', 'Ravichandran Ashwin', 'Deepak Chahar',
    'Dwayne Bravo', 'Ambati Rayudu', 'Ruturaj Gaikwad', 'Moeen Ali', 'Sam Curran'
  ];

  const teamsSelectionComplete = battingTeam && bowlingTeam;
  const playersSelectionComplete = batsman1 && batsman2 && currentBowler;
  const canScore = teamsSelectionComplete && playersSelectionComplete;

  const addRuns = (runs: number) => {
    setCurrentScore(prev => ({
      ...prev,
      teamA: {
        ...prev.teamA,
        runs: prev.teamA.runs + runs,
      }
    }));
    
    const ballStr = runs.toString();
    setRecentBalls(prev => [ballStr, ...prev.slice(0, 5)]);
    toast.success(`${runs} run${runs > 1 ? 's' : ''} added!`);
  };

  const addWicket = () => {
    setCurrentScore(prev => ({
      ...prev,
      teamA: {
        ...prev.teamA,
        wickets: prev.teamA.wickets + 1,
      }
    }));
    setRecentBalls(prev => ['W', ...prev.slice(0, 5)]);
    toast.error('Wicket!');
  };

  const addExtra = (type: 'wide' | 'noball') => {
    setCurrentScore(prev => ({
      ...prev,
      teamA: {
        ...prev.teamA,
        runs: prev.teamA.runs + 1,
      }
    }));
    setRecentBalls(prev => [type === 'wide' ? 'Wd' : 'Nb', ...prev.slice(0, 5)]);
    toast.info(`${type === 'wide' ? 'Wide' : 'No Ball'}!`);
  };

  const undoLastBall = () => {
    if (recentBalls.length > 0) {
      setRecentBalls(prev => prev.slice(1));
      toast.success('Last ball undone');
    }
  };

  const toggleMatchStatus = () => {
    if (isLiveScoring) {
      toast.success('Match paused');
    } else {
      toast.success('Match resumed');
    }
    setIsLiveScoring(!isLiveScoring);
  };

  const endMatch = () => {
    toast.success('Match completed!');
    navigate('admin-event-matches', { event });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-event-matches', { event })}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <div>
              <h2 className="text-[#39434F]">Match Details</h2>
              <p className="text-[#718096] text-[12px]">{match?.id?.toUpperCase()}</p>
            </div>
          </div>
          {!isLiveScoring && match?.status !== 'completed' && (
            <button
              onClick={() => navigate('admin-edit-match', { match, event })}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#F5F6F8] text-[#39434F] hover:bg-[#ECEFF2] transition-colors"
            >
              <Edit className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Match Teams Score */}
        <div className="bg-[#F5F6F8] rounded-[12px] p-4">
          {/* Team A */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <span className="text-[24px]">{match?.teamA?.logo || '⚔️'}</span>
              <div>
                <div className="text-[#39434F] font-semibold text-[15px]">{match?.teamA?.name || 'Warriors XI'}</div>
                {match?.status !== 'upcoming' && (
                  <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                    <span className="text-[18px] font-bold text-[#39434F]">{currentScore.teamA.runs}/{currentScore.teamA.wickets}</span>
                    <span>({currentScore.teamA.overs} ov)</span>
                  </div>
                )}
              </div>
            </div>
            {isLiveScoring && (
              <div className="w-3 h-3 bg-[#EF4444] rounded-full animate-pulse" />
            )}
          </div>

          {/* Team B */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-[24px]">{match?.teamB?.logo || '🛡️'}</span>
              <div>
                <div className="text-[#39434F] font-semibold text-[15px]">{match?.teamB?.name || 'Knights'}</div>
                {match?.status !== 'upcoming' && (
                  <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                    <span className="text-[18px] font-bold text-[#39434F]">{currentScore.teamB.runs}/{currentScore.teamB.wickets}</span>
                    <span>({currentScore.teamB.overs} ov)</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Match Status Badge */}
          <div className="mt-3 pt-3 border-t border-white">
            <span className={`inline-block px-3 py-1 rounded-[6px] text-[11px] font-medium ${
              match?.status === 'live' ? 'bg-[#FEF2F2] text-[#EF4444]' :
              match?.status === 'completed' ? 'bg-[#ECFDF5] text-[#10B981]' :
              'bg-[#EFF6FF] text-[#1E90FF]'
            }`}>
              {match?.status === 'live' && <Play className="w-2 h-2 inline mr-1" />}
              {match?.status?.charAt(0).toUpperCase() + match?.status?.slice(1) || 'Upcoming'}
            </span>
          </div>
        </div>
      </div>

      {/* Live Scoring Section */}
      {(isLiveScoring || match?.status === 'live') && (
        <div className="px-[18px] py-4">
          {/* STEP 1: Team Selection (Mandatory) */}
          <div className="bg-white rounded-[12px] p-4 mb-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold text-[14px] mb-3 flex items-center gap-2">
              <span className="w-6 h-6 bg-[#0A6659] text-white rounded-full flex items-center justify-center text-[11px]">1</span>
              Team Selection
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Batting Team *</label>
                <select
                  value={battingTeam}
                  onChange={(e) => {
                    setBattingTeam(e.target.value);
                    // Reset player selections if team changes
                    setBatsman1('');
                    setBatsman2('');
                  }}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="">Select batting team</option>
                  <option value="teamA">{match?.teamA?.name || 'Warriors XI'}</option>
                  <option value="teamB">{match?.teamB?.name || 'Knights'}</option>
                </select>
              </div>

              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Bowling Team *</label>
                <select
                  value={bowlingTeam}
                  onChange={(e) => {
                    setBowlingTeam(e.target.value);
                    // Reset bowler selection if team changes
                    setCurrentBowler('');
                  }}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="">Select bowling team</option>
                  <option value="teamA">{match?.teamA?.name || 'Warriors XI'}</option>
                  <option value="teamB">{match?.teamB?.name || 'Knights'}</option>
                </select>
              </div>
            </div>

            {!teamsSelectionComplete && (
              <div className="mt-3 bg-[#FFF7ED] border border-[#FFD8A8] rounded-[8px] p-3">
                <p className="text-[#FF8A00] text-[11px]">
                  ⚠️ Select both batting and bowling teams to continue
                </p>
              </div>
            )}
          </div>

          {/* STEP 2: Player Selection (After Team Selection) */}
          {teamsSelectionComplete && (
            <div className="bg-white rounded-[12px] p-4 mb-4 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] font-semibold text-[14px] mb-3 flex items-center gap-2">
                <span className="w-6 h-6 bg-[#0A6659] text-white rounded-full flex items-center justify-center text-[11px]">2</span>
                Player Selection
              </h3>
              
              <div className="space-y-3">
                {/* Batsmen Selection */}
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Batsman 1 (On Strike) *</label>
                  <select
                    value={batsman1}
                    onChange={(e) => setBatsman1(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  >
                    <option value="">Select batsman 1</option>
                    {(battingTeam === 'teamA' ? teamAPlayers : teamBPlayers).map((player) => (
                      <option key={player} value={player} disabled={player === batsman2}>
                        {player}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Batsman 2 (Non-Strike) *</label>
                  <select
                    value={batsman2}
                    onChange={(e) => setBatsman2(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  >
                    <option value="">Select batsman 2</option>
                    {(battingTeam === 'teamA' ? teamAPlayers : teamBPlayers).map((player) => (
                      <option key={player} value={player} disabled={player === batsman1}>
                        {player}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Bowler Selection */}
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Current Bowler *</label>
                  <select
                    value={currentBowler}
                    onChange={(e) => setCurrentBowler(e.target.value)}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  >
                    <option value="">Select bowler</option>
                    {(bowlingTeam === 'teamA' ? teamAPlayers : teamBPlayers).map((player) => (
                      <option key={player} value={player}>
                        {player}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Strike Changer */}
                {batsman1 && batsman2 && (
                  <div className="pt-3 border-t border-[#ECEFF2]">
                    <label className="block text-[#718096] text-[11px] mb-2">On Strike</label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setOnStrikeBatsman('batsman1')}
                        className={`h-10 rounded-[8px] font-medium text-[13px] transition-all ${
                          onStrikeBatsman === 'batsman1'
                            ? 'bg-[#0A6659] text-white'
                            : 'bg-[#F5F6F8] text-[#39434F] border border-[#ECEFF2]'
                        }`}
                      >
                        {batsman1.split(' ')[0]}
                      </button>
                      <button
                        onClick={() => setOnStrikeBatsman('batsman2')}
                        className={`h-10 rounded-[8px] font-medium text-[13px] transition-all ${
                          onStrikeBatsman === 'batsman2'
                            ? 'bg-[#0A6659] text-white'
                            : 'bg-[#F5F6F8] text-[#39434F] border border-[#ECEFF2]'
                        }`}
                      >
                        {batsman2.split(' ')[0]}
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {!playersSelectionComplete && (
                <div className="mt-3 bg-[#FFF7ED] border border-[#FFD8A8] rounded-[8px] p-3">
                  <p className="text-[#FF8A00] text-[11px]">
                    ⚠️ Select all players to enable ball-by-ball scoring
                  </p>
                </div>
              )}
            </div>
          )}

          {/* STEP 3: Ball-by-Ball Scoring (Only when all selections complete) */}
          {canScore && (
            <>
              {/* Current Match State */}
              <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-[12px] p-4 mb-4 text-white">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-[11px] opacity-90">Batting</div>
                  <div className="text-[11px] opacity-90">Bowling</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="text-[14px] font-semibold">
                      {onStrikeBatsman === 'batsman1' ? batsman1 : batsman2}*
                    </div>
                  </div>
                  <div className="text-[14px] font-semibold">{currentBowler}</div>
                </div>
              </div>

              {/* Quick Scoring */}
              <div className="bg-white rounded-[12px] p-4 mb-4 border border-[#ECEFF2]">
                <h3 className="text-[#39434F] font-semibold text-[14px] mb-3 flex items-center gap-2">
                  <span className="w-6 h-6 bg-[#0A6659] text-white rounded-full flex items-center justify-center text-[11px]">3</span>
                  Ball-by-Ball Scoring
                </h3>
                
                {/* Run Buttons */}
                <div className="grid grid-cols-7 gap-2 mb-3">
                  {[0, 1, 2, 3, 4, 5, 6].map(run => (
                    <button
                      key={run}
                      onClick={() => addRuns(run)}
                      className={`h-12 rounded-[10px] font-bold text-[16px] transition-all active:scale-95 ${
                        run === 0 ? 'bg-[#F5F6F8] text-[#718096] border border-[#ECEFF2]' :
                        run === 4 ? 'bg-[#10B981] text-white' :
                        run === 6 ? 'bg-[#9333EA] text-white' :
                        'bg-[#0A6659] text-white'
                      }`}
                    >
                      {run}
                    </button>
                  ))}
                </div>

                {/* Wicket & Extras */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={addWicket}
                    className="h-12 bg-[#EF4444] text-white rounded-[10px] font-semibold text-[14px] hover:bg-[#DC2626] transition-all active:scale-95"
                  >
                    Wicket
                  </button>
                  <button
                    onClick={() => addExtra('wide')}
                    className="h-12 bg-[#FF8A00] text-white rounded-[10px] font-semibold text-[14px] hover:bg-[#F97316] transition-all active:scale-95"
                  >
                    Wide
                  </button>
                  <button
                    onClick={() => addExtra('noball')}
                    className="h-12 bg-[#FF8A00] text-white rounded-[10px] font-semibold text-[14px] hover:bg-[#F97316] transition-all active:scale-95"
                  >
                    No Ball
                  </button>
                </div>
              </div>

              {/* Recent Balls */}
              <div className="bg-white rounded-[12px] p-4 mb-4 border border-[#ECEFF2]">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-[#39434F] font-semibold text-[14px]">Recent Balls</h3>
                  <button
                    onClick={undoLastBall}
                    className="flex items-center gap-1 text-[#0A6659] text-[12px] font-medium hover:text-[#086650]"
                  >
                    <RotateCcw className="w-3 h-3" />
                    Undo
                  </button>
                </div>
                <div className="flex gap-2">
                  {recentBalls.map((ball, idx) => (
                    <div
                      key={idx}
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-[12px] font-bold ${
                        ball === '6' ? 'bg-[#9333EA] text-white' :
                        ball === '4' ? 'bg-[#10B981] text-white' :
                        ball === 'W' ? 'bg-[#EF4444] text-white' :
                        ball === 'Wd' || ball === 'Nb' ? 'bg-[#FF8A00] text-white' :
                        'bg-[#F5F6F8] text-[#39434F]'
                      }`}
                    >
                      {ball}
                    </div>
                  ))}
                </div>
              </div>

              {/* Match Controls */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={toggleMatchStatus}
                  className="h-12 bg-[#EFF6FF] text-[#1E90FF] border border-[#BFDBFE] rounded-[10px] font-semibold flex items-center justify-center gap-2 hover:bg-[#DBEAFE] transition-all"
                >
                  {isLiveScoring ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  {isLiveScoring ? 'Pause' : 'Resume'}
                </button>
                <button
                  onClick={endMatch}
                  className="h-12 bg-[#0A6659] text-white rounded-[10px] font-semibold flex items-center justify-center gap-2 hover:bg-[#086650] transition-all"
                >
                  <Save className="w-4 h-4" />
                  End Match
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* Non-Live Match Info */}
      {!isLiveScoring && match?.status !== 'live' && (
        <div className="px-[18px] py-4">
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold text-[14px] mb-3">Match Information</h3>
            <div className="space-y-2 text-[13px]">
              <div className="flex justify-between">
                <span className="text-[#718096]">Date</span>
                <span className="text-[#39434F] font-medium">{match?.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Time</span>
                <span className="text-[#39434F] font-medium">{match?.time}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Venue</span>
                <span className="text-[#39434F] font-medium">{match?.venue}</span>
              </div>
            </div>

            {match?.status === 'upcoming' && (
              <button
                onClick={() => {
                  setIsLiveScoring(true);
                  toast.success('Live scoring started!');
                }}
                className="w-full mt-4 h-12 bg-[#EF4444] text-white rounded-[10px] font-semibold flex items-center justify-center gap-2 hover:bg-[#DC2626] transition-all animate-pulse"
              >
                <Play className="w-5 h-5" />
                Start Live Scoring
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}