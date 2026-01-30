import { ArrowLeft, MapPin, Video } from 'lucide-react';
import { useState } from 'react';

interface AddNewPatientProps {
  onNavigate: (screen: string) => void;
  onAddPatient: (patient: any) => void;
}

export function AddNewPatient({ onNavigate, onAddPatient }: AddNewPatientProps) {
  const [patientData, setPatientData] = useState({
    name: '',
    age: '',
    gender: 'male',
    phone: '',
    email: '',
    condition: '',
    mode: 'in-person' as 'in-person' | 'video'
  });

  const handleSubmit = () => {
    const newPatient = {
      id: `P${String(Math.floor(Math.random() * 900) + 100).padStart(3, '0')}`,
      name: patientData.name,
      age: parseInt(patientData.age),
      condition: patientData.condition,
      image: patientData.gender === 'female' 
        ? 'https://images.unsplash.com/photo-1676552055618-22ec8cde399a?w=200&h=200&fit=crop'
        : 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
      mode: patientData.mode
    };
    
    onAddPatient(newPatient);
    onNavigate('select-patient');
  };

  const isFormValid = patientData.name && patientData.age && patientData.phone && patientData.condition;

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4 mb-2">
          <button
            onClick={() => onNavigate('select-patient')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Add New Patient</h2>
            <p className="text-[#718096] text-sm">Register a new patient</p>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-5 pt-6 space-y-5">
        {/* Full Name */}
        <div>
          <label className="text-[#2D3748] mb-3 block">Full Name *</label>
          <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
            <input
              type="text"
              placeholder="Enter patient name"
              value={patientData.name}
              onChange={(e) => setPatientData({ ...patientData, name: e.target.value })}
              className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
            />
          </div>
        </div>

        {/* Age and Gender */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[#2D3748] mb-3 block">Age *</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
              <input
                type="number"
                placeholder="Age"
                value={patientData.age}
                onChange={(e) => setPatientData({ ...patientData, age: e.target.value })}
                className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
              />
            </div>
          </div>
          <div>
            <label className="text-[#2D3748] mb-3 block">Gender *</label>
            <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
              <select
                value={patientData.gender}
                onChange={(e) => setPatientData({ ...patientData, gender: e.target.value })}
                className="w-full bg-transparent outline-none text-[#2D3748]"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>
        </div>

        {/* Phone Number */}
        <div>
          <label className="text-[#2D3748] mb-3 block">Phone Number *</label>
          <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
            <input
              type="tel"
              placeholder="+91 XXXXX XXXXX"
              value={patientData.phone}
              onChange={(e) => setPatientData({ ...patientData, phone: e.target.value })}
              className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label className="text-[#2D3748] mb-3 block">Email (Optional)</label>
          <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
            <input
              type="email"
              placeholder="email@example.com"
              value={patientData.email}
              onChange={(e) => setPatientData({ ...patientData, email: e.target.value })}
              className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
            />
          </div>
        </div>

        {/* Reason for Visit */}
        <div>
          <label className="text-[#2D3748] mb-3 block">Reason for Visit *</label>
          <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
            <input
              type="text"
              placeholder="e.g., Fever & Cold, Regular Checkup"
              value={patientData.condition}
              onChange={(e) => setPatientData({ ...patientData, condition: e.target.value })}
              className="w-full bg-transparent outline-none text-[#2D3748] placeholder:text-[#A0AEC0]"
            />
          </div>
        </div>

        {/* Mode of Visit */}
        <div>
          <label className="text-[#2D3748] mb-3 block">Mode of Visit *</label>
          <div className="bg-white border-2 border-gray-200 rounded-[20px] p-4">
            <select
              value={patientData.mode}
              onChange={(e) => setPatientData({ ...patientData, mode: e.target.value as 'in-person' | 'video' })}
              className="w-full bg-transparent outline-none text-[#2D3748]"
            >
              <option value="in-person">In-Person</option>
              <option value="video">Video Consultation</option>
            </select>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2 pb-6">
          <button
            onClick={() => onNavigate('select-patient')}
            className="py-4 bg-gray-100 text-[#2D3748] rounded-[20px] hover:bg-gray-200 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            disabled={!isFormValid}
            className="py-4 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Add Patient
          </button>
        </div>
      </div>
    </div>
  );
}