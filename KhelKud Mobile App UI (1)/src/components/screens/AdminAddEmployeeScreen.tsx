import { ArrowLeft, Eye, EyeOff } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddEmployeeScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddEmployeeScreen({ navigate }: AdminAddEmployeeScreenProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    password: '',
    mobile: '',
    email: '',
    facility: '',
    role: '',
    status: 'active',
  });

  const facilities = ['Dharampeth Sports Complex', 'Manish Nagar Stadium', 'Ayodhya Nagar Arena', 'All Facilities'];
  const roles = ['Super Administrator', 'Facility Manager', 'Front Desk', 'Booking Manager'];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    if (!formData.fullName || !formData.username || !formData.password || !formData.mobile || !formData.facility || !formData.role) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Admin added successfully!');
    navigate('admin-employees');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-employees')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add Admin</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Full Name */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Full Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter full name"
              value={formData.fullName}
              onChange={(e) => handleInputChange('fullName', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Username */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Username <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter username"
              value={formData.username}
              onChange={(e) => handleInputChange('username', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Password <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter password"
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718096] hover:text-[#39434F]"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Number */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Mobile Number <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="tel"
              placeholder="Enter mobile number"
              value={formData.mobile}
              onChange={(e) => handleInputChange('mobile', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter email address"
              value={formData.email}
              onChange={(e) => handleInputChange('email', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Assigned Facility */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Assigned Facility <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.facility}
              onChange={(e) => handleInputChange('facility', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select facility</option>
              {facilities.map((facility) => (
                <option key={facility} value={facility}>{facility}</option>
              ))}
            </select>
          </div>

          {/* Role */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Role <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.role}
              onChange={(e) => handleInputChange('role', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select role</option>
              {roles.map((role) => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Status
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => handleInputChange('status', 'active')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.status === 'active'
                    ? 'bg-[#0A8F58] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => handleInputChange('status', 'inactive')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.status === 'inactive'
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-[74px] left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="max-w-[402px] mx-auto flex gap-3">
          <button
            onClick={() => navigate('admin-employees')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Admin
          </button>
        </div>
      </div>
    </div>
  );
}
