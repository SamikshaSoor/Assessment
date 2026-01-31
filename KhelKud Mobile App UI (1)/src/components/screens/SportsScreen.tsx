import { Search, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useState } from 'react';

interface SportsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function SportsScreen({ navigate }: SportsScreenProps) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', 'Outdoor', 'Indoor', 'Racquet', 'Ball Sports', 'Water'];

  const allSports = [
    { name: 'Badminton', category: 'Racquet', icon: '🏸', type: 'Indoor', rating: 4.8, venues: 12 },
    { name: 'Football', category: 'Ball Sports', icon: '⚽', type: 'Outdoor', rating: 4.9, venues: 8 },
    { name: 'Cricket', category: 'Ball Sports', icon: '🏏', type: 'Outdoor', rating: 4.7, venues: 10 },
    { name: 'Tennis', category: 'Racquet', icon: '🎾', type: 'Outdoor', rating: 4.6, venues: 6 },
    { name: 'Swimming', category: 'Water', icon: '🏊', type: 'Indoor', rating: 4.8, venues: 5 },
    { name: 'Basketball', category: 'Ball Sports', icon: '🏀', type: 'Indoor', rating: 4.7, venues: 7 },
    { name: 'Volleyball', category: 'Ball Sports', icon: '🏐', type: 'Outdoor', rating: 4.5, venues: 4 },
    { name: 'Table Tennis', category: 'Racquet', icon: '🏓', type: 'Indoor', rating: 4.6, venues: 8 },
    { name: 'Squash', category: 'Racquet', icon: '🎾', type: 'Indoor', rating: 4.4, venues: 3 },
    { name: 'Baseball', category: 'Ball Sports', icon: '⚾', type: 'Outdoor', rating: 4.3, venues: 2 },
    { name: 'Hockey', category: 'Ball Sports', icon: '🏑', type: 'Outdoor', rating: 4.5, venues: 5 },
    { name: 'Gym', category: 'Fitness', icon: '💪', type: 'Indoor', rating: 4.9, venues: 15 },
  ];

  const filteredSports = selectedCategory === 'All'
    ? allSports
    : allSports.filter(s => s.category === selectedCategory || s.type === selectedCategory);

  return (
    <div className="h-full overflow-y-auto bg-[#F8F9FA]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="px-[18px] pt-[56px] pb-[100px]">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-5">
          <button
            onClick={() => navigate('home')}
            className="w-10 h-10 rounded-[10px] bg-white flex items-center justify-center shadow-sm border border-[#E5E5EA]"
          >
            <ChevronLeft className="w-5 h-5 text-[#1A1A1A]" strokeWidth={2.5} />
          </button>
          <h1 className="text-[#1A1A1A] font-bold text-[18px]">All Sports</h1>
          <div className="w-10" />
        </div>

        {/* Search Bar */}
        <div className="relative mb-5">
          <Search className="absolute left-[14px] top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#8E8E93]" strokeWidth={2} />
          <input
            type="text"
            placeholder="Search sports..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-[44px] pl-[42px] pr-[14px] bg-white rounded-[12px] text-[#1A1A1A] placeholder:text-[#8E8E93] text-[14px] outline-none border border-[#E5E5EA] focus:border-[#0A6659]"
          />
        </div>

        {/* Category Pills */}
        <div className="mb-5">
          <h3 className="text-[#1A1A1A] font-bold text-[18px] mb-3">Categories</h3>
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

        {/* All Sports */}
        <div className="mb-5">
          <h3 className="text-[#1A1A1A] font-bold text-[18px] mb-3">
            {selectedCategory === 'All' ? 'All Sports' : selectedCategory}
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {filteredSports.map((sport, idx) => (
              <button
                key={idx}
                onClick={() => navigate('facilities', { sport: sport.name })}
                className="bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[12px] flex items-center justify-center text-[28px] mb-3">
                  {sport.icon}
                </div>
                <h4 className="text-[#1A1A1A] font-bold text-[15px] mb-1">{sport.name}</h4>
                <div className="flex items-center gap-2 text-[12px] text-[#6B7280] mb-1">
                  <Star className="w-3 h-3 text-[#FF8A00]" fill="#FF8A00" />
                  <span className="font-semibold">{sport.rating}</span>
                </div>
                <div className="text-[12px] text-[#8E8E93]">
                  {sport.type} • {sport.venues} venues
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
