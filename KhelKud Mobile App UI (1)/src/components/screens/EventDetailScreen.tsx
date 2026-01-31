import { ArrowLeft, Calendar, MapPin, Users, Share2, Heart, Clock, IndianRupee } from 'lucide-react';
import { useState } from 'react';

interface EventDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function EventDetailScreen({ navigate, event }: EventDetailScreenProps) {
  const [isInterested, setIsInterested] = useState(false);

  const defaultEvent = {
    name: 'Weekend Badminton Tournament',
    category: 'Tournament',
    sport: 'Badminton',
    icon: '🏸',
    date: 'Dec 15-17, 2024',
    time: '9:00 AM - 6:00 PM',
    venue: 'Sports Complex, Sector 18, Noida',
    participants: 64,
    maxParticipants: 128,
    price: 500,
    featured: true,
  };

  const eventData = event || defaultEvent;

  return (
    <div className="h-full flex flex-col bg-white">

      {/* Hero Banner */}
      <div className="flex-shrink-0 relative h-[220px] bg-gradient-to-br from-[#0A6659] to-[#1E90FF]" style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.1)' }}>
        <button
          onClick={() => navigate('events')}
          className="absolute top-4 left-4 w-10 h-10 flex items-center justify-center bg-white/20 backdrop-blur rounded-full z-10"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>
        
        <button className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center bg-white/20 backdrop-blur rounded-full z-10">
          <Share2 className="w-5 h-5 text-white" />
        </button>

        <div className="absolute inset-0 flex items-center justify-center text-white text-[80px]">
          {eventData.icon}
        </div>

