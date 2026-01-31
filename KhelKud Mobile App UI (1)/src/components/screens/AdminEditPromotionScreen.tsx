import { ArrowLeft, Tag, Percent, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEditPromotionScreenProps {
  navigate: (screen: string, data?: any) => void;
  promotion?: any;
}

export default function AdminEditPromotionScreen({ navigate, promotion }: AdminEditPromotionScreenProps) {
  const [formData, setFormData] = useState({
    code: promotion?.code || '',
    discount: promotion?.discount || '',
    description: promotion?.description || '',
    validFrom: promotion?.validFrom || '',
    validUntil: promotion?.validUntil || '',
    maxUses: promotion?.maxUses || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Promotion updated successfully!');
    navigate('admin-promotion-detail', { promotionId: promotion?.id });
  };

  const handleCancel = () => {
    navigate('admin-promotion-detail', { promotionId: promotion?.id });
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={handleCancel} className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Edit Promotion</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Promo Code <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="text"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] uppercase focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Discount (%) <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <Percent className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="number"
                value={formData.discount}
                onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Valid From <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="date"
                    value={formData.validFrom}
                    onChange={(e) => setFormData({ ...formData, validFrom: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Valid Until <span className="text-[#EF4444]">*</span>
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>
          </div>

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
