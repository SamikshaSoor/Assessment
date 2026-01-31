import { Search, MapPin, ChevronRight, ChevronDown, Crown, Building2, Star } from 'lucide-react';
import { useState } from 'react';

interface HomeScreenProps {
  navigate: (screen: string, data?: any) => void;
  isMember: boolean;
}

export default function HomeScreen({ navigate, isMember }: HomeScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const categories = ['All', 'Outdoor', 'Indoor', 'Racquet', 'Ball Sports', 'Water'];

  const sports = [
    { name: 'Badminton', icon: '🏸', venues: 12, rating: 4.8 },
    { name: 'Football', icon: '⚽', venues: 8, rating: 4.9 },
    { name: 'Cricket', icon: '🏏', venues: 10, rating: 4.7 },
    { name: 'Tennis', icon: '🎾', venues: 6, rating: 4.6 },
    { name: 'Swimming', icon: '🏊', venues: 5, rating: 4.8 },
    { name: 'Basketball', icon: '🏀', venues: 7, rating: 4.7 },
  ];

  const communityPlays = [
    {
      name: 'Football Match',
      date: 'Dec 15',
      icon: '⚽',
      branch: 'Dharampeth',
      players: '6/10',
      organizer: 'Rahul Kumar',
      distance: '1.2 km away',
    },
    {
      name: 'Badminton Doubles',
      date: 'Dec 20',
      icon: '🏸',
      branch: 'Manish Nagar',
      players: '2/4',
      organizer: 'Priya Singh',
      distance: '2.3 km away',
    },
  ];

  const facilityUpdates = [
    {
      type: 'New Sport',
      title: 'Pickleball Courts Added',
      description: 'Now available at Dharampeth branch',
      icon: '🏓',
      time: '2 days ago',
    },
    {
      type: 'Event',
      title: 'Weekend Tournament',
      description: 'Badminton Championship on Dec 15-17',
      icon: '🏆',
      time: '3 days ago',
    },
    {
      type: 'New Branch',
      title: 'Mankapur Branch Opening',
      description: 'Grand opening with 50% off for first month',
      icon: '🎉',
      time: '5 days ago',
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F8F9FA]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="px-[18px] pt-[56px] pb-[100px]">
        
        {/* Location Header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <div className="text-[#8E8E93] text-[12px] mb-1">Your location</div>
            <button className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-[#0A6659]" strokeWidth={2.5} />
              <span className="text-[#1A1A1A] font-bold text-[16px]">Nagpur</span>
              <ChevronDown className="w-4 h-4 text-[#1A1A1A]" />
            </button>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate('branches')}
              className="w-10 h-10 rounded-[10px] bg-white flex items-center justify-center shadow-sm border border-[#E5E5EA]"
            >
              <Building2 className="w-5 h-5 text-[#1E90FF]" strokeWidth={2} />
            </button>
            {isMember ? (
              <button
                onClick={() => navigate('payment-history')}
                className="w-10 h-10 rounded-[10px] bg-gradient-to-br from-[#FDB44B] to-[#FF8A00] flex items-center justify-center shadow-md"
              >
                <Crown className="w-5 h-5 text-white" strokeWidth={2} />
              </button>
            ) : (
              <button
                onClick={() => navigate('payment-history')}
                className="w-10 h-10 rounded-[10px] bg-white flex items-center justify-center shadow-sm border border-[#E5E5EA]"
              >
                <Crown className="w-5 h-5 text-[#FF8A00]" strokeWidth={2} />
              </button>
            )}
          </div>
        </div>

        {/* Search Bar */}
        <div className="relative mb-5">
          <Search className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#8E8E93]" strokeWidth={2} />
          <input
            type="text"
            placeholder="Search sports, branches..."
            className="w-full h-[44px] pl-[42px] pr-[14px] bg-white rounded-[12px] text-[#1A1A1A] placeholder:text-[#8E8E93] text-[14px] outline-none border border-[#E5E5EA] focus:border-[#0A6659]"
          />
        </div>

        {/* Category Pills */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1A1A1A] font-bold text-[18px]">Categories</h3>
            <button 
              onClick={() => navigate('sports')}
              className="flex items-center gap-1 text-[#0A6659] text-[14px] font-semibold"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="flex gap-2 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 px-[18px] py-[10px] rounded-[10px] text-[14px] font-semibold transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0A6659] text-white shadow-md'
                    : 'bg-white text-[#6B7280] border border-[#E5E5EA]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Banner */}
        <button
          onClick={() => navigate('membership')}
          className="w-full bg-gradient-to-r from-[#FDB44B] to-[#FF8A00] rounded-[16px] p-5 mb-5 text-left shadow-md"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full mb-2">
                <Star className="w-3 h-3 text-white" fill="white" />
                <span className="text-white text-[11px] font-bold uppercase tracking-wide">50% Off</span>
              </div>
              <h3 className="text-white text-[20px] font-bold mb-1.5">
                New Year Special
              </h3>
              <p className="text-white/90 text-[13px]">
                Get annual membership discount!
              </p>
            </div>
            <div className="text-[48px] leading-none">🎉</div>
          </div>
        </button>

        {/* Popular Sports */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1A1A1A] font-bold text-[18px]">Popular Sports</h3>
            <button 
              onClick={() => navigate('sports')}
              className="flex items-center gap-1 text-[#0A6659] text-[14px] font-semibold"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {sports.slice(0, 4).map((sport, idx) => (
              <button
                key={idx}
                onClick={() => navigate('facilities', { sport: sport.name })}
                className="bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[12px] flex items-center justify-center text-[28px] mb-3">
                  {sport.icon}
                </div>
                <h4 className="text-[#1A1A1A] text-[15px] font-bold mb-1">{sport.name}</h4>
                <div className="flex items-center gap-2 text-[12px] text-[#6B7280]">
                  <Star className="w-3 h-3 text-[#FF8A00]" fill="#FF8A00" />
                  <span className="font-semibold">{sport.rating}</span>
                  <span>•</span>
                  <span>{sport.venues} venues</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Community Banner */}
        <button
          onClick={() => navigate('community')}
          className="w-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-[16px] p-5 mb-5 text-left shadow-md"
        >
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <h3 className="text-white text-[18px] font-bold mb-1">
                Join Community Plays
              </h3>
              <p className="text-white/90 text-[13px]">
                Find players & split costs
              </p>
            </div>
            <div className="text-[40px] leading-none">👥</div>
          </div>
        </button>

        {/* Community Plays */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1A1A1A] font-bold text-[18px]">Community Plays</h3>
            <button 
              onClick={() => navigate('community')}
              className="flex items-center gap-1 text-[#0A6659] text-[14px] font-semibold"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {communityPlays.map((play, idx) => (
              <button
                key={idx}
                onClick={() => navigate('community')}
                className="w-full bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[12px] flex items-center justify-center text-[24px] flex-shrink-0">
                    {play.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-[#1A1A1A] font-bold text-[15px] mb-1">{play.name}</h4>
                    <div className="flex items-center gap-2 text-[13px] text-[#6B7280] mb-2">
                      <span>{play.date}</span>
                      <span>•</span>
                      <span>{play.branch}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-[13px]">
                        <span className="text-[#6B7280]">👤 {play.organizer}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="bg-[#0A6659]/10 text-[#0A6659] px-2.5 py-1 rounded-[8px] text-[12px] font-bold">
                          {play.players}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* What's New */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[#1A1A1A] font-bold text-[18px]">What's New</h3>
            <button 
              onClick={() => navigate('latest-updates')}
              className="flex items-center gap-1 text-[#0A6659] text-[14px] font-semibold"
            >
              View all
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
          <div className="space-y-3">
            {facilityUpdates.map((update, idx) => (
              <button
                key={idx}
                onClick={() => navigate('latest-updates')}
                className="w-full bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 bg-[#F8F9FA] rounded-[12px] flex items-center justify-center text-[24px] flex-shrink-0">
                    {update.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[#1A1A1A] font-bold text-[14px]">{update.title}</span>
                      <span className="text-[#8E8E93] text-[12px]">{update.time}</span>
                    </div>
                    <p className="text-[#6B7280] text-[13px]">{update.description}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8E8E93] flex-shrink-0 mt-1" />
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
