import { ArrowLeft, Calendar as CalendarIcon, Clock, User, Plus, X, Users, Phone } from 'lucide-react';
import { useState } from 'react';

interface BookingScreenProps {
  navigate: (screen: string, data?: any) => void;
  sport: any;
  facility: any;
  isMember: boolean;
}

interface Friend {
  name: string;
  mobile: string;
}

export default function BookingScreen({ navigate, sport, facility, isMember }: BookingScreenProps) {
  const [step, setStep] = useState(1);
  const [friends, setFriends] = useState<Friend[]>([]);
  const [selectedDate, setSelectedDate] = useState('Dec 15');
  const [selectedDuration, setSelectedDuration] = useState(1); // Duration in hours
  const [selectedSlot, setSelectedSlot] = useState('');
  const [isOpenForCommunity, setIsOpenForCommunity] = useState(false);
  const [totalPlayersNeeded, setTotalPlayersNeeded] = useState(4);

  const dates = ['Dec 14', 'Dec 15', 'Dec 16', 'Dec 17', 'Dec 18'];
  
  // Duration options in hours
  const durationOptions = [
    { value: 0.5, label: '30 Minutes' },
    { value: 1, label: '1 Hour' },
    { value: 1.5, label: '1.5 Hours' },
    { value: 2, label: '2 Hours' },
    { value: 3, label: '3 Hours' },
  ];

  // Generate time slots based on selected duration
  const generateTimeSlots = (duration: number) => {
    const slots = [];
    const startHour = 6; // 6 AM
    const endHour = 22; // 10 PM
    
    let currentTime = startHour;
    
    while (currentTime + duration <= endHour) {
      const startHourInt = Math.floor(currentTime);
      const startMinute = (currentTime % 1) * 60;
      const endTime = currentTime + duration;
      const endHourInt = Math.floor(endTime);
      const endMinute = (endTime % 1) * 60;
      
      const formatTime = (hour: number, minute: number) => {
        const period = hour >= 12 ? 'PM' : 'AM';
        const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
        const displayMinute = minute === 0 ? '00' : minute.toString().padStart(2, '0');
        return `${displayHour}:${displayMinute} ${period}`;
      };
      
      const slotLabel = `${formatTime(startHourInt, startMinute)} - ${formatTime(endHourInt, endMinute)}`;
      slots.push(slotLabel);
      
      currentTime += duration;
    }
    
    return slots;
  };

  const timeSlots = generateTimeSlots(selectedDuration);
  
  // Set default slot when duration changes
  const handleDurationChange = (duration: number) => {
    setSelectedDuration(duration);
    setSelectedSlot(''); // Reset slot selection when duration changes
  };
  
  const price = isMember ? 0 : (facility?.pricePerHour || 800) * selectedDuration;
  
  // Player count options based on sport type
  const playerCountOptions = [2, 4, 6, 8, 10, 12];

  const addFriend = () => {
    setFriends([...friends, { name: '', mobile: '' }]);
  };

  const removeFriend = (index: number) => {
    setFriends(friends.filter((_, i) => i !== index));
  };

  const updateFriendName = (index: number, value: string) => {
    const updated = [...friends];
    updated[index].name = value;
    setFriends(updated);
  };

  const updateFriendMobile = (index: number, value: string) => {
    const updated = [...friends];
    updated[index].mobile = value;
    setFriends(updated);
  };

  return (
    <div className="h-full flex flex-col bg-[#F8F9FA]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#E5E5EA]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => {
              if (step === 2) {
                setStep(1);
              } else {
                navigate('sport-detail', { sport, facility });
              }
            }} 
            className="p-2 -ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-[#8E8E93]" />
          </button>
          <h2 className="text-[#1A1A1A] font-bold text-[20px]">Book Slot</h2>
        </div>

        {/* Modern Stepper */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold shadow-sm ${
              step >= 1 ? 'bg-gradient-to-br from-[#0A6659] to-[#0D9B6A] text-white' : 'bg-[#E5E5EA] text-[#8E8E93]'
            }`}>
              1
            </div>
            <span className={`text-[13px] font-semibold ${step >= 1 ? 'text-[#0A6659]' : 'text-[#8E8E93]'}`}>
              Player Details
            </span>
          </div>
          <div className="w-12 h-1 bg-[#E5E5EA] rounded-full overflow-hidden">
            <div className={`h-full bg-gradient-to-r from-[#0A6659] to-[#0D9B6A] transition-all ${step >= 2 ? 'w-full' : 'w-0'}`} />
          </div>
          <div className="flex items-center gap-2 flex-1">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[13px] font-bold shadow-sm ${
              step >= 2 ? 'bg-gradient-to-br from-[#0A6659] to-[#0D9B6A] text-white' : 'bg-[#E5E5EA] text-[#8E8E93]'
            }`}>
              2
            </div>
            <span className={`text-[13px] font-semibold ${step >= 2 ? 'text-[#0A6659]' : 'text-[#8E8E93]'}`}>
              Date & Time
            </span>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        
        <div className="px-[18px] pt-5 pb-[20px]">
          {step === 1 ? (
            <>
              {/* Member Status Banner */}
              {isMember ? (
                <div className="mb-6 p-4 bg-[#E8F5F1] border-l-4 border-[#0A6659] rounded-[12px]">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-5 h-5 bg-[#0A6659] rounded-full flex items-center justify-center text-white text-[12px]">
                      ✓
                    </div>
                    <span className="text-[#0A6659] font-semibold">You are a Member</span>
                  </div>
                  <p className="text-[#718096] text-[14px]">Booking is FREE for members</p>
                </div>
              ) : (
                <div className="mb-6 p-4 bg-[#FFF7ED] border-l-4 border-[#FF8A00] rounded-[12px]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[#FF8A00] font-semibold">You are not a member</span>
                  </div>
                  <p className="text-[#718096] text-[14px] mb-3">Play FREE with membership</p>
                  <button 
                    onClick={() => navigate('membership')}
                    className="text-[#FF8A00] text-[14px] font-medium underline"
                  >
                    Buy Membership →
                  </button>
                </div>
              )}

              {/* Member Details (Disabled) */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <h3 className="text-[#39434F] mb-4">Your Details</h3>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-[#718096] text-[14px] mb-2">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                      <input
                        type="text"
                        value="Gaurav Kumar"
                        disabled
                        className="w-full h-[48px] pl-12 pr-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#718096] cursor-not-allowed"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[#718096] text-[14px] mb-2">Mobile Number</label>
                    <input
                      type="tel"
                      value="+91 98765 43210"
                      disabled
                      className="w-full h-[48px] px-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#718096] cursor-not-allowed"
                    />
                  </div>
                </div>
              </div>

              {/* Add Friends */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-[#39434F]">Add Friends (Optional)</h3>
                </div>

                {friends.length === 0 && (
                  <p className="text-[#718096] text-[14px] mb-4">
                    Add friends to this booking by providing their name and mobile number
                  </p>
                )}

                <div className="space-y-3 mb-4">
                  {friends.map((friend, index) => (
                    <div key={index} className="relative border border-[#ECEFF2] rounded-[12px] p-3 bg-[#F5F6F8]">
                      <button
                        onClick={() => removeFriend(index)}
                        className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center bg-[#FFE5E5] text-[#FF4444] rounded-full"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      
                      <div className="space-y-2 pr-8">
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                          <input
                            type="text"
                            placeholder={`Friend ${index + 1} name`}
                            value={friend.name}
                            onChange={(e) => updateFriendName(index, e.target.value)}
                            className="w-full h-[44px] pl-10 pr-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] placeholder:text-[#718096] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                          />
                        </div>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                          <input
                            type="tel"
                            placeholder="Mobile number"
                            value={friend.mobile}
                            onChange={(e) => updateFriendMobile(index, e.target.value)}
                            className="w-full h-[44px] pl-10 pr-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] placeholder:text-[#718096] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  onClick={addFriend}
                  className="w-full h-[44px] flex items-center justify-center gap-2 border-2 border-dashed border-[#0A6659] text-[#0A6659] rounded-[10px] font-medium hover:bg-[#E8F5F1] transition-colors"
                >
                  <Plus className="w-5 h-5" />
                  Add Friend
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Date Selection */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center gap-2 mb-4">
                  <CalendarIcon className="w-5 h-5 text-[#0A6659]" />
                  <h3 className="text-[#39434F]">Select Date</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {dates.map((date) => (
                    <button
                      key={date}
                      onClick={() => setSelectedDate(date)}
                      className={`px-4 py-3 rounded-[12px] font-medium text-[14px] ${
                        selectedDate === date
                          ? 'bg-[#0A6659] text-white'
                          : 'bg-[#F5F6F8] text-[#718096]'
                      }`}
                    >
                      {date}
                    </button>
                  ))}
                </div>
              </div>

              {/* Duration Selection */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#0A6659]" />
                  <h3 className="text-[#39434F]">Select Duration</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {durationOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => handleDurationChange(option.value)}
                      className={`px-4 py-3 rounded-[12px] font-medium text-[14px] ${
                        selectedDuration === option.value
                          ? 'bg-[#0A6659] text-white'
                          : 'bg-[#F5F6F8] text-[#718096]'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Time Slot Selection */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center gap-2 mb-4">
                  <Clock className="w-5 h-5 text-[#0A6659]" />
                  <h3 className="text-[#39434F]">Select Time Slot</h3>
                </div>
                
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <button
                      key={slot}
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-4 py-3 rounded-[12px] font-medium text-[14px] ${
                        selectedSlot === slot
                          ? 'bg-[#0A6659] text-white'
                          : 'bg-[#F5F6F8] text-[#718096]'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Community Play Option */}
              <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-5 h-5 text-[#0A6659]" />
                  <h3 className="text-[#39434F]">Community Play</h3>
                </div>
                
                <p className="text-[#718096] text-[14px] mb-4">
                  Make this booking discoverable to other users who can join and play together
                </p>

                <div className="space-y-3">
                  {/* Private Option */}
                  <button
                    onClick={() => setIsOpenForCommunity(false)}
                    className={`w-full p-4 rounded-[12px] border-2 text-left transition-all ${
                      !isOpenForCommunity
                        ? 'bg-[#E8F5F1] border-[#0A6659]'
                        : 'bg-[#F5F6F8] border-[#ECEFF2] hover:border-[#0A6659]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div 
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all ${
                          !isOpenForCommunity 
                            ? 'border-[#0A6659] bg-[#0A6659]' 
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {!isOpenForCommunity && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-[#39434F] font-medium text-[14px] mb-1">
                          🔒 Private Booking
                        </div>
                        <div className="text-[#718096] text-[13px]">
                          Only you and your added friends can play
                        </div>
                      </div>
                    </div>
                  </button>

                  {/* Community Option */}
                  <button
                    onClick={() => setIsOpenForCommunity(true)}
                    className={`w-full p-4 rounded-[12px] border-2 text-left transition-all ${
                      isOpenForCommunity
                        ? 'bg-[#E8F5F1] border-[#0A6659]'
                        : 'bg-[#F5F6F8] border-[#ECEFF2] hover:border-[#0A6659]'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div 
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center mt-0.5 transition-all ${
                          isOpenForCommunity 
                            ? 'border-[#0A6659] bg-[#0A6659]' 
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {isOpenForCommunity && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-[#39434F] font-medium text-[14px] mb-1">
                          🌐 Open for Community
                        </div>
                        <div className="text-[#718096] text-[13px]">
                          Let others discover and join this session. Everyone pays their share.
                        </div>
                      </div>
                    </div>
                  </button>
                </div>

                {isOpenForCommunity && (
                  <div className="mt-3 bg-[#EFF6FF] border border-[#BFDBFE] rounded-[10px] p-3">
                    <p className="text-[#1E90FF] text-[12px] leading-relaxed">
                      ℹ️ Your booking will appear in the Community section. Others can join by paying ₹{Math.round(price / 4)} per person (split cost).
                    </p>
                  </div>
                )}
              </div>

              {/* Total Players Needed (Only for Community Play) */}
              {isOpenForCommunity && (
                <div className="mb-6 bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                  <div className="flex items-center gap-2 mb-3">
                    <Users className="w-5 h-5 text-[#0A6659]" />
                    <h3 className="text-[#39434F]">Total Players Needed</h3>
                  </div>
                  
                  <p className="text-[#718096] text-[14px] mb-4">
                    How many players do you want for this session? (including yourself)
                  </p>

                  <div className="grid grid-cols-3 gap-2">
                    {playerCountOptions.map((count) => (
                      <button
                        key={count}
                        onClick={() => setTotalPlayersNeeded(count)}
                        className={`px-4 py-3 rounded-[12px] border-2 font-medium text-[14px] transition-all ${
                          totalPlayersNeeded === count
                            ? 'bg-[#E8F5F1] border-[#0A6659] text-[#0A6659]'
                            : 'bg-[#F5F6F8] border-[#ECEFF2] text-[#718096]'
                        }`}
                      >
                        {count} Players
                      </button>
                    ))}
                  </div>

                  {/* Slots Info */}
                  <div className="mt-4 bg-[#F5F6F8] rounded-[10px] p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[#718096] text-[13px]">Available Slots</span>
                      <span className="text-[#0A6659] font-semibold text-[14px]">
                        {totalPlayersNeeded - (1 + friends.length)}/{totalPlayersNeeded}
                      </span>
                    </div>
                    <div className="w-full h-2 bg-white rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-[#0A6659] to-[#1E90FF] transition-all"
                        style={{ width: `${((1 + friends.length) / totalPlayersNeeded) * 100}%` }}
                      />
                    </div>
                    <p className="text-[#718096] text-[11px] mt-2">
                      You + {friends.length} friend{friends.length !== 1 ? 's' : ''} = {1 + friends.length} confirmed • {totalPlayersNeeded - (1 + friends.length)} spot{totalPlayersNeeded - (1 + friends.length) !== 1 ? 's' : ''} open for community
                    </p>
                  </div>

                  {/* Cost Split Info */}
                  <div className="mt-3 bg-[#E8F5F1] border border-[#0A6659] rounded-[10px] p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[#0A6659] text-[13px] font-medium">Cost per person:</span>
                      <span className="text-[#0A6659] font-semibold text-[15px]">
                        ₹{Math.round(price / totalPlayersNeeded)}
                      </span>
                    </div>
                    <p className="text-[#0A6659] text-[11px]">
                      Each player pays ₹{Math.round(price / totalPlayersNeeded)} • Total: ₹{price}
                    </p>
                  </div>
                </div>
              )}

              {/* Summary */}
              <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
                <h3 className="text-[#39434F] mb-4">Booking Summary</h3>
                
                <div className="space-y-3 text-[14px]">
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Sport</span>
                    <span className="text-[#39434F] font-medium">{sport?.name || 'Badminton'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Branch</span>
                    <span className="text-[#39434F] font-medium">KhelKud - {facility?.branch || 'Dharampeth'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Date</span>
                    <span className="text-[#39434F] font-medium">{selectedDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Time</span>
                    <span className="text-[#39434F] font-medium">{selectedSlot}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Players</span>
                    <span className="text-[#39434F] font-medium">{1 + friends.length}</span>
                  </div>
                  <div className="flex justify-between pt-3 border-t border-[#ECEFF2]">
                    <span className="text-[#39434F] font-semibold">Total Amount</span>
                    <span className={`font-semibold ${isMember ? 'text-[#0A6659]' : 'text-[#39434F]'}`}>
                      {isMember ? 'FREE' : `₹${price}`}
                    </span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Bottom CTA - Fixed at bottom */}
      <div className="flex-shrink-0 px-[18px] py-3 pb-[24px] bg-white border-t border-[#ECEFF2] pt-[12px] pr-[18px] pl-[18px]">
        {step === 1 ? (
          <button
            onClick={() => setStep(2)}
            className="w-full h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium text-center m-[0px]"
          >
            Next: Select Date & Time
          </button>
        ) : (
          <button
            onClick={() => navigate('checkout')}
            className="w-full h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium"
          >
            {isMember ? 'Confirm Booking' : 'Proceed to Pay'}
          </button>
        )}
      </div>
    </div>
  );
}