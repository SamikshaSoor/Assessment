import { ChevronLeft, Users, Calendar, MapPin, Clock, ChevronRight, Plus, Search } from 'lucide-react';
import { useState } from 'react';

interface CommunityScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function CommunityScreen({ navigate }: CommunityScreenProps) {
  const [activeTab, setActiveTab] = useState<'hosting' | 'joined' | 'discover'>('discover');
  const [searchQuery, setSearchQuery] = useState('');

  const discoverPlays = [
    {
      id: 'CP-001',
      sport: 'Football',
      icon: '⚽',
      facility: 'Dharampeth',
      date: 'Dec 20, 2024',
      time: '6:00 PM - 7:00 PM',
      requiredPlayers: 10,
      joinedPlayers: 6,
      status: 'Open',
      organizer: 'Rahul Kumar',
      distance: '1.2 km away',
      note: 'Looking for experienced players for a friendly match',
    },
    {
      id: 'CP-002',
      sport: 'Badminton',
      icon: '🏸',
      facility: 'Manish Nagar',
      date: 'Dec 21, 2024',
      time: '7:00 PM - 8:00 PM',
      requiredPlayers: 4,
      joinedPlayers: 2,
      status: 'Open',
      organizer: 'Priya Singh',
      distance: '2.3 km away',
      note: 'Doubles match, intermediate level',
    },
    {
      id: 'CP-003',
      sport: 'Cricket',
      icon: '🏏',
      facility: 'Mankapur',
      date: 'Dec 22, 2024',
      time: '5:00 PM - 7:00 PM',
      requiredPlayers: 11,
      joinedPlayers: 11,
      status: 'Full',
      organizer: 'Amit Sharma',
      distance: '3.1 km away',
      note: 'Box cricket tournament style',
    },
    {
      id: 'CP-005',
      sport: 'Tennis',
      icon: '🎾',
      facility: 'Ayodhya Nagar',
      date: 'Dec 23, 2024',
      time: '8:00 AM - 9:00 AM',
      requiredPlayers: 2,
      joinedPlayers: 1,
      status: 'Open',
      organizer: 'Sanjay Mehta',
      distance: '0.8 km away',
      note: 'Singles match, all levels welcome',
    },
  ];

  const hostingPlays = [
    {
      id: 'CP-004',
      sport: 'Basketball',
      icon: '🏀',
      facility: 'Ayodhya Nagar',
      date: 'Dec 23, 2024',
      time: '4:00 PM - 5:00 PM',
      requiredPlayers: 8,
      joinedPlayers: 5,
      status: 'Open',
      organizer: 'You',
      distance: '1.5 km away',
      note: '3v3 pickup game',
    },
  ];

  const joinedPlays = [
    {
      id: 'CP-002',
      sport: 'Badminton',
      icon: '🏸',
      facility: 'Manish Nagar',
      date: 'Dec 21, 2024',
      time: '7:00 PM - 8:00 PM',
      requiredPlayers: 4,
      joinedPlayers: 3,
      status: 'Open',
      organizer: 'Priya Singh',
      distance: '2.3 km away',
      note: 'Doubles match, intermediate level',
    },
  ];

