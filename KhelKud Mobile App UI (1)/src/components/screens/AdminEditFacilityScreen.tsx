import { ArrowLeft, MapPin, Phone, Clock } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEditFacilityScreenProps {
  navigate: (screen: string, data?: any) => void;
  facility?: any;
}

export default function AdminEditFacilityScreen({ navigate, facility }: AdminEditFacilityScreenProps) {
  const [formData, setFormData] = useState({
    name: facility?.name || '',
    address: facility?.address || '',
    city: facility?.city || '',
    phone: facility?.phone || '',
    email: facility?.email || '',
    openingTime: facility?.openingTime || '',
    closingTime: facility?.closingTime || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Facility updated successfully!');
    navigate('admin-facility-detail', { facilityId: facility?.id });
  };

  const handleCancel = () => {
    navigate('admin-facility-detail', { facilityId: facility?.id });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={handleCancel}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Edit Facility</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Facility Name */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Facility Name <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                required
              />
            </div>
          </div>

          {/* Address */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Address <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-3 w-4 h-4 text-[#718096]" />
              <textarea
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                rows={3}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent resize-none"
                required
              />
            </div>
          </div>

          {/* City */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              City <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              value={formData.city}
              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
              required
            />
          </div>

          {/* Contact Details */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Phone Number <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-3">Operating Hours</h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Opening Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="time"
                    value={formData.openingTime}
                    onChange={(e) => setFormData({ ...formData, openingTime: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Closing Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="time"
                    value={formData.closingTime}
                    onChange={(e) => setFormData({ ...formData, closingTime: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-medium hover:bg-[#F5F6F8] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[10px] font-medium hover:bg-[#086650] transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
