import { ArrowLeft, Trophy, FileText, DollarSign, Clock, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEditSportScreenProps {
  navigate: (screen: string, data?: any) => void;
  sport?: any;
}

export default function AdminEditSportScreen({ navigate, sport }: AdminEditSportScreenProps) {
  const [formData, setFormData] = useState({
    name: sport?.name || '',
    category: sport?.category || '',
    description: sport?.description || '',
    icon: sport?.icon || '🏸',
    basePrice: sport?.pricing?.basePrice || '',
    peakHourPrice: sport?.pricing?.peakHourPrice || '',
    weekendPrice: sport?.pricing?.weekendPrice || '',
    membershipDiscount: sport?.pricing?.membershipDiscount || '',
    totalSlots: sport?.slotCapacity?.totalSlots || '',
    timeInterval: sport?.slotCapacity?.timeInterval || '',
    sessionDuration: sport?.slotCapacity?.sessionDuration || '',
    maxBookingsPerDay: sport?.slotCapacity?.maxBookingsPerDay || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Sport updated successfully!');
    navigate('admin-sport-detail', { sportId: sport?.id });
  };

  const handleCancel = () => {
    navigate('admin-sport-detail', { sportId: sport?.id });
  };

  const sportIcons = ['🏸', '🎾', '⚽', '🏀', '🏐', '🏏', '🏒', '🥊', '🏊', '🧘'];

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
          <h2 className="text-[#39434F]">Edit Sport</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Basic Information */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-4">Basic Information</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Sport Name <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Category <span className="text-[#EF4444]">*</span>
                </label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Racquet Sports">Racquet Sports</option>
                  <option value="Team Sports">Team Sports</option>
                  <option value="Individual Sports">Individual Sports</option>
                  <option value="Combat Sports">Combat Sports</option>
                  <option value="Water Sports">Water Sports</option>
                </select>
              </div>

              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Icon
                </label>
                <div className="grid grid-cols-5 gap-2">
                  {sportIcons.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setFormData({ ...formData, icon })}
                      className={`p-3 rounded-[8px] text-[24px] border-2 transition-all ${
                        formData.icon === icon
                          ? 'border-[#0A8F58] bg-[#E8F5F1]'
                          : 'border-[#ECEFF2] bg-white hover:border-[#CBD5E0]'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Description
                </label>
                <div className="relative">
                  <FileText className="absolute left-3 top-3 w-4 h-4 text-[#718096]" />
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing Information */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-4">Pricing Information</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Base Price (₹) <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.basePrice}
                      onChange={(e) => setFormData({ ...formData, basePrice: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Peak Hour Price (₹)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.peakHourPrice}
                      onChange={(e) => setFormData({ ...formData, peakHourPrice: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Weekend Price (₹)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.weekendPrice}
                      onChange={(e) => setFormData({ ...formData, weekendPrice: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Member Discount (%)
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.membershipDiscount}
                      onChange={(e) => setFormData({ ...formData, membershipDiscount: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Slot Configuration */}
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-4">Slot Configuration</h3>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Total Slots <span className="text-[#EF4444]">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.totalSlots}
                      onChange={(e) => setFormData({ ...formData, totalSlots: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Time Interval
                  </label>
                  <input
                    type="text"
                    value={formData.timeInterval}
                    onChange={(e) => setFormData({ ...formData, timeInterval: e.target.value })}
                    placeholder="e.g., 60 minutes"
                    className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Session Duration
                  </label>
                  <input
                    type="text"
                    value={formData.sessionDuration}
                    onChange={(e) => setFormData({ ...formData, sessionDuration: e.target.value })}
                    placeholder="e.g., 1 hour"
                    className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Max Bookings/Day
                  </label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="number"
                      value={formData.maxBookingsPerDay}
                      onChange={(e) => setFormData({ ...formData, maxBookingsPerDay: e.target.value })}
                      className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    />
                  </div>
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
