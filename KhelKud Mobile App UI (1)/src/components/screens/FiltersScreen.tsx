import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';

interface FiltersScreenProps {
  navigate: (screen: string, data?: any) => void;
  filterType: 'sports' | 'facilities' | 'events';
}

export default function FiltersScreen({ navigate, filterType }: FiltersScreenProps) {
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedDistance, setSelectedDistance] = useState<string[]>([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState<string[]>([]);
  const [selectedRatings, setSelectedRatings] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string[]>([]);
  const [selectedDate, setSelectedDate] = useState<string[]>([]);
  const [selectedEventPrice, setSelectedEventPrice] = useState('All');
  const [selectedEventCategory, setSelectedEventCategory] = useState<string[]>([]);
  const [selectedSportType, setSelectedSportType] = useState<string[]>([]);

  const toggleSelection = (array: string[], setArray: (arr: string[]) => void, item: string) => {
    if (array.includes(item)) {
      setArray(array.filter(i => i !== item));
    } else {
      setArray([...array, item]);
    }
  };

  const resetFilters = () => {
    setSelectedCategories([]);
    setSelectedAvailability('All');
    setSelectedDistance([]);
    setSelectedPriceRange([]);
    setSelectedRatings([]);
    setSelectedType([]);
    setSelectedDate([]);
    setSelectedEventPrice('All');
    setSelectedEventCategory([]);
    setSelectedSportType([]);
  };

  const getSportsFilters = () => (
    <div className="space-y-6">
      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Category</h4>
        <div className="grid grid-cols-2 gap-2">
          {['Outdoor', 'Indoor', 'Racquet', 'Ball Sports', 'Water', 'Fitness'].map((cat) => (
            <button
              key={cat}
              onClick={() => toggleSelection(selectedCategories, setSelectedCategories, cat)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedCategories.includes(cat)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
            <label 
              key={opt} 
              className={`flex items-center gap-3 p-4 rounded-[12px] cursor-pointer transition-all ${
                selectedAvailability === opt
                  ? 'bg-[#E8F5F1] border-2 border-[#0A6659]'
                  : 'bg-[#F5F6F8] border-2 border-transparent'
              }`}
            >
              <input 
                type="radio" 
                name="availability" 
                checked={selectedAvailability === opt}
                onChange={() => setSelectedAvailability(opt)}
                className="w-5 h-5 text-[#0A6659] accent-[#0A6659]" 
              />
              <span className="text-[#39434F] text-[15px] font-medium">{opt}</span>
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
              onClick={() => toggleSelection(selectedDistance, setSelectedDistance, dist)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedDistance.includes(dist)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
              onClick={() => toggleSelection(selectedPriceRange, setSelectedPriceRange, price)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedPriceRange.includes(price)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
            <label 
              key={rating} 
              className={`flex items-center gap-3 p-4 rounded-[12px] cursor-pointer transition-all ${
                selectedRatings.includes(rating)
                  ? 'bg-[#E8F5F1] border-2 border-[#0A6659]'
                  : 'bg-[#F5F6F8] border-2 border-transparent'
              }`}
            >
              <input 
                type="checkbox" 
                checked={selectedRatings.includes(rating)}
                onChange={() => toggleSelection(selectedRatings, setSelectedRatings, rating)}
                className="w-5 h-5 text-[#0A6659] accent-[#0A6659] rounded" 
              />
              <span className="text-[#39434F] text-[15px] font-medium">{rating}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <h4 className="text-[#39434F] font-medium mb-3">Type</h4>
        <div className="grid grid-cols-3 gap-2">
          {['Indoor', 'Outdoor', 'Both'].map((type) => (
            <button
              key={type}
              onClick={() => toggleSelection(selectedType, setSelectedType, type)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedType.includes(type)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
              onClick={() => toggleSelection(selectedDate, setSelectedDate, date)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedDate.includes(date)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
            <label 
              key={price} 
              className={`flex items-center gap-3 p-4 rounded-[12px] cursor-pointer transition-all ${
                selectedEventPrice === price
                  ? 'bg-[#E8F5F1] border-2 border-[#0A6659]'
                  : 'bg-[#F5F6F8] border-2 border-transparent'
              }`}
            >
              <input 
                type="radio" 
                name="price" 
                checked={selectedEventPrice === price}
                onChange={() => setSelectedEventPrice(price)}
                className="w-5 h-5 text-[#0A6659] accent-[#0A6659]" 
              />
              <span className="text-[#39434F] text-[15px] font-medium">{price}</span>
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
              onClick={() => toggleSelection(selectedEventCategory, setSelectedEventCategory, cat)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedEventCategory.includes(cat)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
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
              onClick={() => toggleSelection(selectedSportType, setSelectedSportType, sport)}
              className={`px-4 py-3 rounded-[12px] font-medium text-[14px] transition-all ${
                selectedSportType.includes(sport)
                  ? 'bg-[#0A6659] text-white border-2 border-[#0A6659]'
                  : 'bg-white border-2 border-[#ECEFF2] text-[#718096]'
              }`}
            >
              {sport}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const getFilterContent = () => {
    switch (filterType) {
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

  const getTitle = () => {
    switch (filterType) {
      case 'sports':
        return 'Sports Filters';
      case 'facilities':
        return 'Facility Filters';
      case 'events':
        return 'Event Filters';
      default:
        return 'Filters';
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5F6F8]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('back')} 
            className="p-2 -ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">{getTitle()}</h2>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="px-[18px] pt-5 pb-[20px]">
          {getFilterContent()}
        </div>
      </div>

      {/* Bottom Actions - Fixed at bottom */}
      <div className="flex-shrink-0 px-[18px] py-3 pb-[24px] bg-white border-t border-[#ECEFF2]">
        <div className="flex gap-3">
          <button
            onClick={resetFilters}
            className="flex-1 h-[52px] bg-white border-2 border-[#ECEFF2] text-[#718096] rounded-[12px] font-medium transition-all hover:border-[#0A6659] hover:text-[#0A6659] text-center"
          >
            Reset
          </button>
          <button
            onClick={() => navigate('back')}
            className="flex-1 h-[52px] bg-[#0A6659] text-white rounded-[12px] font-medium transition-all hover:bg-[#0A7850] text-center"
          >
            Apply Filters
          </button>
        </div>
      </div>
    </div>
  );
}
