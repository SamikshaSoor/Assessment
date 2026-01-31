import { ArrowLeft, Star, MapPin } from 'lucide-react';
import { useState } from 'react';

interface BranchesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function BranchesScreen({ navigate }: BranchesScreenProps) {
  const [hoveredSport, setHoveredSport] = useState<string | null>(null);
  const branches = [
    {
      name: 'Dharampeth',
      location: '45 West High Court Road, Dharampeth',
      rating: 4.7,
      indoorSports: [
        { name: 'Badminton', icon: '🏸' },
        { name: 'Table Tennis', icon: '🏓' },
        { name: 'Squash', icon: '🎾' },
        { name: 'Swimming', icon: '🏊' },
      ],
      outdoorSports: [
        { name: 'Cricket', icon: '🏏' },
        { name: 'Football', icon: '⚽' },
        { name: 'Tennis', icon: '🎾' },
        { name: 'Basketball', icon: '🏀' },
      ],
    },
    {
      name: 'Manish Nagar',
      location: 'Plot No 12, Manish Nagar Main Road',
      rating: 4.6,
      indoorSports: [
        { name: 'Badminton', icon: '🏸' },
        { name: 'Table Tennis', icon: '🏓' },
        { name: 'Basketball', icon: '🏀' },
        { name: 'Volleyball', icon: '🏐' },
      ],
      outdoorSports: [
        { name: 'Cricket', icon: '🏏' },
        { name: 'Football', icon: '⚽' },
        { name: 'Tennis', icon: '🎾' },
      ],
    },
    {
      name: 'Mankapur',
      location: '22 Main Road, Near Railway Station',
      rating: 4.8,
      indoorSports: [
        { name: 'Badminton', icon: '🏸' },
        { name: 'Swimming', icon: '🏊' },
        { name: 'Squash', icon: '🎾' },
      ],
      outdoorSports: [
        { name: 'Cricket', icon: '🏏' },
        { name: 'Football', icon: '⚽' },
        { name: 'Tennis', icon: '🎾' },
        { name: 'Basketball', icon: '🏀' },
      ],
    },
    {
      name: 'Ayodhya Nagar',
      location: 'Central Avenue, Ayodhya Nagar',
      rating: 4.5,
      indoorSports: [
        { name: 'Badminton', icon: '🏸' },
        { name: 'Table Tennis', icon: '🏓' },
        { name: 'Gym', icon: '💪' },
      ],
      outdoorSports: [
        { name: 'Cricket', icon: '🏏' },
        { name: 'Football', icon: '⚽' },
        { name: 'Basketball', icon: '🏀' },
      ],
    },
  ];

  return (
    <div className="h-full flex flex-col bg-[#FAFBFC]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white border-b border-[#ECEFF2] px-[18px] py-4">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('home')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">KhelKud Branches</h2>
            <p className="text-[#718096] text-[13px]">{branches.length} locations across Nagpur</p>
          </div>
        </div>
      </div>

      {/* Branch List */}
      <div className="flex-1 overflow-y-auto px-[18px] pt-5 pb-[100px]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="space-y-4">
          {branches.map((branch, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-[18px] p-[16px] border border-[#ECEFF2]"
              style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}
            >
              {/* Branch Header */}
              <div className="mb-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-[#39434F] flex-1">{branch.name}</h3>
                  <div className="flex items-center gap-1 bg-[#E8F5F1] px-[10px] py-[4px] rounded-[8px]">
                    <Star className="w-4 h-4 text-[#0A6659] fill-[#0A6659]" />
                    <span className="text-[#0A6659] font-semibold text-[13px]">{branch.rating}</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 text-[#718096] flex-shrink-0 mt-[2px]" />
                  <p className="text-[#718096] text-[13px] leading-relaxed">{branch.location}</p>
                </div>
              </div>

              {/* Indoor Sports */}
              <div className="mb-3">
                <div className="text-[#39434F] font-medium text-[13px] mb-2 px-1">Indoor Sports</div>
                <div className="flex flex-wrap gap-2">
                  {branch.indoorSports.map((sport, sportIdx) => {
                    const sportKey = `indoor-${idx}-${sportIdx}`;
                    return (
                      <div key={sportIdx} className="relative">
                        <button
                          onClick={() => navigate('booking', { sport: sport.name, branch: branch.name })}
                          onMouseEnter={() => setHoveredSport(sportKey)}
                          onMouseLeave={() => setHoveredSport(null)}
                          className="w-[44px] h-[44px] bg-gradient-to-br from-[#E8F5F1] to-[#D4F1E8] rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                          style={{ boxShadow: '0 2px 6px rgba(10, 102, 89, 0.08)' }}
                        >
                          <span className="text-[20px]">{sport.icon}</span>
                        </button>
                        {/* Tooltip */}
                        {hoveredSport === sportKey && (
                          <div 
                            className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+6px)] bg-gradient-to-br from-[#E8F5F1] to-[#D4F1E8] px-[10px] py-[6px] rounded-[10px] whitespace-nowrap z-10 pointer-events-none"
                            style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.15)' }}
                          >
                            <span className="text-[#0A6659] font-medium text-[11px]">{sport.name}</span>
                            {/* Arrow */}
                            <div 
                              className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
                              style={{
                                borderLeft: '4px solid transparent',
                                borderRight: '4px solid transparent',
                                borderTop: '4px solid #D4F1E8',
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Outdoor Sports */}
              <div>
                <div className="text-[#39434F] font-medium text-[13px] mb-2 px-1">Outdoor Sports</div>
                <div className="flex flex-wrap gap-2">
                  {branch.outdoorSports.map((sport, sportIdx) => {
                    const sportKey = `outdoor-${idx}-${sportIdx}`;
                    return (
                      <div key={sportIdx} className="relative">
                        <button
                          onClick={() => navigate('booking', { sport: sport.name, branch: branch.name })}
                          onMouseEnter={() => setHoveredSport(sportKey)}
                          onMouseLeave={() => setHoveredSport(null)}
                          className="w-[44px] h-[44px] bg-gradient-to-br from-[#E6F3FF] to-[#CCE7FF] rounded-full flex items-center justify-center transition-all hover:scale-110 active:scale-95"
                          style={{ boxShadow: '0 2px 6px rgba(30, 144, 255, 0.08)' }}
                        >
                          <span className="text-[20px]">{sport.icon}</span>
                        </button>
                        {/* Tooltip */}
                        {hoveredSport === sportKey && (
                          <div 
                            className="absolute left-1/2 -translate-x-1/2 bottom-[calc(100%+6px)] bg-gradient-to-br from-[#E6F3FF] to-[#CCE7FF] px-[10px] py-[6px] rounded-[10px] whitespace-nowrap z-10 pointer-events-none"
                            style={{ boxShadow: '0 4px 12px rgba(30, 144, 255, 0.15)' }}
                          >
                            <span className="text-[#1E5BA8] font-medium text-[11px]">{sport.name}</span>
                            {/* Arrow */}
                            <div 
                              className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0"
                              style={{
                                borderLeft: '4px solid transparent',
                                borderRight: '4px solid transparent',
                                borderTop: '4px solid #CCE7FF',
                              }}
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
