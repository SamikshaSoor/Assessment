import { ArrowLeft, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddMembershipPlanScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddMembershipPlanScreen({ navigate }: AdminAddMembershipPlanScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    duration: '',
    price: '',
    refundPolicy: '',
    status: 'active',
  });

  const [benefits, setBenefits] = useState<string[]>(['']);
  const [limitations, setLimitations] = useState<string[]>(['']);

  const durations = ['1 Month', '3 Months', '6 Months', '12 Months'];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const addBenefit = () => {
    setBenefits([...benefits, '']);
  };

  const updateBenefit = (index: number, value: string) => {
    const updated = [...benefits];
    updated[index] = value;
    setBenefits(updated);
  };

  const removeBenefit = (index: number) => {
    if (benefits.length > 1) {
      setBenefits(benefits.filter((_, i) => i !== index));
    }
  };

  const addLimitation = () => {
    setLimitations([...limitations, '']);
  };

  const updateLimitation = (index: number, value: string) => {
    const updated = [...limitations];
    updated[index] = value;
    setLimitations(updated);
  };

  const removeLimitation = (index: number) => {
    if (limitations.length > 1) {
      setLimitations(limitations.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.duration || !formData.price) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Membership plan added successfully!');
    navigate('admin-membership-plans');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-membership-plans')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add Membership Plan</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Plan Name */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Plan Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Premium Gold Membership"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Duration */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Duration <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.duration}
              onChange={(e) => handleInputChange('duration', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select duration</option>
              {durations.map((duration) => (
                <option key={duration} value={duration}>{duration}</option>
              ))}
            </select>
          </div>

          {/* Price */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Price <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#718096]">₹</span>
              <input
                type="number"
                placeholder="0.00"
                value={formData.price}
                onChange={(e) => handleInputChange('price', e.target.value)}
                className="w-full pl-8 pr-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
          </div>

          {/* Benefits */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Benefits
            </label>
            <div className="space-y-2">
              {benefits.map((benefit, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter benefit"
                    value={benefit}
                    onChange={(e) => updateBenefit(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                  />
                  {benefits.length > 1 && (
                    <button
                      onClick={() => removeBenefit(index)}
                      className="w-10 h-10 flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] rounded-[8px] hover:bg-[#FEE2E2] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addBenefit}
                className="w-full px-4 py-2.5 bg-white border border-dashed border-[#0A8F58] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#E8F5F1] transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Benefit
              </button>
            </div>
          </div>

          {/* Limitations */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Limitations
            </label>
            <div className="space-y-2">
              {limitations.map((limitation, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter limitation"
                    value={limitation}
                    onChange={(e) => updateLimitation(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                  />
                  {limitations.length > 1 && (
                    <button
                      onClick={() => removeLimitation(index)}
                      className="w-10 h-10 flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] rounded-[8px] hover:bg-[#FEE2E2] transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={addLimitation}
                className="w-full px-4 py-2.5 bg-white border border-dashed border-[#0A8F58] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#E8F5F1] transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Limitation
              </button>
            </div>
          </div>

          {/* Refund Policy */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Refund Policy
            </label>
            <textarea
              placeholder="Enter refund policy details"
              value={formData.refundPolicy}
              onChange={(e) => handleInputChange('refundPolicy', e.target.value)}
              rows={4}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58] resize-none"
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
            onClick={() => navigate('admin-membership-plans')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Plan
          </button>
        </div>
      </div>
    </div>
  );
}
