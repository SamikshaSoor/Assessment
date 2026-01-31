import { ArrowLeft, MapPin, Star, SlidersHorizontal } from 'lucide-react';

interface FacilityListScreenProps {
  navigate: (screen: string, data?: any) => void;
  sport: any;
}

export default function FacilityListScreen({ navigate, sport }: FacilityListScreenProps) {

  const branches = [
    {
      name: 'KhelKud',
      branch: 'Dharampeth',
      rating: 4.9,
      reviews: 456,
      distance: '2.3 km',
      pricePerHour: 800,
      nextSlot: '6:00 PM',
      sports: ['🏸', '🎾', '🏐', '⚽', '🏀'],
      image: '',
      type: 'Indoor & Outdoor'
    },
    {
      name: 'KhelKud',
      branch: 'Manish Nagar',
      rating: 4.8,
      reviews: 389,
      distance: '3.1 km',
      pricePerHour: 800,
      nextSlot: '7:00 PM',
      sports: ['🏸', '🎾', '🏓', '🏐'],
      image: '',
      type: 'Indoor & Outdoor'
    },
    {
      name: 'KhelKud',
      branch: 'Mankapur',
      rating: 4.7,
      reviews: 321,
      distance: '4.5 km',
      pricePerHour: 800,
      nextSlot: '5:30 PM',
      sports: ['🏸', '⚽', '🏀', '🏏'],
      image: '',
      type: 'Outdoor'
    },
    {
      name: 'KhelKud',
      branch: 'Ayodhya Nagar',
      rating: 4.8,
      reviews: 298,
      distance: '1.8 km',
      pricePerHour: 800,
      nextSlot: '8:00 PM',
      sports: ['🏸', '🎾', '🏐'],
      image: '',
      type: 'Indoor'
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3 flex-1">
            <button onClick={() => navigate('sports')} className="p-2 -ml-2">
              <ArrowLeft className="w-5 h-5 text-[#718096]" />
            </button>
            <div>
              <h2 className="text-[#39434F]">{sport?.name || 'Badminton'}</h2>
              <p className="text-[#718096] text-[13px]">Choose a branch</p>
            </div>
          </div>
          <button
            onClick={() => navigate('filters', { filterType: 'facilities' })}
            className="w-10 h-10 flex items-center justify-center bg-[#0A6659] rounded-[10px] flex-shrink-0"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </button>
        </div>
        
        {/* Search */}
        <input
          type="text"
          placeholder="Search branches..."
          className="w-full h-[44px] px-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] placeholder:text-[#718096]"
        />
      </div>

      {/* Branches List */}
      <div className="px-[18px] py-5">
        <div className="text-[#718096] text-[14px] mb-4">
          {branches.length} KhelKud branches available
        </div>
        
        <div className="space-y-4">
          {branches.map((branch, idx) => (
            <button
              key={idx}
              onClick={() => navigate('sport-detail', { sport, facility: branch })}
              className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2] hover:border-[#0A6659] transition-colors"
            >
              {/* Image */}
              <div className="h-[140px] bg-gradient-to-br from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-white relative">
                <div className="text-[48px]">{sport?.icon || '🏸'}</div>
                <div className="absolute top-3 left-3 bg-white/20 backdrop-blur px-3 py-1 rounded-full">
                  <span className="text-white text-[12px] font-medium">KhelKud</span>
                </div>
              </div>
              
              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 text-left">
                    <h3 className="text-[#39434F] font-semibold mb-1">
                      KhelKud - {branch.branch}
                    </h3>
                    <div className="flex items-center gap-1 text-[12px] text-[#718096]">
                      <MapPin className="w-3 h-3" />
                      <span>{branch.distance} away</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 bg-[#FFF7ED] rounded-[8px]">
                    <Star className="w-4 h-4 fill-[#FF8A00] text-[#FF8A00]" />
                    <span className="text-[#39434F] text-[14px] font-semibold">{branch.rating}</span>
                  </div>
                </div>

                {/* Sports Icons */}
                <div className="flex items-center gap-2 mb-3">
                  {branch.sports.slice(0, 5).map((icon, i) => (
                    <div key={i} className="w-8 h-8 flex items-center justify-center bg-[#F5F6F8] rounded-full text-[16px]">
                      {icon}
                    </div>
                  ))}
                  <span className="text-[#718096] text-[12px] ml-1">{branch.type}</span>
                </div>

                {/* Price & Next Slot */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                  <div>
                    <div className="text-[#0A6659] font-semibold">₹{branch.pricePerHour}/hr</div>
                    <div className="text-[#718096] text-[12px]">Standard price</div>
                  </div>
                  <div className="text-right">
                    <div className="text-[#39434F] text-[14px] font-medium">Next Slot</div>
                    <div className="text-[#0A6659] text-[14px] font-semibold">{branch.nextSlot}</div>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
