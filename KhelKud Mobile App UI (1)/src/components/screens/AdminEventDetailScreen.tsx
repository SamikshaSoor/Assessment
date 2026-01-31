import { ArrowLeft, Edit, Users, Trophy, Home, Bus, QrCode, Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';

interface AdminEventDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventDetailScreen({ navigate, event }: AdminEventDetailScreenProps) {
  const [activeTab, setActiveTab] = useState('registrations');

  const defaultEvent = {
    id: 'evt-001',
    name: 'Premier Cricket Championship 2024',
    sport: 'Cricket',
    sportIcon: '🏏',
    dateRange: 'Dec 15-25, 2024',
    venue: 'Sports Complex, Sector 18',
    status: 'live',
    teams: 16,
    matches: 32,
    registrations: 18,
    pendingRegistrations: 2,
  };

  const eventData = { ...defaultEvent, ...event };

  const tabs = [
    { id: 'registrations', label: 'Registrations', icon: Users },
    { id: 'matches', label: 'Matches', icon: Trophy },
    { id: 'facilities', label: 'Facilities', icon: Home },
    { id: 'qr-verify', label: 'QR Verify', icon: QrCode },
  ];

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-[#FFF7ED] text-[#FF8A00]',
      live: 'bg-[#FEF2F2] text-[#EF4444]',
      completed: 'bg-[#ECFDF5] text-[#10B981]',
    };
    return styles[status as keyof typeof styles] || styles.draft;
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={() => navigate('admin-events')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F] flex-1">Event Details</h2>
          <button
            onClick={() => navigate('admin-edit-event', { event: eventData })}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#F5F6F8] text-[#39434F] hover:bg-[#ECEFF2] transition-colors"
          >
            <Edit className="w-4 h-4" />
          </button>
        </div>

        {/* Event Info Card */}
        <div className="bg-[#F5F6F8] rounded-[12px] p-4">
          <div className="flex items-start gap-3 mb-3">
            <div className="w-12 h-12 bg-white rounded-[10px] flex items-center justify-center text-[24px] flex-shrink-0">
              {eventData.sportIcon}
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">
                {eventData.name}
              </h3>
              <p className="text-[#718096] text-[12px] mb-2">{eventData.sport}</p>
              <span className={`inline-block px-3 py-1 rounded-[6px] text-[11px] font-medium ${getStatusBadge(eventData.status)}`}>
                {eventData.status.charAt(0).toUpperCase() + eventData.status.slice(1)}
              </span>
            </div>
          </div>

          <div className="space-y-2 pt-3 border-t border-white">
            <div className="flex items-center gap-2 text-[12px] text-[#718096]">
              <Calendar className="w-4 h-4" />
              <span>{eventData.dateRange}</span>
            </div>
            <div className="flex items-center gap-2 text-[12px] text-[#718096]">
              <MapPin className="w-4 h-4" />
              <span className="truncate">{eventData.venue}</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white">
            <div className="text-center">
              <div className="text-[18px] font-semibold text-[#0A6659]">{eventData.teams}</div>
              <div className="text-[10px] text-[#718096]">Teams</div>
            </div>
            <div className="text-center border-l border-r border-white">
              <div className="text-[18px] font-semibold text-[#0A6659]">{eventData.matches}</div>
              <div className="text-[10px] text-[#718096]">Matches</div>
            </div>
            <div className="text-center">
              <div className="text-[18px] font-semibold text-[#0A6659]">{eventData.registrations}</div>
              <div className="text-[10px] text-[#718096]">Registrations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Tabs */}
      <div className="sticky top-0 bg-white border-b border-[#ECEFF2] z-10 overflow-x-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        <div className="flex px-[18px] gap-1 min-w-max">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-[13px] font-medium whitespace-nowrap border-b-2 transition-colors flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'text-[#0A6659] border-[#0A6659]'
                    : 'text-[#718096] border-transparent'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-[18px] py-4 pb-[100px]">
        {activeTab === 'registrations' && (
          <div>
            {eventData.pendingRegistrations > 0 && (
              <div className="bg-[#FFF7ED] border border-[#FFD8A8] rounded-[12px] p-4 mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-[#FF8A00] rounded-full animate-pulse" />
                  <p className="text-[#FF8A00] text-[13px] font-semibold">
                    {eventData.pendingRegistrations} pending approval
                  </p>
                </div>
                <p className="text-[#FF8A00] text-[11px]">Review and approve team registrations</p>
              </div>
            )}
            
            <button
              onClick={() => navigate('admin-event-registrations', { event: eventData })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E8F5F1] flex items-center justify-center">
                    <Users className="w-5 h-5 text-[#0A6659]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-medium text-[14px] mb-0.5">
                      Manage Registrations
                    </h3>
                    <p className="text-[#718096] text-[12px]">View and approve team registrations</p>
                  </div>
                </div>
                <div className="text-[#0A6659]">→</div>
              </div>
            </button>
          </div>
        )}

        {activeTab === 'matches' && (
          <div>
            <button
              onClick={() => navigate('admin-event-matches', { event: eventData })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-[#1E90FF]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-medium text-[14px] mb-0.5">
                      Match Management
                    </h3>
                    <p className="text-[#718096] text-[12px]">{eventData.matches} total matches</p>
                  </div>
                </div>
                <div className="text-[#1E90FF]">→</div>
              </div>
            </button>
          </div>
        )}

        {activeTab === 'facilities' && (
          <div className="space-y-3">
            <button
              onClick={() => navigate('admin-event-lodging', { event: eventData })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#E8F5F1] flex items-center justify-center">
                    <Home className="w-5 h-5 text-[#0A6659]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-medium text-[14px] mb-0.5">
                      Lodging Facilities
                    </h3>
                    <p className="text-[#718096] text-[12px]">Manage accommodation details</p>
                  </div>
                </div>
                <div className="text-[#0A6659]">→</div>
              </div>
            </button>

            <button
              onClick={() => navigate('admin-event-transport', { event: eventData })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-[10px] bg-[#EFF6FF] flex items-center justify-center">
                    <Bus className="w-5 h-5 text-[#1E90FF]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-medium text-[14px] mb-0.5">
                      Transport Facilities
                    </h3>
                    <p className="text-[#718096] text-[12px]">Manage travel arrangements</p>
                  </div>
                </div>
                <div className="text-[#1E90FF]">→</div>
              </div>
            </button>
          </div>
        )}

        {activeTab === 'qr-verify' && (
          <div>
            <button
              onClick={() => navigate('admin-qr-scanner', { event: eventData })}
              className="w-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] rounded-[12px] p-6 text-white active:scale-[0.98] transition-all text-left"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-[12px] flex items-center justify-center">
                  <QrCode className="w-7 h-7" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[16px] mb-1">
                    Scan QR Code
                  </h3>
                  <p className="text-[12px] text-white/80">Verify team/player entry</p>
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-[8px] p-3">
                <p className="text-[11px] text-white/90">
                  Scan team QR codes for entry verification, lodging check-in, and transport boarding.
                </p>
              </div>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
