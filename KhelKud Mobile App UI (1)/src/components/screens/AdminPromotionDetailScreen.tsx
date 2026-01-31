import { ArrowLeft, Edit, Trash2, Tag, Calendar, TrendingUp, Users } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminPromotionDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  promotion?: any;
}

export default function AdminPromotionDetailScreen({ navigate, promotion }: AdminPromotionDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const promoData = promotion || {
    id: 'P001',
    title: 'New Year Special',
    code: 'NEWYEAR2025',
    discountType: 'Percentage',
    discountValue: 30,
    validFrom: '2025-01-01',
    validUntil: '2025-01-31',
    applicableSports: ['Badminton', 'Cricket', 'Football'],
    usageLimit: 100,
    usedCount: 42,
    status: 'active',
  };

  // Ensure values exist
  if (!promoData.applicableSports) promoData.applicableSports = [];
  if (!promoData.discountType) promoData.discountType = 'Percentage';
  if (!promoData.discountValue) promoData.discountValue = 0;
  if (!promoData.usageLimit) promoData.usageLimit = 0;
  if (!promoData.usedCount) promoData.usedCount = 0;
  if (!promoData.validFrom) promoData.validFrom = new Date().toISOString();
  if (!promoData.validUntil) promoData.validUntil = new Date().toISOString();

  const handleEdit = () => {
    navigate('admin-edit-promotion', { promotion: promoData });
  };

  const handleDelete = () => {
    toast.success('Promotion deleted successfully!');
    navigate('admin-promotions');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-promotions')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Offer Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            promoData.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {promoData.status}
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
          </button>
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#DC2626] transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <div className="bg-gradient-to-br from-[#EF4444] to-[#F97316] rounded-[16px] p-5 mb-4 text-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-white/20 rounded-[10px] flex items-center justify-center">
              <Tag className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-[18px]">{promoData.title}</h3>
              <p className="text-white/80 text-[12px]">{promoData.code}</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-bold">
              {promoData.discountType === 'Percentage' ? `${promoData.discountValue}%` : `₹${promoData.discountValue}`}
            </span>
            <span className="text-white/80 text-[14px]">OFF</span>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Offer Information</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <span className="text-[#718096] text-[13px]">Discount Type</span>
              <span className="text-[#39434F] text-[14px] font-medium">{promoData.discountType}</span>
            </div>
            <div className="flex items-center justify-between py-2 border-t border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Offer Code</span>
              <span className="text-[#39434F] text-[14px] font-mono font-semibold">{promoData.code}</span>
            </div>
            <div className="flex items-start justify-between py-2 border-t border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Valid Period</span>
              <div className="text-right">
                <p className="text-[#39434F] text-[13px]">{new Date(promoData.validFrom).toLocaleDateString()}</p>
                <p className="text-[#718096] text-[11px]">to {new Date(promoData.validUntil).toLocaleDateString()}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-3">Applicable Sports</h3>
          <div className="grid grid-cols-2 gap-2">
            {promoData.applicableSports.map((sport: string, index: number) => (
              <div key={index} className="px-3 py-2 bg-[#FFF7ED] text-[#FF8A00] rounded-[8px] text-[13px] font-medium text-center">
                {sport}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Usage Statistics</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="bg-[#E8F5F1] rounded-[12px] p-4 text-center">
              <p className="text-[#0A8F58] font-semibold text-[24px] mb-1">{promoData.usedCount}</p>
              <p className="text-[#718096] text-[11px]">Times Used</p>
            </div>
            <div className="bg-[#FFF7ED] rounded-[12px] p-4 text-center">
              <p className="text-[#FF8A00] font-semibold text-[24px] mb-1">{promoData.usageLimit - promoData.usedCount}</p>
              <p className="text-[#718096] text-[11px]">Remaining</p>
            </div>
          </div>
          <div className="bg-[#F5F6F8] rounded-[8px] p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-[#718096] text-[12px]">Usage Progress</span>
              <span className="text-[#39434F] text-[12px] font-medium">{Math.round((promoData.usedCount / promoData.usageLimit) * 100)}%</span>
            </div>
            <div className="w-full bg-white rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-[#0A8F58] to-[#FF8A00] h-2 rounded-full transition-all"
                style={{ width: `${(promoData.usedCount / promoData.usageLimit) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Promotion?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this promotion? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}