import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddPromotionScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddPromotionScreen({ navigate }: AdminAddPromotionScreenProps) {
  const [formData, setFormData] = useState({
    title: '',
    code: '',
    discountType: '',
    discountValue: '',
    validFrom: '',
    validUntil: '',
    usageLimit: '',
    status: 'active',
  });

  const [selectedSports, setSelectedSports] = useState<string[]>([]);

  const sports = ['Badminton', 'Cricket', 'Football', 'Tennis', 'Swimming', 'Basketball'];
  const discountTypes = ['Percentage', 'Flat Amount'];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleSport = (sport: string) => {
    if (selectedSports.includes(sport)) {
      setSelectedSports(selectedSports.filter(s => s !== sport));
    } else {
      setSelectedSports([...selectedSports, sport]);
    }
  };

  const handleSubmit = () => {
    if (!formData.title || !formData.code || !formData.discountType || !formData.discountValue) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Promotion added successfully!');
    navigate('admin-promotions');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-promotions')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add Offer</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Offer Title */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Offer Title <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., New Year Special"
              value={formData.title}
              onChange={(e) => handleInputChange('title', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Offer Code */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Offer Code <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., NEWYEAR2025"
              value={formData.code}
              onChange={(e) => handleInputChange('code', e.target.value.toUpperCase())}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] uppercase focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Discount Type */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Discount Type <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.discountType}
              onChange={(e) => handleInputChange('discountType', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select discount type</option>
              {discountTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Discount Value */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Discount Value <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718096]">
                {formData.discountType === 'Percentage' ? '%' : '₹'}
              </span>
              <input
                type="number"
                placeholder="0"
                value={formData.discountValue}
                onChange={(e) => handleInputChange('discountValue', e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
          </div>

          {/* Validity Dates */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Valid From
              </label>
              <input
                type="date"
                value={formData.validFrom}
                onChange={(e) => handleInputChange('validFrom', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Valid Until
              </label>
              <input
                type="date"
                value={formData.validUntil}
                onChange={(e) => handleInputChange('validUntil', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
          </div>

          {/* Applicable Sports */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Applicable Sports
            </label>
            <div className="grid grid-cols-2 gap-2">
              {sports.map((sport) => (
                <button
                  key={sport}
                  onClick={() => toggleSport(sport)}
                  className={`px-3 py-2 rounded-[8px] text-[13px] font-medium transition-all ${
                    selectedSports.includes(sport)
                      ? 'bg-[#0A8F58] text-white'
                      : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          {/* Usage Limit */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Usage Limit
            </label>
            <input
              type="number"
              placeholder="Leave empty for unlimited"
              value={formData.usageLimit}
              onChange={(e) => handleInputChange('usageLimit', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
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
            onClick={() => navigate('admin-promotions')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Offer
          </button>
        </div>
      </div>
    </div>
  );
}
