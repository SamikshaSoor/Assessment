import { ArrowLeft, Upload } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddSportScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddSportScreen({ navigate }: AdminAddSportScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    status: 'active',
  });

  const categories = ['Indoor', 'Outdoor', 'Water Sports', 'Racquet Sports', 'Team Sports'];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.category) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Sport added successfully!');
    navigate('admin-sports');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-sports')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add New Sport</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Sport Name */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Sport Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter sport name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Category / Type <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.category}
              onChange={(e) => handleInputChange('category', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select category</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Icon Upload */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Sport Icon
            </label>
            <div className="border-2 border-dashed border-[#ECEFF2] rounded-[8px] p-6 text-center hover:border-[#0A8F58] transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-[#718096] mx-auto mb-2" />
              <p className="text-[#718096] text-[13px]">Click to upload icon</p>
              <p className="text-[#CBD5E0] text-[11px] mt-1">PNG, JPG or SVG (max. 2MB)</p>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Description
            </label>
            <textarea
              placeholder="Enter sport description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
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
            onClick={() => navigate('admin-sports')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Sport
          </button>
        </div>
      </div>
    </div>
  );
}
