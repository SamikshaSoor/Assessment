import { ArrowLeft, Plus, Calendar, MapPin, Users, Trophy, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AdminEventsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminEventsScreen({ navigate }: AdminEventsScreenProps) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'All', count: 12 },
    { id: 'draft', label: 'Draft', count: 3 },
    { id: 'live', label: 'Live', count: 2 },
    { id: 'completed', label: 'Completed', count: 7 },
  ];

  const events = [
    {
      id: 'evt-001',
      name: 'Premier Cricket Championship 2024',
      sport: 'Cricket',
      sportIcon: '🏏',
      dateRange: 'Dec 15-25, 2024',
      venue: 'Sports Complex, Sector 18',
      status: 'live',
      teams: 16,
      matches: 32,
    },
    {
      id: 'evt-002',
      name: 'Winter Football League',
      sport: 'Football',
      sportIcon: '⚽',
      dateRange: 'Jan 5-20, 2025',
      venue: 'City Stadium',
      status: 'draft',
      teams: 12,
      matches: 24,
    },
    {
      id: 'evt-003',
      name: 'Badminton Tournament 2024',
      sport: 'Badminton',
      sportIcon: '🏸',
      dateRange: 'Dec 1-5, 2024',
      venue: 'Indoor Sports Arena',
      status: 'completed',
      teams: 32,
      matches: 64,
    },
    {
      id: 'evt-004',
      name: 'State Basketball Championship',
      sport: 'Basketball',
      sportIcon: '🏀',
      dateRange: 'Dec 10-18, 2024',
      venue: 'Sports Complex, Sector 22',
      status: 'live',
      teams: 8,
      matches: 16,
    },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-[#FFF7ED] text-[#FF8A00] border-[#FFD8A8]',
      live: 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]',
      completed: 'bg-[#ECFDF5] text-[#10B981] border-[#BBF7D0]',
    };
    return styles[status as keyof typeof styles] || styles.draft;
  };

  const filteredEvents = events.filter(event => {
    if (selectedFilter === 'all') return true;
    return event.status === selectedFilter;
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
            <h2 className="text-[#39434F]">Sports Events</h2>
          </div>
          <button
            onClick={() => navigate('admin-add-event')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#0A6659] text-white hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        {/* Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-[10px] text-[13px] font-medium whitespace-nowrap transition-all ${
                selectedFilter === filter.id
                  ? 'bg-[#0A6659] text-white'
                  : 'bg-white text-[#718096] border border-[#ECEFF2]'
              }`}
            >
              {filter.label} ({filter.count})
            </button>
          ))}
        </div>
      </div>

      {/* Events List */}
      <div className="px-[18px] py-4">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-12">
            <Trophy className="w-12 h-12 text-[#D1D5DB] mx-auto mb-3" />
            <p className="text-[#718096] text-[14px]">No events found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredEvents.map((event) => (
              <button
                key={event.id}
                onClick={() => navigate('admin-event-detail', { event })}
                className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
              >
                {/* Event Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3 flex-1">
                    <div className="w-12 h-12 bg-[#F5F6F8] rounded-[10px] flex items-center justify-center text-[24px] flex-shrink-0">
                      {event.sportIcon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-[#39434F] font-semibold text-[15px] mb-1 truncate">
                        {event.name}
                      </h3>
                      <p className="text-[#718096] text-[12px]">{event.sport}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#D1D5DB] flex-shrink-0 ml-2" />
                </div>

                {/* Event Details */}
                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                    <Calendar className="w-4 h-4" />
                    <span>{event.dateRange}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{event.venue}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                    <Users className="w-4 h-4" />
                    <span>{event.teams} Teams • {event.matches} Matches</span>
                  </div>
                </div>

                {/* Status Badge */}
                <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                  <span
                    className={`px-3 py-1 rounded-[6px] text-[11px] font-medium border ${getStatusBadge(
                      event.status
                    )}`}
                  >
                    {event.status.charAt(0).toUpperCase() + event.status.slice(1)}
                  </span>
                  <span className="text-[11px] text-[#718096]">{event.id.toUpperCase()}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Add Button FAB */}
      <button
        onClick={() => navigate('admin-add-event')}
        className="fixed bottom-[80px] right-[18px] w-14 h-14 bg-[#0A6659] rounded-full shadow-lg flex items-center justify-center hover:bg-[#086650] transition-all active:scale-95"
      >
        <Plus className="w-6 h-6 text-white" />
      </button>
    </div>
  );
}