        {eventData.featured && (
          <div className="absolute bottom-4 right-4 px-3 py-1 bg-[#FF8A00] text-white text-[12px] font-medium rounded-full">
            Featured Event
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pb-[100px]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {/* Title & Category */}
        <div className="py-5 border-b border-[#ECEFF2]">
          <h1 className="text-[#39434F] mb-2">{eventData.name}</h1>
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 bg-[#E8F5F1] text-[#0A6659] text-[13px] font-medium rounded-full">
              {eventData.category}
            </span>
            <span className="px-3 py-1 bg-[#F5F6F8] text-[#718096] text-[13px] font-medium rounded-full">
              {eventData.sport}
            </span>
          </div>
        </div>

        {/* Event Details */}
        <div className="py-5 border-b border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4">Event Details</h3>
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#E8F5F1] to-[#D4ECE5] rounded-[10px] flex-shrink-0 shadow-sm">
                <Calendar className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#39434F] font-medium mb-1">Date</div>
                <div className="text-[#718096] text-[14px]">{eventData.date}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#E6F3FF] to-[#CCE7FF] rounded-[10px] flex-shrink-0 shadow-sm">
                <Clock className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <div>
                <div className="text-[#39434F] font-medium mb-1">Time</div>
                <div className="text-[#718096] text-[14px]">{eventData.time || '9:00 AM - 6:00 PM'}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#FFF4E6] to-[#FFE8CC] rounded-[10px] flex-shrink-0 shadow-sm">
                <MapPin className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <div>
                <div className="text-[#39434F] font-medium mb-1">Venue</div>
                <div className="text-[#718096] text-[14px]">{eventData.venue}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-[#F3E8FF] to-[#E6CCFF] rounded-[10px] flex-shrink-0 shadow-sm">
                <Users className="w-5 h-5 text-[#8B5CF6]" />
              </div>
              <div className="flex-1">
                <div className="text-[#39434F] font-medium mb-1">Participants</div>
                <div className="text-[#718096] text-[14px] mb-2">
                  {eventData.participants}/{eventData.maxParticipants} registered
                </div>
                <div className="w-full bg-[#ECEFF2] rounded-full h-2">
                  <div 
                    className="bg-[#0A6659] h-2 rounded-full" 
                    style={{ width: `${(eventData.participants / eventData.maxParticipants) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="py-5 border-b border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-3">About Event</h3>
          <p className="text-[#718096] text-[14px] leading-relaxed mb-4">
            Join us for an exciting weekend tournament featuring some of the best {eventData.sport?.toLowerCase() || 'sports'} 
            players in the region. This event offers competitive matches, networking opportunities, and prizes 
            for winners.
          </p>
          <p className="text-[#718096] text-[14px] leading-relaxed">
            Whether you're a seasoned player or just starting out, this tournament provides the perfect 
            platform to test your skills and have fun!
          </p>
        </div>

        {/* Schedule */}
        <div className="py-5 border-b border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4">Schedule</h3>
          <div className="space-y-3">
            {[
              { day: 'Day 1', time: '9:00 AM', activity: 'Registration & Opening Ceremony' },
              { day: 'Day 1', time: '10:00 AM', activity: 'Preliminary Rounds Begin' },
              { day: 'Day 2', time: '9:00 AM', activity: 'Quarter Finals' },
              { day: 'Day 3', time: '10:00 AM', activity: 'Semi Finals & Finals' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 p-3 bg-gradient-to-br from-[#F5F6F8] to-[#E5E7EB] rounded-[10px] shadow-sm">
                <div className="w-16 flex-shrink-0">
                  <div className="text-[#0A6659] text-[13px] font-semibold">{item.day}</div>
                  <div className="text-[#718096] text-[12px]">{item.time}</div>
                </div>
                <div className="text-[#39434F] text-[14px]">{item.activity}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Prizes */}
        <div className="py-5 border-b border-[#ECEFF2]">
          <h3 className="text-[#39434F] mb-4">Prizes</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { position: '1st', prize: '₹10,000', icon: '🥇', bg: 'bg-gradient-to-br from-[#FFF9E6] to-[#FFF3CC]' },
              { position: '2nd', prize: '₹5,000', icon: '🥈', bg: 'bg-gradient-to-br from-[#F5F6F8] to-[#E5E7EB]' },
              { position: '3rd', prize: '₹2,500', icon: '🥉', bg: 'bg-gradient-to-br from-[#FFF4E6] to-[#FFE8CC]' },
            ].map((item, idx) => (
              <div key={idx} className={`${item.bg} rounded-[12px] p-4 text-center shadow-sm`}>
                <div className="text-[32px] mb-2">{item.icon}</div>
                <div className="text-[#39434F] font-semibold mb-1">{item.position}</div>
                <div className="text-[#0A6659] font-semibold text-[14px]">{item.prize}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Registration Fee */}
        <div className="py-5">
          <h3 className="text-[#39434F] mb-3">Registration Fee</h3>
          <div className="p-4 bg-gradient-to-br from-[#E8F5F1] to-[#D4ECE5] rounded-[12px] border-2 border-[#0A6659]" style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.12)' }}>
            <div className="flex items-center justify-between">
              <span className="text-[#39434F] font-medium">Entry Fee</span>
              <div className="flex items-center gap-1">
                {eventData.price === 0 ? (
                  <span className="text-[#0A6659] font-semibold">FREE</span>
                ) : (
                  <>
                    <IndianRupee className="w-5 h-5 text-[#0A6659]" />
                    <span className="text-[#0A6659] font-semibold">{eventData.price}</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Actions */}
      <div className="flex-shrink-0 w-full bg-white border-t border-[#ECEFF2] px-[18px] py-4" style={{ boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.04)' }}>
        <div className="flex gap-3">
          <button
            onClick={() => setIsInterested(!isInterested)}
            className={`w-12 h-[52px] flex items-center justify-center rounded-[12px] border-2 transition-all ${
              isInterested 
                ? 'border-[#0A6659] bg-[#E8F5F1] scale-[1.05]' 
                : 'border-[#ECEFF2] bg-white hover:border-[#0A6659]/30'
            }`}
            style={isInterested ? { boxShadow: '0 4px 12px rgba(10, 102, 89, 0.15)' } : { boxShadow: '0 2px 6px rgba(0, 0, 0, 0.04)' }}
          >
            <Heart className={`w-5 h-5 ${isInterested ? 'fill-[#0A6659] text-[#0A6659]' : 'text-[#718096]'}`} />
          </button>
          <button
            onClick={() => navigate('event-registration', { event: eventData })}
            className="flex-1 h-[52px] bg-[#0A6659] text-white rounded-[12px] font-medium transition-all hover:bg-[#0A7850] active:scale-[0.98]"
            style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.25)' }}
          >
            Register for Event
          </button>
        </div>
      </div>
    </div>
  );
}
