import { ArrowLeft } from 'lucide-react';

interface AdminSportAvailabilityScreenProps {
  navigate: (screen: string) => void;
  sport?: any;
}

export default function AdminSportAvailabilityScreen({ navigate, sport }: AdminSportAvailabilityScreenProps) {
  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-sports')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Sport Availability</h2>
        </div>
      </div>

      <div className="px-[18px] py-5">
        <div className="bg-white rounded-[12px] p-5 border border-[#ECEFF2]">
          <p className="text-[#39434F]">Sport: {sport?.name || 'N/A'}</p>
        </div>
      </div>
    </div>
  );
}
