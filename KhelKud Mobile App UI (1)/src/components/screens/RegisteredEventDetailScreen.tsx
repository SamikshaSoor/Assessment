import { ArrowLeft, Calendar, MapPin, Users, Trophy, TrendingUp, Play, CheckCircle, Home, Bus } from 'lucide-react';
import { useState } from 'react';

interface RegisteredEventDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function RegisteredEventDetailScreen({ navigate, event }: RegisteredEventDetailScreenProps) {
  const [activeTab, setActiveTab] = useState('overview');

  const defaultEvent = {
    name: 'Premier Cricket Championship 2024',
    sport: 'Cricket',
    icon: '🏏',
    venue: 'Sports Complex, Sector 18, Noida',
    dateRange: 'Dec 15-25, 2024',
    status: 'Live', // Live, Upcoming, Completed
    registrationId: 'KK87654321',
    totalTeams: 16,
    totalMatches: 32,
    userTeam: 'Warriors XI',
    userTeamId: 'team-1',
    format: 'T20',
    groups: true,
  };

  const eventData = { ...defaultEvent, ...event };

  // Mock data for matches
  const upcomingMatches = [
    {
      id: 'match-1',
      teamA: { name: 'Warriors XI', logo: '⚔️', id: 'team-1' },
      teamB: { name: 'Challengers', logo: '🔥', id: 'team-2' },
      date: 'Dec 20, 2024',
      time: '2:00 PM',
      venue: 'Ground A',
      status: 'upcoming',
    },
    {
      id: 'match-2',
      teamA: { name: 'Tigers', logo: '🐯', id: 'team-3' },
      teamB: { name: 'Lions', logo: '🦁', id: 'team-4' },
      date: 'Dec 20, 2024',
      time: '6:00 PM',
      venue: 'Ground B',
      status: 'upcoming',
    },
  ];

  const liveMatches = [
    {
      id: 'match-live-1',
      teamA: { name: 'Knights', logo: '🛡️', score: '145/4', overs: '16.3', id: 'team-5' },
      teamB: { name: 'Royals', logo: '👑', score: '128/8', overs: '20.0', id: 'team-6' },
      status: 'live',
      currentBat: 'Knights',
      lastBalls: ['4', '1', '0', 'W', '6', '2'],
    },
  ];

  const completedMatches = [
    {
      id: 'match-3',
      teamA: { name: 'Warriors XI', logo: '⚔️', score: '185/6', id: 'team-1' },
      teamB: { name: 'Strikers', logo: '⚡', score: '172/9', id: 'team-7' },
      winner: 'Warriors XI',
      mvp: 'Rohit Sharma - 78(45)',
      date: 'Dec 18, 2024',
    },
    {
      id: 'match-4',
      teamA: { name: 'Challengers', logo: '🔥', score: '156/7', id: 'team-2' },
      teamB: { name: 'Knights', logo: '🛡️', score: '159/5', id: 'team-5' },
      winner: 'Knights',
      mvp: 'Virat Kohli - 65(38)',
      date: 'Dec 17, 2024',
    },
  ];

  const groups = [
    { id: 'group-a', name: 'Group A', teams: 8 },
    { id: 'group-b', name: 'Group B', teams: 8 },
  ];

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

  const topStats = [
    { title: 'Most Runs', player: 'Rohit Sharma', team: 'Warriors XI', value: '345 runs', playerId: 'player-1' },
    { title: 'Most Wickets', player: 'Jasprit Bumrah', team: 'Knights', value: '18 wickets', playerId: 'player-2' },
    { title: 'Best Average', player: 'Virat Kohli', team: 'Challengers', value: '68.50', playerId: 'player-3' },
    { title: 'Best Strike Rate', player: 'AB de Villiers', team: 'Royals', value: '165.25', playerId: 'player-4' },
  ];

  // Facilities provided by organizer
  const lodgingFacility = {
    type: 'Hotel Accommodation',
    name: 'Grand Plaza Hotel',
    address: 'Sector 20, Noida',
    roomType: 'Deluxe Twin Sharing',
    checkIn: 'Dec 14, 2024 - 2:00 PM',
    checkOut: 'Dec 26, 2024 - 11:00 AM',
    amenities: ['WiFi', 'Breakfast', 'Gym', 'Pool'],
    contactPerson: 'Mr. Rajesh Kumar',
    contactNumber: '+91 98765 43210',
  };

