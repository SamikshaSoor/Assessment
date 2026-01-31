import { ArrowLeft, Plus, Crown, ChevronRight } from 'lucide-react';

interface AdminMembershipPlansScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminMembershipPlansScreen({ navigate }: AdminMembershipPlansScreenProps) {
  const plans = [
    { id: 'MP001', name: 'Basic', price: 999, duration: '1 Month', users: 45, status: 'active' },
    { id: 'MP002', name: 'Premium', price: 1999, duration: '3 Months', users: 78, status: 'active' },
    { id: 'MP003', name: 'Elite', price: 4999, duration: '1 Year', users: 32, status: 'active' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-profile')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Membership Plans</h2>
          </div>
          <button 
            onClick={() => navigate('admin-add-membership-plan')}
            className="flex items-center gap-2 px-4 py-2 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-4 h-4" />
            Add Plan
          </button>
        </div>
      </div>

      <div className="px-[18px] py-4">
        <div className="space-y-3">
          {plans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => navigate('admin-membership-plan-detail', { plan })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A8F58] transition-all text-left active:scale-[0.98]"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-[#E8F5F1] rounded-full flex items-center justify-center">
                    <Crown className="w-5 h-5 text-[#0A8F58]" />
                  </div>
                  <div>
                    <p className="text-[#39434F] font-semibold text-[14px]">{plan.name}</p>
                    <p className="text-[#718096] text-[12px]">{plan.duration}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-[#0A8F58] font-semibold text-[16px]">₹{plan.price.toLocaleString()}</p>
                    <p className="text-[#718096] text-[11px]">{plan.users} users</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#718096]" />
                </div>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2]">
                <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${
                  plan.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
                }`}>
                  {plan.status.toUpperCase()}
                </div>
                <p className="text-[#718096] text-[11px]">Plan ID: {plan.id}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
