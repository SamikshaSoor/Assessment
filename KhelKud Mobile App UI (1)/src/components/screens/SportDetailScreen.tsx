import { ArrowLeft, Star, MapPin, Info } from 'lucide-react';

interface SportDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  sport: any;
  facility: any;
  isMember: boolean;
}

export default function SportDetailScreen({ navigate, sport, facility, isMember }: SportDetailScreenProps) {
  const memberPrice = 0;
  const nonMemberPrice = facility?.pricePerHour || 800;

  return (
    <div className="h-full flex flex-col bg-white">
      {/* Hero Image */}
      <div className="relative h-[200px] bg-gradient-to-br from-[#0A6659] to-[#1E90FF] flex-shrink-0">
        <button
          onClick={() => navigate('facilities', { sport })}
          className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-white/20 backdrop-blur rounded-full"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        
        <div className="absolute inset-0 flex items-center justify-center text-white text-[72px]">
          {sport?.icon || '🏸'}
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        
        <div className="px-[18px] pb-[20px]">
          {/* Title & Rating */}
          <div className="py-5 border-b border-[#ECEFF2]">
            <h1 className="text-[#39434F] mb-1">{sport?.name || 'Badminton'}</h1>
            <p className="text-[#718096] mb-3">
              KhelKud - {facility?.branch || 'Dharampeth'}
            </p>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-5 h-5 fill-[#FF8A00] text-[#FF8A00]" />
                <span className="text-[#39434F] font-semibold">{facility?.rating || 4.8}</span>
                <span className="text-[#718096] text-[14px]">({facility?.reviews || 234} reviews)</span>
              </div>
              <div className="flex items-center gap-1 text-[#718096] text-[14px]">
                <MapPin className="w-4 h-4" />
                <span>{facility?.distance || '2.3 km'}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="py-5 border-b border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-3">About KhelKud - {facility?.branch || 'Dharampeth'}</h3>
            <p className="text-[#718096] text-[14px] leading-relaxed">
              Professional-grade {sport?.name?.toLowerCase() || 'badminton'} facility with premium equipment, 
              excellent lighting, and climate control. Part of the KhelKud sports complex offering 
              world-class amenities across all our branches.
            </p>
          </div>

          {/* Features */}
          <div className="py-5 border-b border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-4">Features & Amenities</h3>
            <div className="grid grid-cols-2 gap-3">
              {[
                { icon: '🏆', text: 'Premium Court' },
                { icon: '🚿', text: 'Changing Room' },
                { icon: '💧', text: 'Water & Towels' },
                { icon: '🅿️', text: 'Free Parking' },
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[12px]">
                  <span className="text-[24px]">{item.icon}</span>
                  <span className="text-[#39434F] text-[14px]">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment */}
          <div className="py-5 border-b border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-3">Equipment Details</h3>
            <div className="space-y-2 text-[14px]">
              <div className="flex items-center gap-2 text-[#718096]">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full" />
                <span>Court Type: Professional synthetic</span>
              </div>
              <div className="flex items-center gap-2 text-[#718096]">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full" />
                <span>Net: Yonex tournament grade</span>
              </div>
              <div className="flex items-center gap-2 text-[#718096]">
                <div className="w-1.5 h-1.5 bg-[#0A6659] rounded-full" />
                <span>Lighting: LED professional</span>
              </div>
            </div>
          </div>

          {/* Rules */}
          <div className="py-5 border-b border-[#ECEFF2]">
            <h3 className="text-[#39434F] mb-3">Rules & Guidelines</h3>
            <div className="space-y-2 text-[14px]">
              <div className="flex items-start gap-2 text-[#718096]">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Slot duration: {sport?.name === 'Badminton' ? '1 hour' : '30 minutes'}</span>
              </div>
              <div className="flex items-start gap-2 text-[#718096]">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Maximum 4 players per court</span>
              </div>
              <div className="flex items-start gap-2 text-[#718096]">
                <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Sports shoes mandatory</span>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="py-5">
            <h3 className="text-[#39434F] mb-4">Pricing</h3>
            
            <div className="space-y-3">
              {/* Member Price */}
              <div className={`p-4 rounded-[14px] border-2 ${isMember ? 'border-[#0A6659] bg-[#E8F5F1]' : 'border-[#ECEFF2] bg-white'}`}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 bg-[#0A6659] rounded-full flex items-center justify-center text-white text-[12px]">
                      ✓
                    </div>
                    <span className="text-[#39434F] font-semibold">Member Price</span>
                  </div>
                  <div className="text-[#0A6659] font-semibold">FREE</div>
                </div>
                <p className="text-[#718096] text-[12px]">Book unlimited slots with membership</p>
              </div>

              {/* Non-Member Price */}
              <div className="p-4 rounded-[14px] border-2 border-[#ECEFF2] bg-white">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[#39434F] font-semibold">Non-Member Price</span>
                  <div className="text-[#39434F] font-semibold">₹{nonMemberPrice}/hr</div>
                </div>
                <p className="text-[#718096] text-[12px]">Pay per booking</p>
              </div>
            </div>

            {!isMember && (
              <div className="text-center mt-4">
                <button
                  onClick={() => navigate('membership')}
                  className="w-full py-3 bg-[#FFF7ED] text-[#FF8A00] rounded-[12px] font-medium text-[14px]"
                >
                  Save money - Buy Membership
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom CTA - Fixed at bottom */}
      <div className="flex-shrink-0 px-[18px] py-3 pb-[24px] bg-white border-t border-[#ECEFF2] pt-[12px] pr-[18px] pl-[18px]">
        <button
          onClick={() => navigate('booking', { sport, facility })}
          className="w-full h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium text-center"
        >
          Book Slot
        </button>
      </div>
    </div>
  );
}
