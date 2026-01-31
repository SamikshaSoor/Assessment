import { ArrowLeft, Edit, Trash2, Crown, Clock, DollarSign, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminMembershipPlanDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  plan?: any;
}

export default function AdminMembershipPlanDetailScreen({ navigate, plan }: AdminMembershipPlanDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const planData = plan || {
    id: 'MP001',
    name: 'Premium Gold Membership',
    duration: '12 Months',
    price: 9999,
    benefits: [
      'Unlimited bookings',
      'Priority access to facilities',
      'Free equipment rental',
      'Access to all sports',
      'Personal trainer sessions',
    ],
    limitations: [
      'Valid at single facility only',
      'No guest passes',
    ],
    refundPolicy: '30-day money-back guarantee. Full refund if canceled within 30 days of purchase.',
    status: 'active',
    activeUsers: 45,
  };

  // Ensure arrays and values exist
  if (!planData.benefits) planData.benefits = [];
  if (!planData.limitations) planData.limitations = [];
  if (!planData.duration) planData.duration = 'N/A';
  if (!planData.price) planData.price = 0;
  if (!planData.refundPolicy) planData.refundPolicy = 'No refund policy specified';
  if (!planData.activeUsers) planData.activeUsers = 0;

  const handleEdit = () => {
    navigate('admin-edit-membership-plan', { plan: planData });
  };

  const handleDelete = () => {
    toast.success('Membership plan deleted successfully!');
    navigate('admin-membership-plans');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-membership-plans')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Plan Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            planData.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {planData.status}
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
        <div className="bg-gradient-to-br from-[#9333EA] to-[#C084FC] rounded-[16px] p-5 mb-4 text-white">
          <div className="flex items-center gap-3 mb-3">
            <Crown className="w-8 h-8" />
            <div>
              <h3 className="font-semibold text-[18px]">{planData.name}</h3>
              <p className="text-white/80 text-[12px]">{planData.id}</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[32px] font-bold">₹{planData.price.toLocaleString()}</span>
            <span className="text-white/80 text-[14px]">/ {planData.duration}</span>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-3 flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-[#0A8F58]" />
            Benefits
          </h3>
          <div className="space-y-2">
            {planData.benefits.map((benefit: string, index: number) => (
              <div key={index} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0A8F58] mt-1.5 flex-shrink-0" />
                <span className="text-[#39434F] text-[13px]">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {planData.limitations && planData.limitations.length > 0 && (
          <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-3">Limitations</h3>
            <div className="space-y-2">
              {planData.limitations.map((limitation: string, index: number) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#EF4444] mt-1.5 flex-shrink-0" />
                  <span className="text-[#718096] text-[13px]">{limitation}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-3">Refund Policy</h3>
          <p className="text-[#718096] text-[13px] leading-relaxed">{planData.refundPolicy}</p>
        </div>

        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#F3E8FF] rounded-[12px] p-4 text-center">
              <p className="text-[#9333EA] font-semibold text-[24px] mb-1">{planData.activeUsers}</p>
              <p className="text-[#718096] text-[11px]">Active Users</p>
            </div>
            <div className="bg-[#E8F5F1] rounded-[12px] p-4 text-center">
              <p className="text-[#0A8F58] font-semibold text-[24px] mb-1">₹{(planData.price * planData.activeUsers).toLocaleString()}</p>
              <p className="text-[#718096] text-[11px]">Total Revenue</p>
            </div>
          </div>
        </div>
      </div>

      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Plan?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this membership plan? This action cannot be undone.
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