import { ArrowLeft, Plus, Clock, MapPin, Video, Phone, Calendar as CalendarIcon, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface AppointmentsProps {
  onNavigate: (screen: string) => void;
}

export function Appointments({ onNavigate }: AppointmentsProps) {
  const [activeTab, setActiveTab] = useState(0);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const tabs = ['Today', 'Upcoming', 'Online', 'Past'];

  const todayAppointments = [
    {
      id: 1,
      patientName: 'Priya Sharma',
      patientImage: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      time: '09:30 AM',
      date: 'Today, Dec 8',
      type: 'Fever & Cold',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '30 min'
    },
    {
      id: 2,
      patientName: 'Rajesh Kumar',
      patientImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      time: '11:00 AM',
      date: 'Today, Dec 8',
      type: 'Regular Checkup',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '30 min'
    },
    {
      id: 3,
      patientName: 'Amit Patel',
      patientImage: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      time: '02:00 PM',
      date: 'Today, Dec 8',
      type: 'Blood Pressure',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '20 min'
    },
    {
      id: 4,
      patientName: 'Sneha Reddy',
      patientImage: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      time: '03:30 PM',
      date: 'Today, Dec 8',
      type: 'Follow-up',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '25 min'
    },
    {
      id: 5,
      patientName: 'Vikram Singh',
      patientImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      time: '04:30 PM',
      date: 'Today, Dec 8',
      type: 'Diabetes',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '30 min'
    },
  ];

  const upcomingAppointments = [
    {
      id: 6,
      patientName: 'Anita Desai',
      patientImage: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      time: '10:00 AM',
      date: 'Dec 9, 2025',
      type: 'Skin Allergy',
      mode: 'video',
      location: 'Video Call',
      status: 'upcoming',
      duration: '30 min'
    },
    {
      id: 7,
      patientName: 'Karan Mehta',
      patientImage: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      time: '02:30 PM',
      date: 'Dec 10, 2025',
      type: 'Dental Checkup',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '45 min'
    },
    {
      id: 8,
      patientName: 'Meera Shah',
      patientImage: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      time: '11:00 AM',
      date: 'Dec 12, 2025',
      type: 'Vaccination',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'upcoming',
      duration: '15 min'
    },
  ];

  const pastAppointments = [
    {
      id: 9,
      patientName: 'Rohit Sharma',
      patientImage: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      time: '09:00 AM',
      date: 'Dec 7, 2025',
      type: 'Fever',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'completed',
      duration: '30 min'
    },
    {
      id: 10,
      patientName: 'Sonal Kapoor',
      patientImage: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      time: '03:00 PM',
      date: 'Dec 6, 2025',
      type: 'Regular Checkup',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'completed',
      duration: '30 min'
    },
    {
      id: 11,
      patientName: 'Arjun Rao',
      patientImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      time: '10:30 AM',
      date: 'Dec 5, 2025',
      type: 'Blood Test',
      mode: 'in-person',
      location: 'Mehta Medical Center',
      status: 'completed',
      duration: '20 min'
    },
  ];

  const onlineAppointments = [
    {
      id: 12,
      patientName: 'Kavya Iyer',
      patientImage: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
      time: '10:00 AM',
      date: 'Today, Dec 8',
      type: 'Follow-up Consultation',
      mode: 'video',
      location: 'Video Call',
      status: 'upcoming',
      duration: '30 min',
      meetingLink: 'https://meet.healthcare.com/abc123'
    },
    {
      id: 13,
      patientName: 'Rohan Patel',
      patientImage: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
      time: '02:00 PM',
      date: 'Dec 9, 2025',
      type: 'Dermatology Consultation',
      mode: 'video',
      location: 'Video Call',
      status: 'upcoming',
      duration: '25 min',
      meetingLink: 'https://meet.healthcare.com/def456'
    },
    {
      id: 14,
      patientName: 'Nisha Sharma',
      patientImage: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
      time: '04:30 PM',
      date: 'Dec 10, 2025',
      type: 'Mental Health Check',
      mode: 'video',
      location: 'Video Call',
      status: 'upcoming',
      duration: '45 min',
      meetingLink: 'https://meet.healthcare.com/ghi789'
    },
    {
      id: 15,
      patientName: 'Aditya Kumar',
      patientImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      time: '11:00 AM',
      date: 'Dec 12, 2025',
      type: 'Prescription Review',
      mode: 'video',
      location: 'Video Call',
      status: 'upcoming',
      duration: '20 min',
      meetingLink: 'https://meet.healthcare.com/jkl012'
    },
  ];

  const getCurrentAppointments = () => {
    if (activeTab === 0) return todayAppointments;
    if (activeTab === 1) return upcomingAppointments;
    if (activeTab === 2) return onlineAppointments;
    return pastAppointments;
  };

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  const getDisplayDate = () => {
    const today = new Date();
    if (selectedDate.toDateString() === today.toDateString()) {
      return 'Today';
    }
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    if (selectedDate.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    }
    return selectedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const handleDateChange = (newDate: Date) => {
    setSelectedDate(newDate);
    setShowDatePicker(false);
  };

  const currentAppointments = getCurrentAppointments();

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">Appointments</h2>
              <p className="text-[#718096] text-sm">{currentAppointments.length} scheduled today</p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('newAppointment')}
            className="w-11 h-11 bg-[#0A6659] rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <Plus size={20} className="text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`flex-1 py-3 rounded-2xl text-sm ${
                index === activeTab
                  ? 'bg-[#0A6659] text-white shadow-sm'
                  : 'bg-gray-50 text-[#718096]'
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Date Selector */}
      <div className="px-5 py-4">
        <button
          onClick={() => setShowDatePicker(true)}
          className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-center justify-between hover:shadow-md transition-shadow"
        >
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 bg-emerald-50 rounded-xl flex items-center justify-center">
              <CalendarIcon size={20} className="text-[#0A6659]" />
            </div>
            <div>
              <p className="text-[#2D3748] text-sm font-semibold">{getDisplayDate()}</p>
              <p className="text-[#718096] text-xs">{formatDate(selectedDate)}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-[#0A6659]" />
        </button>
      </div>

      {/* Date Picker Modal */}
      {showDatePicker && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-white rounded-t-[32px] shadow-2xl animate-slide-up pb-safe">
            {/* Modal Header */}
            <div className="px-5 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748] font-bold">Select Date</h3>
                <button
                  onClick={() => setShowDatePicker(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={18} className="text-[#4A5568]" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Filter appointments by date</p>
            </div>

            {/* Modal Content */}
            <div className="px-5 py-6">
              {/* Quick Date Selection */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button
                  onClick={() => handleDateChange(new Date())}
                  className="px-4 py-3 bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] text-white rounded-xl text-sm hover:scale-105 transition-transform"
                >
                  Today
                </button>
                <button
                  onClick={() => {
                    const tomorrow = new Date();
                    tomorrow.setDate(tomorrow.getDate() + 1);
                    handleDateChange(tomorrow);
                  }}
                  className="px-4 py-3 bg-gray-100 text-[#2D3748] rounded-xl text-sm hover:bg-gray-200 transition-colors"
                >
                  Tomorrow
                </button>
                <button
                  onClick={() => {
                    const nextWeek = new Date();
                    nextWeek.setDate(nextWeek.getDate() + 7);
                    handleDateChange(nextWeek);
                  }}
                  className="px-4 py-3 bg-gray-100 text-[#2D3748] rounded-xl text-sm hover:bg-gray-200 transition-colors"
                >
                  Next Week
                </button>
              </div>

              {/* Calendar Input */}
              <div className="bg-gray-50 rounded-2xl p-4 mb-4">
                <label className="text-[#718096] text-xs mb-2 block">Choose Custom Date</label>
                <input
                  type="date"
                  value={selectedDate.toISOString().split('T')[0]}
                  onChange={(e) => {
                    const newDate = new Date(e.target.value);
                    newDate.setHours(12, 0, 0, 0); // Set to noon to avoid timezone issues
                    setSelectedDate(newDate);
                  }}
                  className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>

              {/* Selected Date Display */}
              <div className="bg-emerald-50 rounded-2xl p-4 border-2 border-emerald-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] rounded-xl flex items-center justify-center">
                    <CalendarIcon size={20} className="text-white" />
                  </div>
                  <div>
                    <p className="text-[#2D3748] font-semibold text-sm">Selected Date</p>
                    <p className="text-[#0A6659] text-xs">{formatDate(selectedDate)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t border-gray-100">
              <button
                onClick={() => setShowDatePicker(false)}
                className="w-full py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                Apply Filter
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Appointments List */}
      <div className="px-5 space-y-4 pb-6">
        {currentAppointments.map((appointment) => (
          <div
            key={appointment.id}
            className="w-full bg-[rgb(255,255,255)] rounded-[28px] p-6 shadow-lg"
          >
            <div className="flex items-start justify-between mb-4">
              <button
                onClick={() => onNavigate('history')}
                className="flex items-center space-x-4 flex-1 text-left"
              >
                <div className="relative">
                  <img
                    src={appointment.patientImage}
                    alt={appointment.patientName}
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-gray-300"
                  />
                  {appointment.mode === 'video' && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-r from-[#0A6659] to-[#00D9FF] rounded-lg flex items-center justify-center shadow-lg">
                      <Video size={12} className="text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-[#2D3748] mb-1">{appointment.patientName}</p>
                  <p className="text-[#4A5568] text-sm">{appointment.type}</p>
                </div>
              </button>
              <div className="flex space-x-2">
                {appointment.mode === 'video' && activeTab === 2 ? (
                  <button className="px-4 h-10 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl flex items-center justify-center space-x-2 hover:scale-105 transition-transform">
                    <Video size={16} />
                    <span className="text-sm">Join</span>
                  </button>
                ) : (
                  <button className="w-10 h-10 bg-white/60 backdrop-blur-sm rounded-xl flex items-center justify-center border border-gray-300">
                    <Phone size={18} className="text-[#2D3748]" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Clock size={16} className="text-[#4A5568]" />
                  <span className="text-[#2D3748] text-sm">{appointment.time}</span>
                </div>
                
              </div>
              <div className="px-4 py-2 bg-white/60 backdrop-blur-sm rounded-xl border border-gray-300">
                <span className="text-[#2D3748] text-sm whitespace-nowrap">{appointment.duration}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Empty State Cards */}
        <div className="bg-white rounded-[24px] p-8 shadow-sm text-center">
          <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <CalendarIcon size={28} className="text-[#A0AEC0]" />
          </div>
          <p className="text-[#2D3748] mb-2">No more appointments</p>
          <p className="text-[#718096] text-sm">You&apos;ve completed all appointments for today</p>
        </div>
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => onNavigate('newAppointment')}
        className="fixed bottom-28 right-8 w-14 h-14 bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-2xl shadow-2xl flex items-center justify-center hover:scale-105 transition-transform"
      >
        <Plus size={24} className="text-white" />
      </button>
    </div>
  );
}