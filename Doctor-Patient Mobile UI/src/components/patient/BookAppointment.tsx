import { ArrowLeft, Search, Calendar, Clock, MapPin, Star, Video, User, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface BookAppointmentProps {
  onNavigate: (screen: string) => void;
}

export function BookAppointment({ onNavigate }: BookAppointmentProps) {
  const [consultationType, setConsultationType] = useState<'in-person' | 'online'>('in-person');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  // Simulating doctor availability status - in real app, this would come from backend/context
  const [isDoctorAvailable, setIsDoctorAvailable] = useState(true);

  // Single doctor in the system
  const doctor = {
    id: 1,
    name: 'Dr. Rajesh Mehta',
    specialization: 'General Medicine',
    experience: '15 years',
    rating: 4.9,
    reviews: 250,
    fee: 800,
    image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    available: isDoctorAvailable,
    onlineAvailable: isDoctorAvailable
  };

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
    '05:00 PM', '05:30 PM'
  ];

  const handleBookAppointment = () => {
    if (selectedDate && selectedTime) {
      // Booking logic here
      onNavigate('appointments');
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Book Appointment</h2>
            <p className="text-[#718096] text-sm">Find and book your doctor</p>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
          <input
            type="text"
            placeholder="Search doctors or specialization..."
            className="w-full bg-gray-50 border border-gray-200 rounded-2xl pl-12 pr-4 py-3.5 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
          />
        </div>

        {/* Consultation Type Toggle */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setConsultationType('in-person')}
            className={`py-3 rounded-2xl flex items-center justify-center space-x-2 transition-all ${
              consultationType === 'in-person'
                ? 'bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white shadow-lg'
                : 'bg-gray-50 text-[#718096] border border-gray-200'
            }`}
          >
            <User size={18} />
            <span>In-Person</span>
          </button>
          <button
            onClick={() => setConsultationType('online')}
            className={`py-3 rounded-2xl flex items-center justify-center space-x-2 transition-all ${
              consultationType === 'online'
                ? 'bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white shadow-lg'
                : 'bg-gray-50 text-[#718096] border border-gray-200'
            }`}
          >
            <Video size={18} />
            <span>Online</span>
          </button>
        </div>
      </div>

      <div className="px-5 py-6">
        {/* Demo Toggle - Remove in production */}
        <button
          onClick={() => setIsDoctorAvailable(!isDoctorAvailable)}
          className="mb-4 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl text-xs"
        >
          Demo: Toggle Doctor Availability
        </button>

        {/* Unavailability Banner */}
        {!isDoctorAvailable && (
          <div className="bg-orange-50 border-2 border-orange-200 rounded-[24px] p-5 mb-6 shadow-sm">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Calendar size={20} className="text-orange-600" />
              </div>
              <div>
                <p className="text-orange-900 font-semibold mb-1">Doctor Currently Unavailable</p>
                <p className="text-orange-700 text-sm">
                  Dr. Rajesh Mehta is not accepting appointments today. Please check back later or contact the clinic for emergency assistance.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Doctor Card - Single Doctor */}
        <h3 className="text-[#2D3748] mb-4">Your Doctor</h3>
        <div className={`bg-white rounded-[24px] p-5 shadow-lg mb-6 ${
          !isDoctorAvailable ? 'border-2 border-gray-300 opacity-60' : 'border-2 border-[#0A6659]/20'
        }`}>
          <div className="flex items-start space-x-4">
            <div className="relative">
              <img
                src={doctor.image}
                alt={doctor.name}
                className="w-16 h-16 rounded-2xl object-cover"
              />
              {consultationType === 'online' && isDoctorAvailable && (
                <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-lg flex items-center justify-center shadow-lg">
                  <Video size={12} className="text-white" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <p className="text-[#2D3748] mb-1">{doctor.name}</p>
              <p className="text-[#718096] text-sm mb-2">{doctor.specialization}</p>
              <div className="flex items-center space-x-3 text-xs">
                <div className="flex items-center space-x-1">
                  <Star size={12} className="text-yellow-500 fill-yellow-500" />
                  <span className="text-[#718096]">{doctor.rating} ({doctor.reviews})</span>
                </div>
                <span className="text-[#CBD5E0]">•</span>
                <span className="text-[#718096]">{doctor.experience}</span>
              </div>
            </div>
            <div className="text-right">
              <p className="text-[#0A6659] mb-1">₹{doctor.fee}</p>
              <span className={`px-3 py-1 text-xs rounded-lg ${
                isDoctorAvailable 
                  ? 'bg-green-50 text-green-600' 
                  : 'bg-gray-200 text-gray-600'
              }`}>
                {isDoctorAvailable ? 'Available' : 'Unavailable'}
              </span>
            </div>
          </div>
        </div>

        {/* Date Selection - Only show if doctor is available */}
        {isDoctorAvailable && (
          <>
            <h3 className="text-[#2D3748] mb-4">Select Date</h3>
            <div className="bg-white rounded-[24px] p-5 shadow-sm mb-6">
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
              />
            </div>
          </>
        )}

        {/* Time Selection - Only show if doctor is available and date is selected */}
        {isDoctorAvailable && selectedDate && (
          <>
            <h3 className="text-[#2D3748] mb-4">Select Time</h3>
            <div className="bg-white rounded-[24px] p-5 shadow-sm mb-6">
              <div className="grid grid-cols-3 gap-2">
                {timeSlots.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 rounded-xl text-sm transition-all ${
                      selectedTime === time
                        ? 'bg-gradient-to-r from-[#0A6659] to-[#00D9FF] text-white shadow-lg'
                        : 'bg-gray-50 text-[#718096] hover:bg-gray-100'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Book Button */}
        {selectedDate && selectedTime && (
          <button
            onClick={handleBookAppointment}
            className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[24px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center space-x-2"
          >
            <Calendar size={20} />
            <span>Confirm Booking</span>
          </button>
        )}
      </div>
    </div>
  );
}