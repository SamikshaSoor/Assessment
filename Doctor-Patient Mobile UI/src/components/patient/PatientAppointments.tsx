import { ArrowLeft, Plus, Calendar, Clock, MapPin, Star, Phone, Video, X } from 'lucide-react';
import { useState } from 'react';
import { RatingReviewModal } from './RatingReviewModal';

interface PatientAppointmentsProps {
  onNavigate: (screen: string) => void;
}

export function PatientAppointments({ onNavigate }: PatientAppointmentsProps) {
  const [activeTab, setActiveTab] = useState<'Upcoming' | 'Past'>('Upcoming');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [ratedAppointments, setRatedAppointments] = useState<Set<number>>(new Set());
  const tabs = ['Upcoming', 'Past'];

  const upcomingAppointments = [
    {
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
    },
    {
      id: 2,
      doctorName: 'Dr. Rajesh Mehta',
      doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      specialty: 'General Medicine',
      date: 'Dec 18, 2025',
      time: '2:30 PM',
      fee: 1200,
      rating: 4.9,
      type: 'video',
      status: 'confirmed'
    },
    {
      id: 3,
      doctorName: 'Dr. Rajesh Mehta',
      doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      specialty: 'General Medicine',
      date: 'Dec 22, 2025',
      time: '11:30 AM',
      fee: 1000,
      rating: 4.9,
      type: 'in-person',
      status: 'confirmed'
    },
  ];

  const pastAppointments = [
    {
      id: 4,
      doctorName: 'Dr. Rajesh Mehta',
      doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      specialty: 'General Medicine',
      date: 'Nov 28, 2025',
      time: '10:00 AM',
      fee: 800,
      rating: 4.9,
      type: 'in-person',
      status: 'completed'
    },
    {
      id: 5,
      doctorName: 'Dr. Rajesh Mehta',
      doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      specialty: 'General Medicine',
      date: 'Nov 15, 2025',
      time: '3:00 PM',
      fee: 800,
      rating: 4.9,
      type: 'video',
      status: 'completed'
    },
    {
      id: 6,
      doctorName: 'Dr. Rajesh Mehta',
      doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      specialty: 'General Medicine',
      date: 'Oct 30, 2025',
      time: '11:00 AM',
      fee: 800,
      rating: 4.9,
      type: 'in-person',
      status: 'completed'
    },
  ];

  const appointments = activeTab === 'Upcoming' ? upcomingAppointments : pastAppointments;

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
              <h2 className="text-[#2D3748]">My Appointments</h2>
              <p className="text-[#718096] text-sm">
                {activeTab === 'Upcoming' ? `${upcomingAppointments.length} upcoming` : `${pastAppointments.length} completed`}
              </p>
            </div>
          </div>
          <button 
            onClick={() => onNavigate('bookAppointment')}
            className="w-11 h-11 bg-[#0A6659] rounded-full flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-transform"
          >
            <Plus size={20} className="text-white" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex space-x-2">
          {tabs.map((tab) => (
            <button
              key={tab}
              className={`flex-1 py-3 rounded-2xl text-sm transition-all ${
                activeTab === tab
                  ? 'bg-[#0A6659] text-white shadow-sm'
                  : 'bg-gray-50 text-[#718096]'
              }`}
              onClick={() => setActiveTab(tab as 'Upcoming' | 'Past')}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Appointments List */}
      <div className="px-5 py-6 space-y-4">
        {appointments.map((appointment) => (
          <div
            key={appointment.id}
            className="bg-white rounded-[24px] p-5 shadow-sm"
          >
            <div className="flex items-start space-x-4 mb-4">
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
                  <span className="text-[#A0AEC0] text-sm">(250+)</span>
                </div>
              </div>
              <span className="px-3 py-1.5 bg-green-50 text-green-600 text-xs rounded-xl">
                {appointment.status}
              </span>
            </div>

            <div className="space-y-2 mb-4 bg-gray-50 rounded-2xl p-4">
              <div className="flex items-center space-x-3">
                <Calendar size={16} className="text-[#718096]" />
                <span className="text-[#2D3748] text-sm">{appointment.date}</span>
                <span className="text-[#A0AEC0]">•</span>
                <Clock size={16} className="text-[#718096]" />
                <span className="text-[#2D3748] text-sm">{appointment.time}</span>
              </div>
              {appointment.type === 'video' && (
                <div className="flex items-center space-x-3">
                  <Video size={16} className="text-[#718096]" />
                  <span className="text-[#2D3748] text-sm">Video Consultation</span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between mb-4">
              <p className="text-[#718096] text-sm">Consultation Fee</p>
              <p className="text-[#2D3748]">₹{appointment.fee}</p>
            </div>

            <div className="space-y-3">
              {activeTab === 'Past' ? (
                // Past appointment actions
                <>
                  <button
                    onClick={() => onNavigate('bookAppointment')}
                    className="w-full px-5 py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl text-sm shadow-md hover:shadow-lg"
                  >
                    Book Again
                  </button>
                  <button
                    onClick={() => {
                      setSelectedAppointment(appointment);
                      setShowDetailsModal(true);
                    }}
                    className="w-full px-5 py-3 bg-gray-100 text-[#4A5568] rounded-xl text-sm hover:bg-gray-200"
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      setSelectedAppointment(appointment);
                      setShowRatingModal(true);
                    }}
                    className={`w-full px-5 py-3 rounded-xl text-sm ${
                      ratedAppointments.has(appointment.id)
                        ? 'bg-green-50 text-green-600 cursor-not-allowed border border-green-200'
                        : 'bg-gray-100 text-[#4A5568] hover:bg-gray-200'
                    }`}
                    disabled={ratedAppointments.has(appointment.id)}
                  >
                    {ratedAppointments.has(appointment.id) ? '✓ Rated' : 'Rate & Review'}
                  </button>
                </>
              ) : appointment.type === 'video' ? (
                // Upcoming video appointment actions
                <>
                  <button className="w-full px-5 py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl text-sm shadow-md hover:shadow-lg flex items-center justify-center space-x-2">
                    <Video size={18} />
                    <span>Join Video Call</span>
                  </button>
                  <button
                    onClick={() => onNavigate('rescheduleAppointment')}
                    className="w-full px-5 py-3 bg-gray-100 text-[#4A5568] rounded-xl text-sm hover:bg-gray-200"
                  >
                    Reschedule
                  </button>
                </>
              ) : (
                // Upcoming in-person appointment actions
                <>
                  <button
                    onClick={() => onNavigate('rescheduleAppointment')}
                    className="w-full px-5 py-3 bg-gray-100 text-[#4A5568] rounded-xl text-sm hover:bg-gray-200"
                  >
                    Reschedule
                  </button>
                  <button
                    onClick={() => {
                      setSelectedAppointment(appointment);
                      setShowDetailsModal(true);
                    }}
                    className="w-full px-5 py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl text-sm shadow-md hover:shadow-lg"
                  >
                    View Details
                  </button>
                </>
              )}
            </div>
          </div>
        ))}

        {/* Empty State for No Appointments */}
        {appointments.length === 0 && (
          <div className="bg-white rounded-[24px] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Calendar size={32} className="text-[#CBD5E0]" />
            </div>
            <p className="text-[#2D3748] mb-2">No Appointments Yet</p>
            <p className="text-[#718096] text-sm mb-4">Book your first appointment with a doctor</p>
            <button 
              onClick={() => onNavigate('bookAppointment')}
              className="px-6 py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              Book Appointment
            </button>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button 
        onClick={() => onNavigate('bookAppointment')}
        className="fixed bottom-28 right-8 w-14 h-14 bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-2xl shadow-2xl flex items-center justify-center hover:scale-105 transition-transform z-10"
      >
        <Plus size={24} className="text-white" />
      </button>

      {/* View Details Modal */}
      {showDetailsModal && selectedAppointment && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-40 flex items-end">
          <div className="w-full bg-white rounded-t-[32px] shadow-2xl animate-slide-up" style={{ maxHeight: '90vh' }}>
            {/* Modal Header */}
            <div className="px-5 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748]">Appointment Details</h3>
                <button
                  onClick={() => setShowDetailsModal(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <X size={18} className="text-[#4A5568]" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Complete appointment information</p>
            </div>

            {/* Modal Content */}
            <div className="px-5 py-6 space-y-5 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 140px)' }}>
              {/* Doctor Info */}
              <div className="flex items-center space-x-4">
                <img
                  src={selectedAppointment.doctorImage}
                  alt={selectedAppointment.doctorName}
                  className="w-20 h-20 rounded-2xl object-cover"
                />
                <div className="flex-1">
                  <p className="text-[#2D3748] mb-1">{selectedAppointment.doctorName}</p>
                  <p className="text-[#718096] text-sm mb-2">{selectedAppointment.specialty}</p>
                  <div className="flex items-center space-x-1">
                    <Star size={14} className="text-yellow-400" fill="#FBBF24" />
                    <span className="text-[#2D3748] text-sm">{selectedAppointment.rating}</span>
                    <span className="text-[#A0AEC0] text-sm">(250+ reviews)</span>
                  </div>
                </div>
              </div>

              {/* Appointment Information */}
              <div className="space-y-3">
                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-[#718096] text-xs mb-2">Date & Time</p>
                  <div className="flex items-center space-x-2">
                    <Calendar size={18} className="text-[#0A6659]" />
                    <p className="text-[#2D3748]">{selectedAppointment.date} • {selectedAppointment.time}</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-[#718096] text-xs mb-2">Appointment Type</p>
                  <div className="flex items-center space-x-2">
                    {selectedAppointment.type === 'video' ? (
                      <>
                        <Video size={18} className="text-[#0A6659]" />
                        <p className="text-[#2D3748]">Video Consultation</p>
                      </>
                    ) : (
                      <>
                        <MapPin size={18} className="text-[#0A6659]" />
                        <p className="text-[#2D3748]">In-Person Visit</p>
                      </>
                    )}
                  </div>
                </div>

                {selectedAppointment.type === 'in-person' && (
                  <div className="bg-gray-50 rounded-2xl p-4">
                    <p className="text-[#718096] text-xs mb-2">Location</p>
                    <p className="text-[#2D3748]">Mehta Medical Center, Andheri, Mumbai</p>
                  </div>
                )}

                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-[#718096] text-xs mb-2">Consultation Fee</p>
                  <p className="text-[#2D3748]">₹{selectedAppointment.fee}</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-4">
                  <p className="text-[#718096] text-xs mb-2">Status</p>
                  <span className="inline-block px-3 py-1.5 bg-green-50 text-green-600 text-sm rounded-xl border border-green-200">
                    {selectedAppointment.status}
                  </span>
                </div>
              </div>

              {/* Contact Options */}
              <div>
                <p className="text-[#2D3748] mb-3">Need Help?</p>
                <div className="grid grid-cols-2 gap-3">
                  <button className="px-4 py-3 bg-gray-50 rounded-[16px] flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors">
                    <Phone size={18} className="text-[#0A6659]" />
                    <span className="text-[#2D3748] text-sm">Call Clinic</span>
                  </button>
                  <button className="px-4 py-3 bg-gray-50 rounded-[16px] flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors">
                    <MapPin size={18} className="text-[#0A6659]" />
                    <span className="text-[#2D3748] text-sm">Get Directions</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 py-4 border-t border-gray-100">
              <button
                onClick={() => setShowDetailsModal(false)}
                className="w-full py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[16px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Rating & Review Modal */}
      {showRatingModal && selectedAppointment && (
        <RatingReviewModal
          appointment={selectedAppointment}
          onClose={() => setShowRatingModal(false)}
          onRatingSubmitted={(appointmentId) => {
            setRatedAppointments(prev => new Set([...prev, appointmentId]));
          }}
        />
      )}
    </div>
  );
}