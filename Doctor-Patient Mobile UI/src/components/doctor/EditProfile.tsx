import { ArrowLeft, Camera, Save } from 'lucide-react';
import { useState } from 'react';

interface EditProfileProps {
  onNavigate: (screen: string) => void;
}

export function EditProfile({ onNavigate }: EditProfileProps) {
  const [formData, setFormData] = useState({
    name: 'Dr. Rajesh Mehta',
    email: 'rajesh.mehta@clinic.com',
    phone: '+91 98765 43210',
    specialization: 'General Medicine',
    qualification: 'MBBS, MD',
    experience: '15',
    registrationNumber: 'MED-2008-12345',
    clinicName: 'Mehta Health Clinic',
    clinicAddress: '456 Medical Street, Mumbai',
    consultationFee: '800',
    languages: 'English, Hindi, Gujarati',
    availability: 'Mon-Sat, 9 AM - 6 PM'
  });

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    // Save logic here
    onNavigate('profile');
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Edit Profile</h2>
            <p className="text-[#718096] text-sm">Update your information</p>
          </div>
        </div>
      </div>

      {/* Profile Picture */}
      <div className="px-5 py-6">
        <div className="flex flex-col items-center mb-6">
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop"
              alt="Profile"
              className="w-28 h-28 rounded-[28px] object-cover border-4 border-white shadow-lg"
            />
            <button className="absolute bottom-0 right-0 w-10 h-10 bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-xl flex items-center justify-center shadow-lg border-2 border-white">
              <Camera size={18} className="text-white" />
            </button>
          </div>
          <p className="text-[#718096] text-sm mt-3">Tap to change photo</p>
        </div>

        {/* Form */}
        <div className="space-y-4">
          {/* Personal Information */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Personal Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Full Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleChange('name', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Phone Number</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Professional Information */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Professional Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Specialization</label>
                <input
                  type="text"
                  value={formData.specialization}
                  onChange={(e) => handleChange('specialization', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Qualification</label>
                <input
                  type="text"
                  value={formData.qualification}
                  onChange={(e) => handleChange('qualification', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Experience (years)</label>
                  <input
                    type="number"
                    value={formData.experience}
                    onChange={(e) => handleChange('experience', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Consultation Fee</label>
                  <input
                    type="number"
                    value={formData.consultationFee}
                    onChange={(e) => handleChange('consultationFee', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  />
                </div>
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Registration Number</label>
                <input
                  type="text"
                  value={formData.registrationNumber}
                  onChange={(e) => handleChange('registrationNumber', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Languages</label>
                <input
                  type="text"
                  value={formData.languages}
                  onChange={(e) => handleChange('languages', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Clinic Information */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Clinic Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Clinic Name</label>
                <input
                  type="text"
                  value={formData.clinicName}
                  onChange={(e) => handleChange('clinicName', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Clinic Address</label>
                <textarea
                  value={formData.clinicAddress}
                  onChange={(e) => handleChange('clinicAddress', e.target.value)}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors resize-none"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Availability</label>
                <input
                  type="text"
                  value={formData.availability}
                  onChange={(e) => handleChange('availability', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Save Button */}
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[20px] shadow-lg hover:scale-[1.02] active:scale-[0.98] transition-transform flex items-center justify-center space-x-2"
          >
            <Save size={20} />
            <span>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  );
}
