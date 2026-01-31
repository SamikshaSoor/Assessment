import { ArrowLeft, Clock, ChevronRight } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface LatestUpdatesScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function LatestUpdatesScreen({ navigate }: LatestUpdatesScreenProps) {
  const updates = [
    {
      id: 1,
      title: 'New Indoor Badminton Courts Now Open',
      description: 'Exciting news! We\'ve added 4 new premium badminton courts with advanced flooring at our Dharampeth branch.',
      date: '2 days ago',
      category: 'Facility Update',
      image: 'sports badminton court',
    },
    {
      id: 2,
      title: 'Extended Hours for Weekend Sports',
      description: 'Great news for weekend warriors! All our branches will now operate until 11 PM on Saturdays and Sundays.',
      date: '5 days ago',
      category: 'Announcement',
      image: 'sports facility evening',
    },
    {
      id: 3,
      title: 'Swimming Pool Maintenance Complete',
      description: 'Our swimming pool at Manish Nagar has been fully renovated with new filtration systems and updated facilities.',
      date: '1 week ago',
      category: 'Facility Update',
      image: 'swimming pool indoor',
    },
    {
      id: 4,
      title: 'Special Discount for Members',
      description: 'KhelKud members now get 100% off on all court bookings plus exclusive access to premium facilities.',
      date: '1 week ago',
      category: 'Member Benefits',
      image: 'sports membership card',
    },
    {
      id: 5,
      title: 'New Football Turf Installation',
      description: 'State-of-the-art artificial turf has been installed at our Ayodhya Nagar branch for the best football experience.',
      date: '2 weeks ago',
      category: 'Facility Update',
      image: 'football field turf',
    },
    {
      id: 6,
      title: 'Yoga & Fitness Classes Launched',
      description: 'Join our new morning yoga sessions and evening fitness classes. Free for all members!',
      date: '2 weeks ago',
      category: 'New Service',
      image: 'yoga fitness class',
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Facility Update':
        return 'bg-[#E8F5F1] text-[#0A6659]';
      case 'Announcement':
        return 'bg-[#FFF4E6] text-[#FF8A00]';
      case 'Member Benefits':
        return 'bg-[#E6F3FF] text-[#1E90FF]';
      case 'New Service':
        return 'bg-[#F3E8FF] text-[#9333EA]';
      default:
        return 'bg-[#F5F6F8] text-[#718096]';
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#F5F6F8]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('home')} 
            className="p-2 -ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">What's New</h2>
            <p className="text-[#718096] text-[13px]">Latest updates & announcements</p>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="px-[18px] pt-5 pb-[100px]">
          <div className="space-y-4">
            {updates.map((update) => (
              <button
                key={update.id}
                onClick={() => navigate('update-detail', { update })}
                className="w-full bg-white rounded-[16px] overflow-hidden shadow-sm hover:shadow-md transition-all border border-[#ECEFF2]"
              >
                <div className="flex gap-3 p-3">
                  {/* Image */}
                  <div className="w-[100px] h-[100px] flex-shrink-0 rounded-[12px] overflow-hidden bg-[#F5F6F8]">
                    <ImageWithFallback
                      src={`https://source.unsplash.com/100x100/?${update.image}`}
                      alt={update.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col text-left min-w-0">
                    {/* Category Badge */}
                    <span className={`self-start px-2 py-1 rounded-[6px] text-[11px] font-medium mb-2 ${getCategoryColor(update.category)}`}>
                      {update.category}
                    </span>

                    {/* Title */}
                    <h3 className="text-[#39434F] font-medium text-[15px] mb-1 line-clamp-2">
                      {update.title}
                    </h3>

                    {/* Description */}
                    <p className="text-[#718096] text-[13px] line-clamp-2 mb-2 flex-1">
                      {update.description}
                    </p>

                    {/* Date & Arrow */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-[#718096]">
                        <Clock className="w-3.5 h-3.5" />
                        <span className="text-[12px]">{update.date}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[#0A6659]" />
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
