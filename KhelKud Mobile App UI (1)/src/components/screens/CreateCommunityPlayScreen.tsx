import { ArrowLeft, Users, Clock, MessageSquare, Zap } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface CreateCommunityPlayScreenProps {
  navigate: (screen: string, data?: any) => void;
  booking?: any;
}

export default function CreateCommunityPlayScreen({ navigate, booking }: CreateCommunityPlayScreenProps) {
  const [step, setStep] = useState(booking ? 2 : 1);
  const [selectedBooking, setSelectedBooking] = useState(booking || null);
  const [requiredPlayers, setRequiredPlayers] = useState('');
  const [note, setNote] = useState('');
  const [joinCutoff, setJoinCutoff] = useState('');
  const [instantJoin, setInstantJoin] = useState(true);

  // Mock user bookings
  const userBookings = [
    {
      id: 'BK-001234',
      sport: 'Football',
      icon: '⚽',
      facility: 'Dharampeth',
      date: 'Dec 20, 2024',
      time: '6:00 PM - 7:00 PM',
    },
    {
      id: 'BK-001235',
      sport: 'Badminton',
      icon: '🏸',
      facility: 'Manish Nagar',
      date: 'Dec 21, 2024',
      time: '7:00 PM - 8:00 PM',
    },
  ];

  const calculatePricePerPlayer = () => {
    if (!selectedBooking || !requiredPlayers) return 0;
    return Math.ceil(selectedBooking.price / parseInt(requiredPlayers));
  };

  const handleSelectBooking = (bookingData: any) => {
    setSelectedBooking(bookingData);
    setStep(2);
  };

  const handlePublish = () => {
    if (!requiredPlayers || parseInt(requiredPlayers) < 2) {
      toast.error('Please enter at least 2 players');
      return;
    }

    toast.success('Community play created successfully!');
    navigate('community');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              if (step > 1 && !booking) {
                setStep(step - 1);
              } else {
                navigate('community');
              }
            }} 
            className="p-2 -ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">Create Community Play</h2>
            <p className="text-[#718096] text-[12px]">Step {step} of 3</p>
          </div>
        </div>
      </div>

      {/* Step Progress */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex-1 flex items-center gap-2">
              <div className={`flex-1 h-1.5 rounded-full ${
                s <= step ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'
              }`} />
            </div>
          ))}
        </div>
      </div>

      <div className="px-[18px] pt-5 pb-[100px]">
        {/* Step 1: Select Booking */}
        {step === 1 && (
          <>
            <div className="mb-5">
              <h3 className="text-[#39434F] font-semibold mb-2">Select Your Booking</h3>
              <p className="text-[#718096] text-[14px]">
                Choose an existing booking to open for community
              </p>
            </div>

            <div className="space-y-3">
              {userBookings.map((bookingItem) => (
                <button
                  key={bookingItem.id}
                  onClick={() => handleSelectBooking(bookingItem)}
                  className="w-full bg-white rounded-[16px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-colors text-left"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#F5F6F8] rounded-full text-[24px]">
                      {bookingItem.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="text-[#39434F] font-semibold mb-0.5">{bookingItem.sport}</h4>
                      <p className="text-[#718096] text-[13px]">KhelKud - {bookingItem.facility}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                    <div className="text-[13px] text-[#718096]">
                      {bookingItem.date} • {bookingItem.time}
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-4 bg-[#EFF6FF] rounded-[12px] p-4 border border-[#BFDBFE]">
              <p className="text-[#1E90FF] text-[13px]">
                💡 Don't have a booking? <button onClick={() => navigate('booking')} className="font-semibold underline">Create one first</button>
              </p>
            </div>
          </>
        )}

        {/* Step 2: Community Configuration */}
        {step === 2 && selectedBooking && (
          <>
            <div className="mb-5">
              <h3 className="text-[#39434F] font-semibold mb-2">Configure Community Play</h3>
              <p className="text-[#718096] text-[14px]">
                Set up how you want to share this booking
              </p>
            </div>

            {/* Selected Booking */}
            <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-5 mb-5 text-white">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-[40px]">{selectedBooking.icon}</div>
                <div className="flex-1">
                  <h4 className="font-semibold mb-1">{selectedBooking.sport}</h4>
                  <p className="text-[13px] text-white/80">{selectedBooking.facility}</p>
                </div>
              </div>
              <div className="text-[13px] text-white/80">
                {selectedBooking.date} • {selectedBooking.time}
              </div>
            </div>

            {/* Required Players */}
            <div className="bg-white rounded-[16px] p-5 mb-4">
              <label className="flex items-center gap-2 text-[#39434F] font-medium mb-3">
                <Users className="w-5 h-5 text-[#0A6659]" />
                Required Players *
              </label>
              <input
                type="number"
                min="2"
                value={requiredPlayers}
                onChange={(e) => setRequiredPlayers(e.target.value)}
                placeholder="e.g., 10 for football"
                className="w-full px-4 py-3 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[15px] focus:outline-none focus:border-[#0A6659] transition-colors"
              />
              <p className="text-[#718096] text-[12px] mt-2">
                Total number of players needed including yourself
              </p>
            </div>

            {/* Join Cutoff Time */}
            <div className="bg-white rounded-[16px] p-5 mb-4">
              <label className="flex items-center gap-2 text-[#39434F] font-medium mb-3">
                <Clock className="w-5 h-5 text-[#0A6659]" />
                Join Cutoff Time
              </label>
              <input
                type="time"
                value={joinCutoff}
                onChange={(e) => setJoinCutoff(e.target.value)}
                className="w-full px-4 py-3 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[15px] focus:outline-none focus:border-[#0A6659] transition-colors"
              />
              <p className="text-[#718096] text-[12px] mt-2">
                Last time players can join (optional)
              </p>
            </div>

            {/* Note/Message */}
            <div className="bg-white rounded-[16px] p-5 mb-4">
              <label className="flex items-center gap-2 text-[#39434F] font-medium mb-3">
                <MessageSquare className="w-5 h-5 text-[#0A6659]" />
                Message to Players
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Add any instructions or requirements..."
                rows={4}
                className="w-full px-4 py-3 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[15px] focus:outline-none focus:border-[#0A6659] transition-colors resize-none"
              />
            </div>

            {/* Instant Join Toggle */}
            <div className="bg-white rounded-[16px] p-5 mb-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-[12px] flex items-center justify-center ${
                    instantJoin ? 'bg-[#E8F5F1]' : 'bg-[#F5F6F8]'
                  }`}>
                    <Zap className={`w-6 h-6 ${instantJoin ? 'text-[#0A6659]' : 'text-[#718096]'}`} />
                  </div>
                  <div>
                    <div className="text-[#39434F] font-medium">Instant Join</div>
                    <div className="text-[#718096] text-[12px]">Players join immediately without approval</div>
                  </div>
                </div>
                <button
                  onClick={() => setInstantJoin(!instantJoin)}
                  className={`w-12 h-7 rounded-full transition-colors ${
                    instantJoin ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    instantJoin ? 'translate-x-[26px]' : 'translate-x-1'
                  }`} />
                </button>
              </div>
            </div>
          </>
        )}

        {/* Step 3: Review & Publish */}
        {step === 3 && selectedBooking && (
          <>
            <div className="mb-5">
              <h3 className="text-[#39434F] font-semibold mb-2">Review & Publish</h3>
              <p className="text-[#718096] text-[14px]">
                Double-check everything before publishing
              </p>
            </div>

            {/* Summary */}
            <div className="bg-white rounded-[16px] p-5 mb-4">
              <h4 className="text-[#39434F] font-semibold mb-4">Booking Summary</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#718096]">Sport</span>
                  <span className="text-[#39434F] font-medium">{selectedBooking.sport}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Facility</span>
                  <span className="text-[#39434F] font-medium">{selectedBooking.facility}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Date & Time</span>
                  <span className="text-[#39434F] font-medium">{selectedBooking.date}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-[16px] p-5 mb-4">
              <h4 className="text-[#39434F] font-semibold mb-4">Community Settings</h4>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-[#718096]">Required Players</span>
                  <span className="text-[#39434F] font-medium">{requiredPlayers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Instant Join</span>
                  <span className="text-[#39434F] font-medium">{instantJoin ? 'Yes' : 'No'}</span>
                </div>
              </div>
            </div>

            {note && (
              <div className="bg-[#F5F6F8] rounded-[16px] p-5 mb-4">
                <h4 className="text-[#39434F] font-semibold mb-2">Your Message</h4>
                <p className="text-[#718096] text-[14px] leading-relaxed">{note}</p>
              </div>
            )}

            <div className="bg-[#EFF6FF] rounded-[12px] p-4 border border-[#BFDBFE]">
              <p className="text-[#1E90FF] text-[13px] leading-relaxed">
                ✓ Your community play will be visible to all KhelKud users<br />
                ✓ Players can join instantly<br />
                ✓ You'll receive notifications when players join
              </p>
            </div>
          </>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        {step === 2 && (
          <button
            onClick={() => setStep(3)}
            disabled={!requiredPlayers || parseInt(requiredPlayers) < 2}
            className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-semibold hover:bg-[#086650] transition-colors disabled:bg-[#ECEFF2] disabled:text-[#718096]"
          >
            Continue to Review
          </button>
        )}

        {step === 3 && (
          <button
            onClick={handlePublish}
            className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-semibold hover:bg-[#086650] transition-colors"
          >
            Publish Community Play
          </button>
        )}
      </div>
    </div>
  );
}