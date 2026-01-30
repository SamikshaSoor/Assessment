import { ArrowLeft, Calendar, Clock, Star, Video, MapPin } from 'lucide-react';
import { useState } from 'react';

interface RescheduleAppointmentProps {
  onNavigate: (screen: string) => void;
}

export function RescheduleAppointment({ onNavigate }: RescheduleAppointmentProps) {
  const [selectedDate, setSelectedDate] = useState('2025-12-20');
  const [selectedTime, setSelectedTime] = useState('11:00');
  const [reason, setReason] = useState('');

  // Mock data - in a real app, this would come from props or context
  const appointment = {
    id: 1,
    doctorName: 'Dr. Rajesh Mehta',
    doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    specialty: 'General Medicine',
    date: 'Dec 15, 2025',
    time: '10:00 AM',
    fee: 800,
    rating: 4.9,
    type: 'in-person',
    status: 'confirmed'
  };

  const handleConfirmReschedule = () => {
    // In a real app, this would make an API call
    // For now, just navigate back to appointments
    onNavigate('appointments');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => onNavigate('appointments')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Reschedule Appointment</h2>
            <p className="text-[#718096] text-sm">Select a new date and time</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-6 space-y-5">
        {/* Doctor Info Card */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <p className="text-[#718096] text-sm mb-4">Appointment With</p>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <img
                src={appointment.doctorImage}
                alt={appointment.doctorName}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              {appointment.type === 'video' && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-lg flex items-center justify-center shadow-lg">
                  <Video size={12} className="text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-[#2D3748] mb-1">{appointment.doctorName}</p>
              <p className="text-[#718096] text-sm mb-2">{appointment.specialty}</p>
              <div className="flex items-center space-x-1">
                <Star size={14} className="text-yellow-400" fill="#FBBF24" />
                <span className="text-[#2D3748] text-sm">{appointment.rating}</span>
                <span className="text-[#A0AEC0] text-sm">(250+ reviews)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Current Appointment */}
        <div className="bg-orange-50 border border-orange-200 rounded-[24px] p-5">
          <p className="text-orange-600 mb-3">Current Appointment</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calendar size={18} className="text-orange-600" />
              <span className="text-[#2D3748]">{appointment.date}</span>
            </div>
            <div className="flex items-center space-x-2">
              <Clock size={18} className="text-orange-600" />
              <span className="text-[#2D3748]">{appointment.time}</span>
            </div>
          </div>
        </div>

        {/* New Date Selection */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <label className="text-[#2D3748] mb-3 block">Select New Date</label>
          <div className="bg-gray-50 border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3 hover:border-[#0A6659] transition-colors">
            <Calendar size={20} className="text-[#718096]" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="flex-1 bg-transparent outline-none text-[#2D3748]"
            />
          </div>
        </div>

        {/* New Time Selection */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <label className="text-[#2D3748] mb-3 block">Select New Time</label>
          <div className="bg-gray-50 border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3 hover:border-[#0A6659] transition-colors">
            <Clock size={20} className="text-[#718096]" />
            <input
              type="time"
              value={selectedTime}
              onChange={(e) => setSelectedTime(e.target.value)}
              className="flex-1 bg-transparent outline-none text-[#2D3748]"
            />
          </div>
        </div>

        {/* Appointment Type */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <p className="text-[#2D3748] mb-3">Appointment Type</p>
          <div className="flex items-center space-x-2">
            {appointment.type === 'video' ? (
              <>
                <Video size={18} className="text-[#0A6659]" />
                <p className="text-[#718096]">Video Consultation</p>
              </>
            ) : (
              <>
                <MapPin size={18} className="text-[#0A6659]" />
                <p className="text-[#718096]">In-Person Visit</p>
              </>
            )}
          </div>
        </div>

        {/* Reason for Rescheduling */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <label className="text-[#2D3748] mb-3 block">Reason for Rescheduling (Optional)</label>
          <div className="bg-gray-50 border-2 border-gray-200 rounded-[20px] p-4 hover:border-[#0A6659] transition-colors">
            <textarea
              rows={4}
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder="Let us know why you're rescheduling..."
              className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0] resize-none"
            />
          </div>
        </div>

        {/* Fee Information */}
        

        {/* Important Note */}
        

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <button
            onClick={() => onNavigate('appointments')}
            className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px] hover:bg-gray-200 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-sm"
          >
            Cancel
          </button>
          <button
            onClick={handleConfirmReschedule}
            className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all"
          >
            Confirm Reschedule
          </button>
        </div>
      </div>
    </div>
  );
}