  const transportFacility = {
    mode: 'Luxury Coach',
    vehicleNumber: 'DL 01 AB 1234',
    pickupPoint: 'Noida Sector 18 Metro Station',
    pickupTime: 'Dec 14, 2024 - 8:00 AM',
    dropPoint: 'Grand Plaza Hotel',
    route: 'Daily shuttle between hotel and sports complex',
    contactPerson: 'Mr. Amit Sharma',
    contactNumber: '+91 98765 12345',
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'matches', label: 'Matches' },
    ...(liveMatches.length > 0 ? [{ id: 'live', label: 'Live' }] : []),
    ...(eventData.groups ? [{ id: 'groups', label: 'Groups' }] : []),
    { id: 'points', label: 'Points Table' },
    { id: 'stats', label: 'Stats' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('bookings')} className="p-2 -ml-2">
            <ArrowLeft className="w-6 h-6 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">{eventData.name}</h2>
            <p className="text-[#718096] text-[13px]">{eventData.dateRange}</p>
          </div>
          <div className={`px-3 py-1.5 rounded-full text-[12px] font-semibold ${
            eventData.status === 'Live' 
              ? 'bg-[#FF4444] text-white animate-pulse' 
              : eventData.status === 'Upcoming'
              ? 'bg-[#FF8A00] text-white'
              : 'bg-[#718096] text-white'
          }`}>
            {eventData.status}
          </div>
        </div>
      </div>

      {/* Event Info Banner */}
      <div className="bg-gradient-to-r from-[#0A6659] to-[#1E90FF] px-[18px] py-4 text-white">
        <div className="flex items-center justify-between text-[13px]">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            <span>{eventData.venue}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-white/80">Format:</span>
            <span className="font-semibold">{eventData.format}</span>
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
            {/* My Team Highlight */}
            <div className="bg-gradient-to-r from-[#0A6659] to-[#0A7850] rounded-[16px] p-5 text-white border border-[#0A6659]/20">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5" />
                  <h3 className="font-semibold">Your Team</h3>
                </div>
                <button 
                  onClick={() => navigate('team-detail', { teamId: eventData.userTeamId, team: { id: eventData.userTeamId, name: eventData.userTeam } })}
                  className="text-[13px] bg-white/20 px-3 py-1.5 rounded-[8px] hover:bg-white/30 transition-colors"
                >
                  View Details
                </button>
              </div>
              <div className="text-[20px] font-semibold">{eventData.userTeam}</div>
              <div className="text-[13px] text-white/80 mt-1">Rank: #{pointsTable.find(t => t.team === eventData.userTeam)?.rank || 1} • Points: {pointsTable.find(t => t.team === eventData.userTeam)?.points || 0}</div>
            </div>

