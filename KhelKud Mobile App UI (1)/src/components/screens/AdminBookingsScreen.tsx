import { ArrowLeft, Search, Filter, Plus, Calendar, Clock, MapPin, Users, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AdminBookingsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminBookingsScreen({ navigate }: AdminBookingsScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filters = [
    { id: 'all', label: 'All', count: 234 },
    { id: 'today', label: 'Today', count: 18 },
    { id: 'upcoming', label: 'Upcoming', count: 45 },
    { id: 'completed', label: 'Completed', count: 171 },
  ];

  const bookings = [
    {
      id: 'BK4528',
      sport: 'Badminton',
      sportIcon: '🏸',
      facility: 'Court 2',
      date: 'Dec 4, 2024',
      time: '4:00 PM - 5:00 PM',
      user: 'Gaurav Kumar',
      userType: 'Premium',
      amount: 'FREE',
      status: 'upcoming',
      branch: 'Dharampeth',
      bookingType: 'Member'
    },
    {
      id: 'BK4527',
      sport: 'Football',
      sportIcon: '⚽',
      facility: 'Field A',
      date: 'Dec 4, 2024',
      time: '5:00 PM - 6:00 PM',
      user: 'Rahul Verma',
      userType: 'Non-member',
      amount: '₹500',
      status: 'upcoming',
      branch: 'Manish Nagar',
      bookingType: 'Guest'
    },
    {
      id: 'BK4526',
      sport: 'Tennis',
      sportIcon: '🎾',
      facility: 'Court 1',
      date: 'Dec 3, 2024',
      time: '6:00 PM - 7:00 PM',
      user: 'Priya Singh',
      userType: 'Premium',
      amount: 'FREE',
      status: 'completed',
      branch: 'Dharampeth',
      bookingType: 'Member'
    },
    {
      id: 'BK4525',
      sport: 'Basketball',
      sportIcon: '🏀',
      facility: 'Court A',
      date: 'Dec 3, 2024',
      time: '3:00 PM - 4:00 PM',
      user: 'Amit Patel',
      userType: 'Non-member',
      amount: '₹400',
      status: 'completed',
      branch: 'Ayodhya Nagar',
      bookingType: 'Guest'
    },
    {
      id: 'BK4524',
      sport: 'Swimming',
      sportIcon: '🏊',
      facility: 'Pool 1',
      date: 'Dec 2, 2024',
      time: '7:00 AM - 8:00 AM',
      user: 'Sneha Sharma',
      userType: 'Premium',
      amount: 'FREE',
      status: 'completed',
      branch: 'Mankapur',
      bookingType: 'Member'
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      upcoming: 'bg-[#EFF6FF] text-[#1E90FF] border-[#BFDBFE]',
      completed: 'bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]',
      cancelled: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
    };
    return styles[status as keyof typeof styles] || styles.upcoming;
  };

  const filteredBookings = bookings.filter(booking => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'today') return booking.date === 'Dec 4, 2024';
    return booking.status === selectedFilter;
  });

  // Group bookings by date
  const groupBookingsByDate = (bookings: typeof filteredBookings) => {
    const today = 'Dec 4, 2024';
    const yesterday = 'Dec 3, 2024';
    
    const grouped: { [key: string]: typeof bookings } = {};
    
    bookings.forEach(booking => {
      let dateLabel = booking.date;
      if (booking.date === today) {
        dateLabel = 'Today';
      } else if (booking.date === yesterday) {
        dateLabel = 'Yesterday';
      }
      
      if (!grouped[dateLabel]) {
        grouped[dateLabel] = [];
      }
      grouped[dateLabel].push(booking);
    });
    
    return grouped;
  };

  const groupedBookings = groupBookingsByDate(filteredBookings);
  
  // Sort date labels to ensure Today, Yesterday, then older dates
  const sortedDateLabels = Object.keys(groupedBookings).sort((a, b) => {
    if (a === 'Today') return -1;
    if (b === 'Today') return 1;
    if (a === 'Yesterday') return -1;
    if (b === 'Yesterday') return 1;
    return 0;
  });

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-dashboard')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">All Bookings</h2>
          </div>
          <button
            onClick={() => navigate('admin-create-booking')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Booking
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search by booking ID, user name, sport..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-[8px] text-[12px] font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[#0A8F58] text-white'
                  : 'bg-[#F5F6F8] text-[#718096] hover:bg-[#E5E7EB]'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="px-[18px] py-4">
        {sortedDateLabels.map(dateLabel => (
          <div key={dateLabel} className="mb-5">
            {/* Date Header */}
            <div className="text-[#39434F] font-semibold text-[14px] mb-3 px-1">{dateLabel}</div>
            
            {/* Bookings for this date */}
            <div className="space-y-3">
              {groupedBookings[dateLabel].map((booking) => (
                <button
                  key={booking.id}
                  onClick={() => navigate('admin-booking-detail', { booking })}
                  className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all active:scale-[0.98] text-left"
                >
                  {/* Header */}
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="text-[28px]">{booking.sportIcon}</div>
                      <div>
                        <p className="text-[#39434F] font-semibold text-[14px] mb-0.5">{booking.sport}</p>
                        <p className="text-[#718096] text-[12px]">#{booking.id}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className={`inline-flex items-center px-2 py-1 rounded-full text-[10px] font-medium border ${getStatusBadge(booking.status)}`}>
                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                      </div>
                      <p className={`text-[14px] font-semibold mt-1 ${booking.bookingType === 'Member' ? 'text-[#0A8F58]' : 'text-[#39434F]'}`}>
                        {booking.amount}
                      </p>
                    </div>
                  </div>

                  {/* Details Grid */}
                  <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#718096]" />
                      <span className="text-[#718096] text-[12px]">{booking.facility}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#718096]" />
                      <span className="text-[#718096] text-[12px]">{booking.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#718096]" />
                      <span className="text-[#718096] text-[12px]">{booking.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-[#718096]" />
                      <span className="text-[#718096] text-[12px]">{booking.user}</span>
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                    <div className="flex items-center gap-2">
                      <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${
                        booking.bookingType === 'Member' 
                          ? 'bg-[#E8F5F1] text-[#0A8F58]' 
                          : 'bg-[#FFF7ED] text-[#FF8A00]'
                      }`}>
                        {booking.bookingType}
                      </div>
                      <div className="px-2 py-1 bg-[#F5F6F8] rounded-[6px] text-[10px] text-[#718096]">
                        {booking.branch}
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#718096]" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Empty State */}
        {filteredBookings.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-[#F5F6F8] rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-8 h-8 text-[#718096]" />
            </div>
            <p className="text-[#39434F] font-medium mb-2">No bookings found</p>
            <p className="text-[#718096] text-[13px]">Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}