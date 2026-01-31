import { ArrowLeft, Search, SlidersHorizontal } from 'lucide-react';

interface CategorySportsListScreenProps {
  navigate: (screen: string, data?: any) => void;
  category: string;
}

export default function CategorySportsListScreen({ navigate, category }: CategorySportsListScreenProps) {

  const allSports = [
    { name: 'Badminton', category: 'Indoor', icon: '🏸' },
    { name: 'Table Tennis', category: 'Indoor', icon: '🏓' },
    { name: 'Squash', category: 'Indoor', icon: '🎾' },
    { name: 'Basketball', category: 'Indoor', icon: '🏀' },
    { name: 'Swimming', category: 'Indoor', icon: '🏊' },
    { name: 'Gym', category: 'Indoor', icon: '💪' },
    { name: 'Football', category: 'Outdoor', icon: '⚽' },
    { name: 'Cricket', category: 'Outdoor', icon: '🏏' },
    { name: 'Tennis', category: 'Outdoor', icon: '🎾' },
    { name: 'Volleyball', category: 'Outdoor', icon: '🏐' },
    { name: 'Baseball', category: 'Outdoor', icon: '⚾' },
    { name: 'Hockey', category: 'Outdoor', icon: '🏑' },
    { name: 'Badminton', category: 'Racquet', icon: '🏸' },
    { name: 'Tennis', category: 'Racquet', icon: '🎾' },
    { name: 'Table Tennis', category: 'Racquet', icon: '🏓' },
    { name: 'Squash', category: 'Racquet', icon: '🎾' },
    { name: 'Football', category: 'Ball Sports', icon: '⚽' },
    { name: 'Cricket', category: 'Ball Sports', icon: '🏏' },
    { name: 'Basketball', category: 'Ball Sports', icon: '🏀' },
    { name: 'Volleyball', category: 'Ball Sports', icon: '🏐' },
    { name: 'Baseball', category: 'Ball Sports', icon: '⚾' },
    { name: 'Hockey', category: 'Ball Sports', icon: '🏑' },
    { name: 'Swimming', category: 'Water', icon: '🏊' },
    { name: 'Water Polo', category: 'Water', icon: '🤽' },
    { name: 'Gym', category: 'Fitness', icon: '💪' },
    { name: 'Yoga', category: 'Fitness', icon: '🧘' },
    { name: 'Cycling', category: 'Fitness', icon: '🚴' },
  ];

  const filteredSports = category === 'All'
    ? allSports
    : allSports.filter(s => s.category === category);

  // Remove duplicates
  const uniqueSports = filteredSports.filter(
    (sport, index, self) => index === self.findIndex(s => s.name === sport.name)
  );

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <button onClick={() => navigate('home')} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-[#718096]" />
            </button>
            <h2 className="text-[#39434F]">{category} Sports</h2>
          </div>
          <button
            onClick={() => navigate('filters', { filterType: 'sports' })}
            className="w-10 h-10 flex items-center justify-center bg-[#0A6659] rounded-[10px] flex-shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
          <input
            type="text"
            placeholder="Search sports..."
            className="w-full h-[44px] pl-12 pr-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] placeholder:text-[#718096]"
          />
        </div>
      </div>

      {/* Sports Grid */}
      <div className="px-[18px] py-5">
        <div className="text-[#718096] text-[14px] mb-4">
          {uniqueSports.length} sports found
        </div>

        <div className="grid grid-cols-3 gap-3">
          {uniqueSports.map((sport, idx) => (
            <button
              key={idx}
              onClick={() => navigate('facilities', { sport })}
              className="bg-white rounded-[16px] p-4 flex flex-col items-center gap-3 border border-[#ECEFF2] hover:border-[#0A6659] transition-colors"
            >
              <div className="w-12 h-12 flex items-center justify-center text-[28px] bg-[#F5F6F8] rounded-full">
                {sport.icon}
              </div>
              <div className="text-center">
                <div className="text-[#39434F] text-[14px] font-medium leading-tight">{sport.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