  const renderCommunityCard = (play: any) => (
    <button
      key={play.id}
      onClick={() => navigate('community-detail', { play, userRole: activeTab })}
      className="w-full bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-14 h-14 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[14px] flex items-center justify-center text-[28px] flex-shrink-0">
          {play.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h3 className="text-[#1A1A1A] font-bold text-[15px]">{play.sport}</h3>
            <span className={`px-2.5 py-1 rounded-[8px] text-[11px] font-bold ${
              play.status === 'Open' 
                ? 'bg-[#0A6659]/10 text-[#0A6659]' 
                : play.status === 'Full'
                ? 'bg-[#FF8A00]/10 text-[#FF8A00]'
                : 'bg-[#E5E5EA] text-[#6B7280]'
            }`}>
              {play.status}
            </span>
          </div>
          <p className="text-[#6B7280] text-[13px]">KhelKud - {play.facility}</p>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
          <Calendar className="w-4 h-4" />
          <span>{play.date}</span>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
          <Clock className="w-4 h-4" />
          <span>{play.time}</span>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
            <MapPin className="w-4 h-4" />
            <span>{play.distance}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4 text-[#0A6659]" />
            <span className="text-[13px] font-bold text-[#1A1A1A]">{play.joinedPlayers}/{play.requiredPlayers}</span>
          </div>
        </div>
      </div>

      <div className="w-full h-1.5 bg-[#E5E5EA] rounded-full overflow-hidden mb-3">
        <div 
          className="h-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-full transition-all"
          style={{ width: `${(play.joinedPlayers / play.requiredPlayers) * 100}%` }}
        />
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-[#E5E5EA]">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-[11px]">
            👤
          </div>
          <span className="text-[#6B7280] text-[13px]">{play.organizer}</span>
        </div>
        <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
      </div>
    </button>
  );

  return (
    <div className="h-full overflow-y-auto bg-[#F8F9FA]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] pt-[56px] pb-4 border-b border-[#E5E5EA]">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('home')}
            className="w-10 h-10 rounded-[10px] bg-[#F8F9FA] flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-[#1A1A1A]" strokeWidth={2.5} />
          </button>
          <h1 className="text-[#1A1A1A] flex-1 text-center font-bold text-[18px]">Community</h1>
          <button
            onClick={() => navigate('create-community-play')}
            className="w-10 h-10 flex items-center justify-center bg-[#0A6659] text-white rounded-[10px] shadow-md"
          >
            <Plus className="w-5 h-5" strokeWidth={2.5} />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-4">
          <Search className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[16px] h-[16px] text-[#8E8E93]" strokeWidth={2} />
          <input
            type="text"
            placeholder="Search by sport, facility..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[42px] pl-[40px] pr-[14px] bg-[#F8F9FA] rounded-[12px] text-[#1A1A1A] placeholder:text-[#8E8E93] text-[14px] outline-none border border-[#E5E5EA] focus:border-[#0A6659]"
          />
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 bg-[#F8F9FA] p-1 rounded-[12px]">
          <button
            onClick={() => setActiveTab('discover')}
            className={`flex-1 py-[10px] rounded-[10px] font-semibold text-[14px] transition-all ${
              activeTab === 'discover'
                ? 'bg-white text-[#0A6659] shadow-sm'
                : 'text-[#6B7280]'
            }`}
          >
            Discover
          </button>
          <button
            onClick={() => setActiveTab('hosting')}
            className={`flex-1 py-[10px] rounded-[10px] font-semibold text-[14px] transition-all ${
              activeTab === 'hosting'
                ? 'bg-white text-[#0A6659] shadow-sm'
                : 'text-[#6B7280]'
            }`}
          >
            Hosting ({hostingPlays.length})
          </button>
          <button
            onClick={() => setActiveTab('joined')}
            className={`flex-1 py-[10px] rounded-[10px] font-semibold text-[14px] transition-all ${
              activeTab === 'joined'
                ? 'bg-white text-[#0A6659] shadow-sm'
                : 'text-[#6B7280]'
            }`}
          >
            Joined ({joinedPlays.length})
          </button>
        </div>
      </div>

      <div className="px-[18px] pt-4 pb-[100px]">
        {activeTab === 'discover' && (
          <div className="space-y-3">
            {discoverPlays.map(renderCommunityCard)}
          </div>
        )}

        {activeTab === 'hosting' && (
          <div className="space-y-3">
            {hostingPlays.length > 0 ? (
              hostingPlays.map(renderCommunityCard)
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-white border border-[#E5E5EA] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-[#8E8E93]" />
                </div>
                <p className="text-[#6B7280] mb-4 text-[14px]">You haven't created any community plays yet</p>
                <button
                  onClick={() => navigate('create-community-play')}
                  className="px-6 py-3 bg-[#0A6659] text-white rounded-[12px] font-bold shadow-md text-[14px]"
                >
                  Create Community Play
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'joined' && (
          <div className="space-y-3">
            {joinedPlays.length > 0 ? (
              joinedPlays.map(renderCommunityCard)
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-white border border-[#E5E5EA] flex items-center justify-center mx-auto mb-4">
                  <Users className="w-10 h-10 text-[#8E8E93]" />
                </div>
                <p className="text-[#6B7280] mb-4 text-[14px]">You haven't joined any community plays yet</p>
                <button
                  onClick={() => setActiveTab('discover')}
                  className="px-6 py-3 bg-[#0A6659] text-white rounded-[12px] font-bold shadow-md text-[14px]"
                >
                  Discover Plays
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
