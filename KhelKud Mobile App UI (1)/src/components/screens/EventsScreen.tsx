import { Search, SlidersHorizontal, Calendar, MapPin, Users, IndianRupee } from 'lucide-react';
import { useState } from 'react';

interface EventsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function EventsScreen({ navigate }: EventsScreenProps) {

  const events = [
    {
      id: 1,
      name: 'Weekend Badminton Tournament',
      category: 'Tournament',
      sport: 'Badminton',
      icon: '🏸',
      date: 'Dec 15-17, 2024',
      venue: 'KhelKud - Dharampeth',
      participants: 64,
      maxParticipants: 128,
      price: 500,
      image: '',
      featured: true,
    },
    {
      id: 2,
      name: 'Fitness Bootcamp',
      category: 'Workshop',
      sport: 'Fitness',
      icon: '💪',
      date: 'Dec 20, 2024',
      venue: 'KhelKud - Manish Nagar',
      participants: 45,
      maxParticipants: 50,
      price: 0,
      image: '',
      featured: false,
    },
    {
      id: 3,
      name: 'Football League 2024',
      category: 'League',
      sport: 'Football',
      icon: '⚽',
      date: 'Jan 5 - Feb 20, 2025',
      venue: 'KhelKud - Mankapur',
      participants: 120,
      maxParticipants: 200,
      price: 1000,
      image: '',
      featured: true,
    },
    {
      id: 4,
      name: 'Tennis Coaching Camp',
      category: 'Coaching',
      sport: 'Tennis',
      icon: '🎾',
      date: 'Dec 22-24, 2024',
      venue: 'KhelKud - Ayodhya Nagar',
      participants: 12,
      maxParticipants: 20,
      price: 2000,
      image: '',
      featured: false,
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-[#39434F]">Events</h2>
          <button
            onClick={() => navigate('filters', { filterType: 'events' })}
            className="w-10 h-10 flex items-center justify-center bg-[#0A6659] rounded-[10px]"
          >
            <SlidersHorizontal className="w-5 h-5 text-white" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
          <input
            type="text"
            placeholder="Search events..."
            className="w-full h-[44px] pl-12 pr-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] placeholder:text-[#718096]"
          />
        </div>
      </div>

      {/* Events List */}
      <div className="px-[18px] py-5">
        <div className="text-[#718096] text-[14px] mb-4">
          {events.length} events available
        </div>

        <div className="space-y-4">
          {events.map((event) => (
            <button
              key={event.id}
              onClick={() => navigate('event-detail', { event })}
              className="w-full bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2] hover:border-[#0A6659] transition-colors"
            >
              {/* Event Banner */}
              <div className={`h-[140px] flex items-center justify-center text-white text-[64px] ${
                event.featured
                  ? 'bg-gradient-to-br from-[#0A6659] to-[#1E90FF]'
                  : 'bg-gradient-to-br from-[#718096] to-[#39434F]'
              }`}>
                {event.icon}
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-[#39434F] font-semibold">{event.name}</h3>
                    </div>
                    <div className="text-[#718096] text-[13px]">{event.category} • {event.sport}</div>
                  </div>
                  {event.featured && (
                    <span className="px-2 py-1 bg-[#FFF7ED] text-[#FF8A00] text-[11px] font-medium rounded-[6px]">
                      Featured
                    </span>
                  )}
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-[13px] text-[#718096]">
                    <Calendar className="w-4 h-4" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-[#718096]">
                    <MapPin className="w-4 h-4" />
                    <span>{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-[#718096]">
                    <Users className="w-4 h-4" />
                    <span>{event.participants}/{event.maxParticipants} participants</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                  <div className="flex items-center gap-1">
                    {event.price === 0 ? (
                      <span className="text-[#0A6659] font-semibold">FREE</span>
                    ) : (
                      <>
                        <IndianRupee className="w-4 h-4 text-[#39434F]" />
                        <span className="text-[#39434F] font-semibold">{event.price}</span>
                      </>
                    )}
                  </div>
                  <span className="text-[#0A6659] text-[14px] font-medium">
                    View Details →
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
