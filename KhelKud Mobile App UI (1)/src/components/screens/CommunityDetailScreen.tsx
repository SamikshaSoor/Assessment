import { ArrowLeft, Calendar, Clock, MapPin, Users, Hash, User, X, UserMinus } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface CommunityDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  play: any;
  userRole?: 'discover' | 'hosting' | 'joined'; // Determines which actions to show
}

export default function CommunityDetailScreen({ navigate, play, userRole = 'discover' }: CommunityDetailScreenProps) {
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);
  const [showCancelConfirm, setShowCancelConfirm] = useState(false);

  const defaultPlay = {
    id: 'CP-001',
    sport: 'Football',
    icon: '⚽',
    facility: 'Dharampeth',
    date: 'Dec 20, 2024',
    time: '6:00 PM - 7:00 PM',
    requiredPlayers: 10,
    joinedPlayers: 6,
    status: 'Open',
    organizer: 'Rahul Kumar',
    organizerPhone: '+91 98765 43210',
    note: 'Looking for experienced players for a friendly match. Please arrive 10 minutes early.',
    bookingId: 'BK-001234',
    joinCutoff: '6:00 PM',
    instantJoin: true,
  };

  const playData = { ...defaultPlay, ...play };

  const joinedPlayers = [
    { name: 'Rahul Kumar', status: 'Joined', role: 'Organizer' },
    { name: 'Priya Singh', status: 'Joined' },
    { name: 'Amit Sharma', status: 'Joined' },
    { name: 'Vikas Patel', status: 'Pending' },
    { name: 'Sneha Verma', status: 'Joined' },
    { name: 'Rohit Gupta', status: 'Joined' },
  ];

  const emptySlots = playData.requiredPlayers - playData.joinedPlayers;
  const isFull = playData.status === 'Full';

  // Determine user role based on userRole prop
  const isDiscoverMode = userRole === 'discover';
  const isHostingMode = userRole === 'hosting';
  const isJoinedMode = userRole === 'joined';

  const handleJoin = () => {
    if (isFull) {
      toast.error('This community play is already full');
      return;
    }
    navigate('join-community', { play: playData, userRole });
  };

  const handleClose = () => {
    toast.success('Community play closed successfully');
    navigate('community');
  };

  const handleCancelParticipation = () => {
    toast.success('You have been removed from the community play.');
    setShowCancelConfirm(false);
    navigate('community');
  };

  return (
    <div className="h-full overflow-y-auto bg-white" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('community')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">Community Play Details</h2>
        </div>
      </div>

      <div className="px-[18px] pt-5 pb-[100px]">
        {/* Sport Banner */}
        <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-5 text-white text-center">
          <div className="text-[64px] mb-2">{playData.icon}</div>
          <h3 className="font-semibold mb-1 break-words">{playData.sport}</h3>
          <div className="flex items-center justify-center gap-2">
            <span className={`px-3 py-1 rounded-full text-[12px] font-medium ${
              playData.status === 'Open' ? 'bg-white/20' :
              playData.status === 'Full' ? 'bg-white/30' :
              'bg-white/20'
            }`}>
              {playData.status}
            </span>
          </div>
        </div>

        {/* Community Overview */}
        <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
          <h3 className="text-[#39434F] mb-4">Community Overview</h3>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <MapPin className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Facility</div>
                <div className="text-[#39434F] font-medium">KhelKud - {playData.facility}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Date</div>
                <div className="text-[#39434F] font-medium">{playData.date}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Clock className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Time Slot</div>
                <div className="text-[#39434F] font-medium">{playData.time}</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="w-10 h-10 flex items-center justify-center bg-white rounded-[10px] flex-shrink-0">
                <Hash className="w-5 h-5 text-[#0A6659]" />
              </div>
              <div>
                <div className="text-[#718096] text-[13px] mb-1">Community Play ID</div>
                <div className="text-[#39434F] font-medium font-mono">{playData.id}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Organizer Info */}
        <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
          <h3 className="text-[#39434F] mb-4">Organizer</h3>
          
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold">
              {playData.organizer.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="text-[#39434F] font-semibold">{playData.organizer}</div>
              <div className="text-[#718096] text-[13px]">{playData.organizerPhone}</div>
            </div>
          </div>

          {playData.note && (
            <div className="bg-white rounded-[12px] p-4 mt-3">
              <div className="text-[#718096] text-[12px] mb-2">Note from organizer</div>
              <div className="text-[#39434F] text-[14px] leading-relaxed">{playData.note}</div>
            </div>
          )}
        </div>

        {/* Players List */}
        <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#39434F]">Players</h3>
            <span className="text-[#0A6659] font-semibold text-[14px]">
              {playData.joinedPlayers}/{playData.requiredPlayers}
            </span>
          </div>

          <div className="space-y-3">
            {joinedPlayers.map((player, index) => (
              <div key={index} className="flex items-center justify-between bg-white rounded-[12px] p-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white font-semibold text-[14px]">
                    {player.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-[#39434F] font-medium text-[14px]">{player.name}</div>
                    {player.role && (
                      <div className="text-[#0A6659] text-[12px]">{player.role}</div>
                    )}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-[6px] text-[11px] font-medium ${
                  player.status === 'Joined' 
                    ? 'bg-[#ECFDF5] text-[#10B981]' 
                    : 'bg-[#FFF7ED] text-[#FF8A00]'
                }`}>
                  {player.status}
                </span>
              </div>
            ))}

            {/* Empty Slots */}
            {Array.from({ length: emptySlots }).map((_, index) => (
              <div key={`empty-${index}`} className="flex items-center gap-3 bg-white rounded-[12px] p-3 border-2 border-dashed border-[#ECEFF2]">
                <div className="w-10 h-10 bg-[#F5F6F8] rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-[#D1D5DB]" />
                </div>
                <div className="text-[#718096] text-[14px]">Open slot</div>
              </div>
            ))}
          </div>
        </div>

        {/* Booking Reference */}
        <div className="bg-[#EFF6FF] rounded-[12px] p-4 mb-5 border border-[#BFDBFE]">
          <div className="flex items-center gap-2 mb-2">
            <Hash className="w-4 h-4 text-[#1E90FF]" />
            <span className="text-[#1E90FF] text-[12px] font-semibold">Linked Booking</span>
          </div>
          <div className="text-[#39434F] font-mono text-[14px]">{playData.bookingId}</div>
        </div>
      </div>

      {/* Fixed Bottom Actions */}
      {!isHostingMode && !isJoinedMode && !isFull && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4 z-10">
          <button
            onClick={handleJoin}
            className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-semibold flex items-center justify-center gap-2 hover:bg-[#086650] transition-colors"
          >
            <Users className="w-5 h-5" />
            <span className="truncate">Join Community Play</span>
          </button>
        </div>
      )}

      {isHostingMode && playData.status === 'Open' && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4">
          <button
            onClick={() => setShowCloseConfirm(true)}
            className="w-full h-[52px] bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA] rounded-[12px] font-semibold flex items-center justify-center gap-2 hover:bg-[#FEE2E2] transition-colors"
          >
            <X className="w-5 h-5" />
            Close Community Play
          </button>
        </div>
      )}

      {isFull && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-[#FFF7ED] border-t border-[#FFD8A8] px-[18px] py-4">
          <div className="flex items-center justify-center gap-2 text-[#FF8A00] font-semibold">
            <Users className="w-5 h-5" />
            <span>This community play is full</span>
          </div>
        </div>
      )}

      {isJoinedMode && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4">
          <button
            onClick={() => setShowCancelConfirm(true)}
            className="w-full h-[52px] bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA] rounded-[12px] font-semibold flex items-center justify-center gap-2 hover:bg-[#FEE2E2] transition-colors"
          >
            <UserMinus className="w-5 h-5" />
            Cancel Participation
          </button>
        </div>
      )}

      {/* Close Confirmation Modal */}
      {showCloseConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[16px] p-6 max-w-sm w-full">
            <h3 className="text-[#39434F] font-semibold mb-3">Close Community Play?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              This will close the community play and prevent new players from joining. Are you sure?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCloseConfirm(false)}
                className="flex-1 h-[44px] bg-[#F5F6F8] text-[#39434F] rounded-[10px] font-medium hover:bg-[#ECEFF2] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleClose}
                className="flex-1 h-[44px] bg-[#EF4444] text-white rounded-[10px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Close Play
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cancel Confirmation Modal */}
      {showCancelConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-[16px] p-6 max-w-sm w-full">
            <h3 className="text-[#39434F] font-semibold mb-3">Cancel Participation?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              This will remove you from the community play. Are you sure?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowCancelConfirm(false)}
                className="flex-1 h-[44px] bg-[#F5F6F8] text-[#39434F] rounded-[10px] font-medium hover:bg-[#ECEFF2] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCancelParticipation}
                className="flex-1 h-[44px] bg-[#EF4444] text-white rounded-[10px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Cancel Participation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}