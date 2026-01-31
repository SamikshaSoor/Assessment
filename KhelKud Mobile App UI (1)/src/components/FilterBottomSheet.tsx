import BottomSheet from './BottomSheet';

interface FilterBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'sports' | 'facilities' | 'events';
}

export default function FilterBottomSheet({ isOpen, onClose, type }: FilterBottomSheetProps) {
  const getSportsFilters = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Category</h4>
        <div className="grid grid-cols-2 gap-2">
          {['Outdoor', 'Indoor', 'Racquet', 'Ball Sports', 'Water', 'Fitness'].map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Availability</h4>
        <div className="space-y-2">
          {['All', 'Available Today', 'Available This Week'].map((opt) => (
            <label key={opt} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[10px] cursor-pointer">
              <input type="radio" name="availability" className="w-4 h-4 text-[#0A6659]" />
              <span className="text-[#39434F] text-[14px]">{opt}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  const getFacilityFilters = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Distance</h4>
        <div className="grid grid-cols-2 gap-2">
          {['< 1 km', '1-3 km', '3-5 km', '5+ km'].map((dist) => (
            <button
              key={dist}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {dist}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Price Range</h4>
        <div className="grid grid-cols-2 gap-2">
          {['< ₹500', '₹500-1000', '₹1000-2000', '₹2000+'].map((price) => (
            <button
              key={price}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {price}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Rating</h4>
        <div className="space-y-2">
          {['4.5+ ⭐', '4.0+ ⭐', '3.5+ ⭐', 'All'].map((rating) => (
            <label key={rating} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[10px] cursor-pointer">
              <input type="checkbox" className="w-4 h-4 text-[#0A6659]" />
              <span className="text-[#39434F] text-[14px]">{rating}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Type</h4>
        <div className="grid grid-cols-2 gap-2">
          {['Indoor', 'Outdoor', 'Both'].map((type) => (
            <button
              key={type}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const getEventFilters = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Date</h4>
        <div className="grid grid-cols-2 gap-2">
          {['This Week', 'This Month', 'Next Month', 'Custom'].map((date) => (
            <button
              key={date}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {date}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Price</h4>
        <div className="space-y-2">
          {['Free Events', 'Paid Events', 'All'].map((price) => (
            <label key={price} className="flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[10px] cursor-pointer">
              <input type="radio" name="price" className="w-4 h-4 text-[#0A6659]" />
              <span className="text-[#39434F] text-[14px]">{price}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Category</h4>
        <div className="grid grid-cols-2 gap-2">
          {['Tournament', 'Workshop', 'League', 'Coaching', 'Social', 'All'].map((cat) => (
            <button
              key={cat}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Sport Type</h4>
        <div className="grid grid-cols-2 gap-2">
          {['Badminton', 'Football', 'Cricket', 'Tennis', 'All Sports'].map((sport) => (
            <button
              key={sport}
              className="px-4 py-2 bg-white border border-[#ECEFF2] rounded-[10px] text-[#718096] hover:border-[#0A6659] hover:text-[#0A6659] text-[14px]"
            >
              {sport}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const getFilterContent = () => {
    switch (type) {
      case 'sports':
        return getSportsFilters();
      case 'facilities':
        return getFacilityFilters();
      case 'events':
        return getEventFilters();
      default:
        return null;
    }
  };

  return (
    <BottomSheet isOpen={isOpen} onClose={onClose} title="Filters">
      {getFilterContent()}
      
      <div className="sticky bottom-0 left-0 right-0 pt-6 pb-2 bg-white">
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 h-[48px] bg-white border-2 border-[#ECEFF2] text-[#718096] rounded-[10px] font-medium"
          >
            Reset
          </button>
          <button
            onClick={onClose}
            className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[10px] font-medium"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </BottomSheet>
  );
}
