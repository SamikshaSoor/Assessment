import { ArrowLeft, Search, Plus, Tag, Calendar } from 'lucide-react';
import { useState } from 'react';

interface AdminPromotionsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminPromotionsScreen({ navigate }: AdminPromotionsScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const promotions = [
    { id: 'P001', title: 'New Year Special', discount: '30% OFF', validUntil: 'Jan 31, 2025', status: 'active', type: 'percentage' },
    { id: 'P002', title: 'Premium Membership Deal', discount: '₹500 OFF', validUntil: 'Dec 31, 2024', status: 'active', type: 'flat' },
    { id: 'P003', title: 'Weekend Sports Offer', discount: '25% OFF', validUntil: 'Dec 30, 2024', status: 'active', type: 'percentage' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-profile')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Promotions & Offers</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-promotion')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Promotion
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
          <input
            type="text"
            placeholder="Search promotions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {promotions.map((promo) => (
            <button
              key={promo.id}
              onClick={() => navigate('admin-promotion-detail', { promotion: promo })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#FEF2F2] rounded-[8px] flex items-center justify-center">
                    <Tag className="w-5 h-5 text-[#EF4444]" />
                  </div>
                  <div>
                    <h3 className="text-[#39434F] font-semibold text-[14px] mb-0.5">{promo.title}</h3>
                    <p className="text-[#718096] text-[12px]">{promo.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[#EF4444] font-semibold text-[16px]">{promo.discount}</p>
                  <div className="px-2 py-0.5 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[10px] font-medium mt-1">
                    {promo.status}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 text-[#718096] text-[12px] pt-3 border-t border-[#ECEFF2]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Valid until {promo.validUntil}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