            {/* Event Summary */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Tournament Summary</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-[24px] font-semibold text-[#0A6659]">{eventData.totalTeams}</div>
                  <div className="text-[12px] text-[#718096] mt-1">Teams</div>
                </div>
                <div className="text-center border-l border-r border-[#ECEFF2]">
                  <div className="text-[24px] font-semibold text-[#0A6659]">{eventData.totalMatches}</div>
                  <div className="text-[12px] text-[#718096] mt-1">Matches</div>
                </div>
                <div className="text-center">
                  <div className="text-[24px] font-semibold text-[#0A6659]">{completedMatches.length}</div>
                  <div className="text-[12px] text-[#718096] mt-1">Completed</div>
                </div>
              </div>
            </div>

            {/* Next Match */}
            {upcomingMatches.length > 0 && (
              <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#39434F]">Next Match</h3>
                  <span className="text-[12px] text-[#FF8A00] font-medium">Upcoming</span>
                </div>
                <button
                  onClick={() => navigate('match-detail', { matchId: upcomingMatches[0].id, match: upcomingMatches[0] })}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[24px]">{upcomingMatches[0].teamA.logo}</span>
                      <div>
                        <div className="font-semibold text-[#39434F]">{upcomingMatches[0].teamA.name}</div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center text-[12px] text-[#718096] my-2">VS</div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-[24px]">{upcomingMatches[0].teamB.logo}</span>
                      <div>
                        <div className="font-semibold text-[#39434F]">{upcomingMatches[0].teamB.name}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] text-[13px]">
                    <div className="flex items-center gap-2 text-[#718096]">
                      <Calendar className="w-4 h-4" />
                      <span>{upcomingMatches[0].date} • {upcomingMatches[0].time}</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#718096]">
                      <MapPin className="w-4 h-4" />
                      <span>{upcomingMatches[0].venue}</span>
                    </div>
                  </div>
                </button>
              </div>
            )}

            {/* Recent Result */}
            {completedMatches.length > 0 && (
              <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#39434F]">Recent Result</h3>
                  <span className="text-[12px] text-[#0A6659] font-medium">Completed</span>
                </div>
                <button
                  onClick={() => navigate('match-detail', { matchId: completedMatches[0].id, match: completedMatches[0] })}
                  className="w-full text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-[20px]">{completedMatches[0].teamA.logo}</span>
                      <div className="flex-1">
                        <div className="font-medium text-[#39434F]">{completedMatches[0].teamA.name}</div>
                        <div className="text-[12px] text-[#718096]">{completedMatches[0].teamA.score}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3 flex-1">
                      <span className="text-[20px]">{completedMatches[0].teamB.logo}</span>
                      <div className="flex-1">
                        <div className="font-medium text-[#39434F]">{completedMatches[0].teamB.name}</div>
                        <div className="text-[12px] text-[#718096]">{completedMatches[0].teamB.score}</div>
                      </div>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-[#ECEFF2]">
                    <div className="text-[13px] text-[#0A6659] font-medium mb-1">{completedMatches[0].winner} won</div>
                    <div className="text-[12px] text-[#718096]">Player of the Match: {completedMatches[0].mvp}</div>
                  </div>
                </button>
              </div>
            )}

            {/* Lodging Facility Card */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E6F4F1] flex items-center justify-center">
                  <Home className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <h3 className="text-[#39434F] font-semibold">Lodging Facility</h3>
                  <p className="text-[12px] text-[#718096]">Provided by Organizer</p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <div className="text-[17px] font-semibold text-[#39434F] mb-1">{lodgingFacility.name}</div>
                  <div className="text-[13px] text-[#718096] flex items-start gap-2">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{lodgingFacility.address}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEFF2] space-y-2">
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#718096]">Room Type</span>
                    <span className="text-[#39434F] font-medium">{lodgingFacility.roomType}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#718096]">Check-in</span>
                    <span className="text-[#39434F] font-medium">{lodgingFacility.checkIn}</span>
                  </div>
                  <div className="flex justify-between text-[13px]">
                    <span className="text-[#718096]">Check-out</span>
                    <span className="text-[#39434F] font-medium">{lodgingFacility.checkOut}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEFF2]">
                  <div className="text-[12px] text-[#718096] mb-2">Amenities</div>
                  <div className="flex flex-wrap gap-2">
                    {lodgingFacility.amenities.map((amenity, idx) => (
                      <div key={idx} className="px-3 py-1 bg-[#E6F4F1] text-[#0A6659] rounded-[6px] text-[12px] font-medium">
                        {amenity}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEFF2] space-y-1">
                  <div className="text-[12px] text-[#718096]">Contact Person</div>
                  <div className="text-[13px] text-[#39434F] font-medium">{lodgingFacility.contactPerson}</div>
                  <div className="text-[13px] text-[#0A6659] font-medium">{lodgingFacility.contactNumber}</div>
                </div>
              </div>
            </div>

            {/* Transport Facility Card */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-[#E6F4F1] flex items-center justify-center">
                  <Bus className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <h3 className="text-[#39434F] font-semibold">Transport Facility</h3>
                  <p className="text-[12px] text-[#718096]">Provided by Organizer</p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between items-center pb-3 border-b border-[#ECEFF2]">
                  <div>
                    <div className="text-[16px] font-semibold text-[#39434F]">{transportFacility.mode}</div>
                    <div className="text-[12px] text-[#718096]">{transportFacility.vehicleNumber}</div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <div className="text-[12px] text-[#718096] mb-1">Pickup Point</div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#0A6659] mt-0.5 flex-shrink-0" />
                      <div>
                        <div className="text-[13px] text-[#39434F] font-medium">{transportFacility.pickupPoint}</div>
                        <div className="text-[12px] text-[#718096]">{transportFacility.pickupTime}</div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <div className="text-[12px] text-[#718096] mb-1">Drop Point</div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#1E90FF] mt-0.5 flex-shrink-0" />
                      <div className="text-[13px] text-[#39434F] font-medium">{transportFacility.dropPoint}</div>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEFF2]">
                  <div className="bg-[#F5F6F8] rounded-[8px] p-3">
                    <div className="text-[12px] text-[#718096] mb-1">Service Route</div>
                    <div className="text-[13px] text-[#39434F]">{transportFacility.route}</div>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEFF2] space-y-1">
                  <div className="text-[12px] text-[#718096]">Contact Person</div>
                  <div className="text-[13px] text-[#39434F] font-medium">{transportFacility.contactPerson}</div>
                  <div className="text-[13px] text-[#0A6659] font-medium">{transportFacility.contactNumber}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MATCHES TAB */}
        {activeTab === 'matches' && (
          <div className="space-y-4">
            {/* Upcoming Matches */}
            {upcomingMatches.length > 0 && (
              <div>
                <h3 className="text-[#39434F] mb-3 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[#FF8A00]" />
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
                        <span className="text-[#718096]">{match.venue}</span>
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
                  <CheckCircle className="w-5 h-5 text-[#0A6659]" />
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
                      <div className="pt-3 border-t border-[#ECEFF2]">
                        <div className="text-[13px] text-[#0A6659] font-medium mb-1">{match.winner} won</div>
                        <div className="text-[12px] text-[#718096]">MVP: {match.mvp}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* LIVE TAB */}
        {activeTab === 'live' && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-3 h-3 bg-[#FF4444] rounded-full animate-pulse" />
              <h3 className="text-[#39434F]">Live Matches</h3>
            </div>
            {liveMatches.map(match => (
              <button
                key={match.id}
                onClick={() => navigate('match-detail', { matchId: match.id, match })}
                className="w-full bg-white rounded-[12px] p-4 border-2 border-[#FF4444] text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-[20px]">{match.teamA.logo}</span>
                    <div className="flex-1">
                      <div className="font-medium text-[#39434F] flex items-center gap-2">
                        {match.teamA.name}
                        {match.currentBat === match.teamA.name && <Play className="w-3 h-3 text-[#FF4444] fill-[#FF4444]" />}
                      </div>
                      <div className="text-[14px] font-semibold text-[#39434F]">{match.teamA.score}</div>
                      <div className="text-[11px] text-[#718096]">({match.teamA.overs} ov)</div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-[20px]">{match.teamB.logo}</span>
                    <div className="flex-1">
                      <div className="font-medium text-[#39434F]">{match.teamB.name}</div>
                      <div className="text-[14px] font-semibold text-[#39434F]">{match.teamB.score}</div>
                      <div className="text-[11px] text-[#718096]">({match.teamB.overs} ov)</div>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-[#ECEFF2]">
                  <div className="text-[11px] text-[#718096] mb-2">Last 6 balls</div>
                  <div className="flex gap-1">
                    {match.lastBalls.map((ball, idx) => (
                      <div
                        key={idx}
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold ${
                          ball === '6' ? 'bg-[#9333EA] text-white' :
                          ball === '4' ? 'bg-[#0A6659] text-white' :
                          ball === 'W' ? 'bg-[#FF4444] text-white' :
                          'bg-[#F5F6F8] text-[#39434F]'
                        }`}
                      >
                        {ball}
                      </div>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* GROUPS TAB */}
        {activeTab === 'groups' && eventData.groups && (
          <div className="space-y-3">
            <h3 className="text-[#39434F] mb-3">Tournament Groups</h3>
            {groups.map(group => (
              <button
                key={group.id}
                onClick={() => navigate('group-detail', { groupId: group.id, group })}
                className="w-full bg-white rounded-[12px] p-5 border border-[#ECEFF2] text-left hover:border-[#0A6659] transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-semibold text-[#39434F] mb-1">{group.name}</h4>
                    <p className="text-[13px] text-[#718096]">{group.teams} teams</p>
                  </div>
                  <div className="text-[#0A6659]">→</div>
                </div>
              </button>
            ))}
          </div>
        )}

        {/* POINTS TABLE TAB */}
        {activeTab === 'points' && (
          <div className="bg-white rounded-[12px] border border-[#ECEFF2] overflow-hidden">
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
                        row.team === eventData.userTeam ? 'bg-[#E6F4F1]' : ''
                      }`}
                    >
                      <td className="px-3 py-3 text-[13px] text-[#718096]">{row.rank}</td>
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
          </div>
        )}

        {/* STATS TAB */}
        {activeTab === 'stats' && (
          <div className="space-y-4">
            <h3 className="text-[#39434F] flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#0A6659]" />
              Top Performers
            </h3>
            {topStats.map((stat, idx) => (
              <div key={idx} className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-white font-semibold text-[14px]">
                    {idx + 1}
                  </div>
                  <div className="text-[13px] text-[#718096]">{stat.title}</div>
                </div>
                <button
                  onClick={() => navigate('player-detail', { playerId: stat.playerId, player: { id: stat.playerId, name: stat.player, team: stat.team } })}
                  className="w-full text-left"
                >
                  <div className="font-semibold text-[#39434F] mb-1">{stat.player}</div>
                  <div className="flex items-center justify-between">
                    <div className="text-[12px] text-[#718096]">{stat.team}</div>
                    <div className="text-[16px] font-semibold text-[#0A6659]">{stat.value}</div>
                  </div>
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}