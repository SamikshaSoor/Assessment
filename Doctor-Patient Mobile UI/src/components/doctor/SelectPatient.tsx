import { ArrowLeft, Search, Plus, User, Calendar as CalendarIcon, Clock, FileText, MapPin, Video, X } from 'lucide-react';
import { useState } from 'react';

interface SelectPatientProps {
  onNavigate: (screen: string) => void;
  onSelectPatient?: (patient: any) => void;
}

export function SelectPatient({ onNavigate }: SelectPatientProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [selectedDuration, setSelectedDuration] = useState(1); // 30 min by default
  const [selectedMode, setSelectedMode] = useState<'in-person' | 'video'>('in-person');

  const durations = ['15 min', '30 min', '45 min', '60 min'];

  const existingPatients = [
    {
      id: 'P001',
      name: 'Priya Sharma',
      age: 32,
      condition: 'Fever & Cold',
      phone: '+91 98765 43210',
      image: 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop',
    },
    {
      id: 'P002',
      name: 'Rajesh Kumar',
      age: 45,
      condition: 'Regular Checkup',
      phone: '+91 98765 43211',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    },
    {
      id: 'P003',
      name: 'Amit Patel',
      age: 58,
      condition: 'Blood Pressure',
      phone: '+91 98765 43212',
      image: 'https://images.unsplash.com/photo-1666886573421-d19e546cfc4e?w=200&h=200&fit=crop',
    },
    {
      id: 'P004',
      name: 'Sneha Reddy',
      age: 28,
      condition: 'Follow-up',
      phone: '+91 98765 43213',
      image: 'https://images.unsplash.com/photo-1758691462321-9b6c98c40f7e?w=200&h=200&fit=crop',
    },
    {
      id: 'P005',
      name: 'Vikram Singh',
      age: 38,
      condition: 'Diabetes',
      phone: '+91 98765 43214',
      image: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    },
  ];

  const filteredPatients = existingPatients.filter(patient =>
    patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    patient.phone.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelectPatient = (patient: any) => {
    setSelectedPatient(patient);
  };

  const handleSchedule = () => {
    // Handle appointment scheduling logic here
    onNavigate('appointments');
  };

  const handleBack = () => {
    if (selectedPatient) {
      setSelectedPatient(null);
    } else {
      onNavigate('appointments');
    }
  };

  // If patient is selected, show appointment form
  if (selectedPatient) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] pb-20">
        {/* Header */}
        <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
          <div className="flex items-center space-x-4 mb-2">
            <button
              onClick={handleBack}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">New Appointment</h2>
              <p className="text-[#718096] text-sm">Schedule appointment</p>
            </div>
          </div>
        </div>

        {/* Form Content */}
        <div className="px-5 pt-6 space-y-5">
          {/* Selected Patient Display */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Patient</label>
            <div className="bg-white border-2 border-[#0A6659] rounded-[20px] p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <img
                  src={selectedPatient.image}
                  alt={selectedPatient.name}
                  className="w-11 h-11 rounded-xl object-cover"
                />
                <div className="text-left">
                  <p className="text-[#2D3748]">{selectedPatient.name}</p>
                  <p className="text-[#718096] text-sm">#{selectedPatient.id}</p>
                </div>
              </div>
              <button
                onClick={() => setSelectedPatient(null)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <X size={16} className="text-[#4A5568]" />
              </button>
            </div>
          </div>

          {/* Date Selection */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Date</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3">
              <CalendarIcon size={20} className="text-[#718096]" />
              <input
                type="date"
                className="flex-1 bg-transparent outline-none text-[#2D3748]"
                defaultValue="2025-12-08"
              />
            </div>
          </div>

          {/* Time Selection */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Time</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3">
              <Clock size={20} className="text-[#718096]" />
              <input
                type="time"
                className="flex-1 bg-transparent outline-none text-[#2D3748]"
                defaultValue="09:00"
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Duration</label>
            <div className="grid grid-cols-4 gap-2">
              {durations.map((duration, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedDuration(index)}
                  className={`py-3 rounded-xl text-sm transition-all ${
                    selectedDuration === index
                      ? 'bg-[#0A6659] text-white'
                      : 'bg-gray-100 text-[#718096]'
                  }`}
                >
                  {duration}
                </button>
              ))}
            </div>
          </div>

          {/* Appointment Type */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Appointment Type</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3">
              <FileText size={20} className="text-[#718096]" />
              <input
                type="text"
                placeholder="e.g., Regular Checkup, Follow-up"
                className="flex-1 bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
              />
            </div>
          </div>

          {/* Mode Selection */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => setSelectedMode('in-person')}
                className={`py-4 rounded-[20px] flex items-center justify-center space-x-2 transition-all ${
                  selectedMode === 'in-person'
                    ? 'bg-[#0A6659] text-white'
                    : 'bg-gray-100 text-[#718096]'
                }`}
              >
                <MapPin size={18} />
                <span>In-Person</span>
              </button>
              <button 
                onClick={() => setSelectedMode('video')}
                className={`py-4 rounded-[20px] flex items-center justify-center space-x-2 transition-all ${
                  selectedMode === 'video'
                    ? 'bg-[#0A6659] text-white'
                    : 'bg-gray-100 text-[#718096]'
                }`}
              >
                <Video size={18} />
                <span>Video Call</span>
              </button>
            </div>
          </div>

          {/* Location */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Location</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4 flex items-center space-x-3">
              <MapPin size={20} className="text-[#718096]" />
              <input
                type="text"
                placeholder="e.g., Mehta Medical Center, Room 205"
                className="flex-1 bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
                defaultValue="Mehta Medical Center, Andheri"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="text-[#2D3748] mb-3 block">Notes (Optional)</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
              <textarea
                rows={3}
                placeholder="Add any additional notes..."
                className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0] resize-none"
              />
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2 pb-6">
            <button
              onClick={() => setSelectedPatient(null)}
              className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px] hover:bg-gray-200 transition-colors"
            >
              Change Patient
            </button>
            <button
              onClick={handleSchedule}
              className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              Schedule
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Show patient selection list
  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-2">
          <button
            onClick={handleBack}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">New Appointment</h2>
            <p className="text-[#718096] text-sm">Select a patient to continue</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 pt-6 space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A0AEC0]" />
          <input
            type="text"
            placeholder="Search by name or mobile number"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-white rounded-2xl pl-11 pr-4 py-4 text-[#2D3748] placeholder:text-[#A0AEC0] border-2 border-gray-200 focus:outline-none focus:ring-2 focus:ring-emerald-200 focus:border-transparent"
          />
        </div>

        {/* Add New Patient Button */}
        <button
          onClick={() => onNavigate('add-new-patient')}
          className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] py-4 flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-lg"
        >
          <Plus size={20} />
          <span>Add New Patient</span>
        </button>

        {/* Patient List */}
        <div className="space-y-3 pt-2">
          {filteredPatients.map((patient) => (
            <button
              key={patient.id}
              onClick={() => handleSelectPatient(patient)}
              className="w-full bg-white rounded-[20px] p-4 flex items-center space-x-4 hover:bg-gray-50 transition-colors text-left shadow-sm border-2 border-transparent hover:border-[#0A6659]"
            >
              <img
                src={patient.image}
                alt={patient.name}
                className="w-14 h-14 rounded-xl object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <p className="text-[#2D3748]">{patient.name}</p>
                  <span className="text-[#A0AEC0] text-xs">#{patient.id}</span>
                </div>
                <p className="text-[#718096] text-sm">
                  {patient.age} years • {patient.condition}
                </p>
              </div>
              <svg className="w-5 h-5 text-[#718096]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}