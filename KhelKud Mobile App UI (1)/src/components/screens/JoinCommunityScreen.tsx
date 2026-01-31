import { ArrowLeft, CheckCircle, Users, Calendar, Clock, MapPin } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface JoinCommunityScreenProps {
  navigate: (screen: string, data?: any) => void;
  play: any;
}

export default function JoinCommunityScreen({ navigate, play }: JoinCommunityScreenProps) {
  const [step, setStep] = useState(1);

  const handleConfirmJoin = () => {
    setStep(2);
  };

  const handleJoin = () => {
    // Simulate join processing
    setTimeout(() => {
      setStep(2);
      toast.success('Successfully joined the community play!');
    }, 500);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => step === 1 ? navigate('community-detail', { play }) : null} 
            className="p-2 -ml-2"
          >
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">
            {step === 2 ? 'Join Successful!' : 'Join Community Play'}
          </h2>
        </div>
      </div>

      {step === 1 && (
        <div className="px-[18px] pt-5 pb-[100px]">
          {/* Play Details Banner */}
          <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-5 text-white">
            <div className="text-[48px] mb-2 text-center">{play.icon}</div>
            <h3 className="font-semibold mb-1 text-center">{play.sport}</h3>
            <p className="text-[13px] text-white/80 text-center">KhelKud - {play.facility}</p>
          </div>

          {/* Booking Information */}
          <div className="bg-white rounded-[16px] p-5 mb-5">
            <h3 className="text-[#39434F] font-semibold mb-4">Confirm Details</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F5F6F8] rounded-[10px] flex-shrink-0">
                  <Calendar className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">Date</div>
                  <div className="text-[#39434F] font-medium">{play.date}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F5F6F8] rounded-[10px] flex-shrink-0">
                  <Clock className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">Time</div>
                  <div className="text-[#39434F] font-medium">{play.time}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F5F6F8] rounded-[10px] flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">Facility</div>
                  <div className="text-[#39434F] font-medium">KhelKud - {play.facility}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 flex items-center justify-center bg-[#F5F6F8] rounded-[10px] flex-shrink-0">
                  <Users className="w-5 h-5 text-[#0A6659]" />
                </div>
                <div>
                  <div className="text-[#718096] text-[13px] mb-1">Available Slots</div>
                  <div className="text-[#39434F] font-medium">
                    {play.requiredPlayers - play.joinedPlayers} spots remaining
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Important Note */}
          <div className="bg-[#FFF7ED] rounded-[12px] p-4 border border-[#FFD8A8]">
            <h4 className="text-[#FF8A00] font-semibold text-[14px] mb-2">Important</h4>
            <ul className="text-[#FF8A00] text-[13px] space-y-1">
              <li>• Please arrive 10 minutes before the scheduled time</li>
              <li>• Contact organizer if you need to cancel</li>
              <li>• Be respectful to all players</li>
            </ul>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="px-[18px] pt-8 pb-[100px]">
          {/* Success Animation */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-[#39434F] font-bold text-[24px] mb-2">You're In!</h2>
            <p className="text-[#718096] text-[15px]">
              Successfully joined the community play
            </p>
          </div>

          {/* Play Details */}
          <div className="bg-white rounded-[16px] p-5 mb-5">
            <h3 className="text-[#39434F] font-semibold mb-4">Play Details</h3>
            
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-[#718096]">Sport</span>
                <span className="text-[#39434F] font-medium">{play.sport}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Date & Time</span>
                <span className="text-[#39434F] font-medium">{play.date}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Facility</span>
                <span className="text-[#39434F] font-medium">{play.facility}</span>
              </div>
            </div>
          </div>

          {/* What's Next */}
          <div className="bg-[#EFF6FF] rounded-[16px] p-5 border border-[#BFDBFE]">
            <h4 className="text-[#1E90FF] font-semibold mb-3">What's Next?</h4>
            <ul className="text-[#1E90FF] text-[14px] space-y-2">
              <li>✓ You'll receive notifications about the play</li>
              <li>✓ Connect with other players in the group</li>
              <li>✓ Arrive 10 minutes before start time</li>
              <li>✓ Show your booking at the facility</li>
            </ul>
          </div>
        </div>
      )}

      {/* Fixed Bottom Button */}
      {step === 1 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4">
          <button
            onClick={handleJoin}
            className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-semibold flex items-center justify-center gap-2 hover:bg-[#086650] transition-colors"
          >
            <Users className="w-5 h-5" />
            Confirm & Join
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="fixed bottom-0 left-0 right-0 max-w-[402px] mx-auto bg-white border-t border-[#ECEFF2] px-[18px] py-4">
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => navigate('community-detail', { play })}
              className="h-[52px] bg-[#F5F6F8] text-[#39434F] rounded-[12px] font-semibold hover:bg-[#ECEFF2] transition-colors"
            >
              View Details
            </button>
            <button
              onClick={() => navigate('community')}
              className="h-[52px] bg-[#0A6659] text-white rounded-[12px] font-semibold hover:bg-[#086650] transition-colors"
            >
              Back to Community
            </button>
          </div>
        </div>
      )}
    </div>
  );
}