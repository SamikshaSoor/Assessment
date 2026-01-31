import { ArrowLeft, Clock, Tag, Share2 } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface UpdateDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  update: any;
}

export default function UpdateDetailScreen({ navigate, update }: UpdateDetailScreenProps) {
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

  // Default update if none provided
  const currentUpdate = update || {
    title: 'New Indoor Badminton Courts Now Open',
    description: 'Exciting news! We\'ve added 4 new premium badminton courts with advanced flooring at our Dharampeth branch.',
    date: '2 days ago',
    category: 'Facility Update',
    image: 'sports badminton court',
    fullDescription: `We are thrilled to announce the grand opening of 4 brand new premium indoor badminton courts at our Dharampeth branch!

These state-of-the-art courts feature:

🏸 Professional-grade wooden flooring for optimal gameplay
🏸 Advanced LED lighting systems for perfect visibility
🏸 Climate-controlled environment for year-round comfort
🏸 Spacious waiting area with comfortable seating
🏸 Updated changing rooms and shower facilities

The new courts have been designed with players of all skill levels in mind, from beginners to competitive athletes. Each court meets international standards and provides the perfect playing surface for an exceptional badminton experience.

Book your slot now and be among the first to experience these world-class facilities!

Members enjoy FREE booking on all courts. Non-members can book at competitive rates.

Visit our Dharampeth branch or use the KhelKud app to reserve your court today!`,
  };

  return (
    <div className="h-full flex flex-col bg-[#F5F6F8]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('latest-updates')} 
              className="p-2 -ml-2"
            >
              <ArrowLeft className="w-5 h-5 text-[#718096]" />
            </button>
            <h2 className="text-[#39434F]">Update Details</h2>
          </div>
          <button className="p-2 -mr-2">
            <Share2 className="w-5 h-5 text-[#718096]" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {/* Banner Image */}
        <div className="w-full h-[240px] bg-[#F5F6F8] relative">
          <ImageWithFallback
            src={`https://source.unsplash.com/800x480/?${currentUpdate.image}`}
            alt={currentUpdate.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
        </div>

        {/* Content */}
        <div className="px-[18px] py-5 pb-[24px]">
          {/* Category & Date */}
          <div className="flex items-center gap-3 mb-4">
            <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-[8px] ${getCategoryColor(currentUpdate.category)}`}>
              <Tag className="w-3.5 h-3.5" />
              <span className="text-[12px] font-medium">{currentUpdate.category}</span>
            </div>
            <div className="flex items-center gap-1.5 text-[#718096]">
              <Clock className="w-3.5 h-3.5" />
              <span className="text-[12px]">{currentUpdate.date}</span>
            </div>
          </div>

          {/* Title */}
          <h1 className="text-[#39434F] text-[24px] font-semibold mb-4 leading-tight">
            {currentUpdate.title}
          </h1>

          {/* Full Description */}
          <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2] shadow-sm">
            <div className="text-[#39434F] text-[15px] leading-relaxed whitespace-pre-line">
              {currentUpdate.fullDescription || currentUpdate.description}
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="grid grid-cols-2 gap-3 mt-5">
            <div className="bg-gradient-to-br from-[#E8F5F1] to-[#D4ECE5] rounded-[16px] p-4 border border-[#0A6659]/10">
              <div className="text-[#0A6659] text-[28px] font-semibold mb-1">100%</div>
              <div className="text-[#0A6659] text-[13px]">Free for Members</div>
            </div>
            <div className="bg-gradient-to-br from-[#E6F3FF] to-[#CCE7FF] rounded-[16px] p-4 border border-[#1E90FF]/10">
              <div className="text-[#1E90FF] text-[28px] font-semibold mb-1">24/7</div>
              <div className="text-[#1E90FF] text-[13px]">Booking Available</div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-6 space-y-3">
            <button
              onClick={() => navigate('sports')}
              className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-medium transition-all hover:bg-[#0A7850] shadow-md"
            >
              Book Now
            </button>
            <button
              onClick={() => navigate('latest-updates')}
              className="w-full h-[52px] bg-white border-2 border-[#ECEFF2] text-[#718096] rounded-[12px] font-medium transition-all hover:border-[#0A6659] hover:text-[#0A6659]"
            >
              View All Updates
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
