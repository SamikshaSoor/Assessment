import { ArrowLeft, Camera, Save } from 'lucide-react';
import { useState } from 'react';

interface EditProfileProps {
  onNavigate: (screen: string) => void;
}

export function EditProfile({ onNavigate }: EditProfileProps) {
  const [formData, setFormData] = useState({
    name: 'Siyam Patel',
    email: 'siyam.patel@email.com',
    phone: '+91 98765 43210',
    dateOfBirth: '1996-05-15',
    gender: 'Male',
    bloodGroup: 'O+',
    height: '175',
    weight: '72',
    address: '123 Main Street, Mumbai',
    emergencyContact: '+91 98765 43211',
    emergencyName: 'Priya Patel'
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
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Date of Birth</label>
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => handleChange('dateOfBirth', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Gender</label>
                  <select
                    value={formData.gender}
                    onChange={(e) => handleChange('gender', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  >
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Blood Group</label>
                  <select
                    value={formData.bloodGroup}
                    onChange={(e) => handleChange('bloodGroup', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  >
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Health Information */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Health Information</h3>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Height (cm)</label>
                  <input
                    type="number"
                    value={formData.height}
                    onChange={(e) => handleChange('height', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[#718096] text-sm mb-2 block">Weight (kg)</label>
                  <input
                    type="number"
                    value={formData.weight}
                    onChange={(e) => handleChange('weight', e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Contact Information</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Address</label>
                <textarea
                  value={formData.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  rows={3}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors resize-none"
                />
              </div>
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="bg-white rounded-[24px] p-5 shadow-sm">
            <h3 className="text-[#2D3748] mb-4">Emergency Contact</h3>
            <div className="space-y-4">
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Contact Name</label>
                <input
                  type="text"
                  value={formData.emergencyName}
                  onChange={(e) => handleChange('emergencyName', e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-[#2D3748] outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <div>
                <label className="text-[#718096] text-sm mb-2 block">Contact Number</label>
                <input
                  type="tel"
                  value={formData.emergencyContact}
                  onChange={(e) => handleChange('emergencyContact', e.target.value)}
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
