import { Calendar, Clock, ChevronRight, Users, ChevronLeft } from 'lucide-react';
import { useState } from 'react';

interface BookingsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function BookingsScreen({ navigate }: BookingsScreenProps) {
  const [activeTab, setActiveTab] = useState<'sports' | 'community'>('sports');

  const sportsBookings = [
    {
      id: 'BK-001234',
      sport: 'Badminton',
      icon: '🏸',
      facility: 'Dharampeth',
      date: 'Dec 15, 2024',
      time: '6:00 PM - 7:00 PM',
      status: 'Upcoming',
      price: 'FREE',
      isMember: true,
      friends: ['Rahul Kumar', 'Amit Singh'],
    },
    {
      id: 'BK-001235',
      sport: 'Tennis',
      icon: '🎾',
      facility: 'Manish Nagar',
      date: 'Dec 18, 2024',
      time: '7:00 PM - 8:00 PM',
      status: 'Upcoming',
      price: 'FREE',
      isMember: true,
      friends: [],
    },
    {
      id: 'BK-001236',
      sport: 'Football',
      icon: '⚽',
      facility: 'Mankapur',
      date: 'Dec 10, 2024',
      time: '5:00 PM - 6:00 PM',
      status: 'Completed',
      price: 'FREE',
      isMember: true,
      friends: ['Vikas Sharma'],
    },
  ];

  const communityBookings = [
    {
      id: 'CP-001',
      name: 'Football Match',
      icon: '⚽',
      facility: 'Dharampeth',
      date: 'Dec 15, 2024',
      time: '6:00 PM - 7:00 PM',
      status: 'Joined',
      players: '6/10',
      organizer: 'Rahul Kumar',
    },
    {
      id: 'CP-004',
      name: 'Basketball Game',
      icon: '🏀',
      facility: 'Ayodhya Nagar',
      date: 'Dec 23, 2024',
      time: '4:00 PM - 5:00 PM',
      status: 'Hosting',
      players: '5/8',
      organizer: 'You',
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F8F9FA]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] pt-[56px] pb-4 border-b border-[#E5E5EA]">
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => navigate('home')}
            className="w-10 h-10 rounded-[10px] bg-[#F8F9FA] flex items-center justify-center"
          >
            <ChevronLeft className="w-5 h-5 text-[#1A1A1A]" strokeWidth={2.5} />
          </button>
          <h1 className="text-[#1A1A1A] flex-1 text-center font-bold text-[18px]">My Bookings</h1>
          <div className="w-10" />
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 bg-[#F8F9FA] p-1 rounded-[12px]">
          <button
            onClick={() => setActiveTab('sports')}
            className={`flex-1 py-[10px] rounded-[10px] font-semibold text-[14px] transition-all ${
              activeTab === 'sports'
                ? 'bg-white text-[#0A6659] shadow-sm'
                : 'text-[#6B7280]'
            }`}
          >
            Sports Bookings
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`flex-1 py-[10px] rounded-[10px] font-semibold text-[14px] transition-all ${
              activeTab === 'community'
                ? 'bg-white text-[#0A6659] shadow-sm'
                : 'text-[#6B7280]'
            }`}
          >
            Community
          </button>
        </div>
      </div>

      <div className="px-[18px] pt-4 pb-[100px]">
        {activeTab === 'sports' ? (
          <div className="space-y-3">
            {sportsBookings.map((booking) => (
              <button
                key={booking.id}
                onClick={() => navigate('booking-detail', { booking })}
                className="w-full bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[14px] flex items-center justify-center text-[28px] flex-shrink-0">
                    {booking.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-[#1A1A1A] font-bold text-[15px]">{booking.sport}</h3>
                      <span className={`px-2.5 py-1 rounded-[8px] text-[11px] font-bold ${
                        booking.status === 'Upcoming' 
                          ? 'bg-[#0A6659]/10 text-[#0A6659]' 
                          : 'bg-[#E5E5EA] text-[#6B7280]'
                      }`}>
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-[#6B7280] text-[13px]">KhelKud - {booking.facility}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                    <Calendar className="w-4 h-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                    <Clock className="w-4 h-4" />
                    <span>{booking.time}</span>
                  </div>
                  {booking.friends.length > 0 && (
                    <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                      <Users className="w-4 h-4" />
                      <span>With {booking.friends.length} friend{booking.friends.length > 1 ? 's' : ''}</span>
                    </div>
                  )}
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E5EA]">
                  <div>
                    <span className="text-[#8E8E93] text-[11px]">Amount Paid</span>
                    <div className="text-[#0A6659] font-bold text-[14px]">{booking.price}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {communityBookings.map((booking) => (
              <button
                key={booking.id}
                onClick={() => navigate('community-booking-detail', { booking })}
                className="w-full bg-white rounded-[16px] p-4 text-left shadow-sm border border-[#E5E5EA]"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-14 h-14 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[14px] flex items-center justify-center text-[28px] flex-shrink-0">
                    {booking.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="text-[#1A1A1A] font-bold text-[15px]">{booking.name}</h3>
                      <span className="px-2.5 py-1 rounded-[8px] text-[11px] font-bold bg-[#0A6659]/10 text-[#0A6659]">
                        {booking.status}
                      </span>
                    </div>
                    <p className="text-[#6B7280] text-[13px]">{booking.facility}</p>
                  </div>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                    <Calendar className="w-4 h-4" />
                    <span>{booking.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13px] text-[#6B7280]">
                    <Clock className="w-4 h-4" />
                    <span>{booking.time}</span>
                  </div>
                </div>

                <div className="w-full h-1.5 bg-[#E5E5EA] rounded-full overflow-hidden mb-3">
                  <div 
                    className="h-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-full transition-all"
                    style={{ width: `${(parseInt(booking.players.split('/')[0]) / parseInt(booking.players.split('/')[1])) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-[#E5E5EA]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#0A6659] to-[#1E90FF] flex items-center justify-center text-[11px]">
                      👤
                    </div>
                    <span className="text-[#6B7280] text-[13px]">{booking.organizer}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#8E8E93]" />
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Empty State */}
        {((activeTab === 'sports' && sportsBookings.length === 0) ||
          (activeTab === 'community' && communityBookings.length === 0)) && (
          <div className="text-center py-20">
            <div className="w-20 h-20 rounded-full bg-white border border-[#E5E5EA] flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-[#8E8E93]" />
            </div>
            <h3 className="text-[#1A1A1A] mb-2 font-bold text-[16px]">No Bookings Yet</h3>
            <p className="text-[#6B7280] text-[14px] mb-6">
              Start booking your favorite sports and events
            </p>
            <button
              onClick={() => navigate(activeTab === 'sports' ? 'sports' : 'community')}
              className="px-6 py-3 bg-[#0A6659] text-white rounded-[12px] font-bold shadow-md text-[14px]"
            >
              Explore Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
