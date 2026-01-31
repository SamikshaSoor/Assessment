import { ArrowLeft, Crown, Check, AlertCircle } from 'lucide-react';

interface EmployeeMembershipPlansScreenProps {
  navigate: (screen: string) => void;
}

export default function EmployeeMembershipPlansScreen({ navigate }: EmployeeMembershipPlansScreenProps) {
  const plans = [
    {
      id: 'premium-monthly',
      name: 'Premium Monthly',
      price: '₹999',
      duration: '/month',
      color: 'from-[#0A6659] to-[#1E90FF]',
      popular: false,
      features: [
        'Unlimited free bookings',
        'Priority slot booking',
        'All sports access',
        'Free event participation',
        'Cancel anytime',
        'Member-only perks'
      ]
    },
    {
      id: 'premium-quarterly',
      name: 'Premium Quarterly',
      price: '₹2,499',
      duration: '/3 months',
      color: 'from-[#FF8A00] to-[#FF6B00]',
      popular: true,
      savings: '15% OFF',
      features: [
        'Unlimited free bookings',
        'Priority slot booking',
        'All sports access',
        'Free event participation',
        'Save 15% vs monthly',
        'Extended benefits',
        'Member-only perks'
      ]
    },
    {
      id: 'premium-annual',
      name: 'Premium Annual',
      price: '₹8,999',
      duration: '/year',
      color: 'from-[#10B981] to-[#059669]',
      popular: false,
      savings: '25% OFF',
      features: [
        'Unlimited free bookings',
        'Priority slot booking',
        'All sports access',
        'Free event participation',
        'Save 25% vs monthly',
        'Best value for money',
        'Extended benefits',
        'Member-only perks'
      ]
    },
    {
      id: 'standard-monthly',
      name: 'Standard Monthly',
      price: '₹599',
      duration: '/month',
      color: 'from-[#718096] to-[#4B5563]',
      popular: false,
      features: [
        '10 bookings per month',
        'Standard slot booking',
        'All sports access',
        'Event participation (paid)',
        'Cancel anytime'
      ]
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={() => navigate('employee-dashboard')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Membership Plans</h2>
            <p className="text-[#718096] text-[12px]">View all available plans</p>
          </div>
        </div>

        {/* Read-Only Notice */}
        <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded-[10px] p-3">
          <div className="flex gap-2">
            <AlertCircle className="w-4 h-4 text-[#FF8A00] flex-shrink-0 mt-0.5" />
            <p className="text-[#1E40AF] text-[11px]">
              View only access. You cannot add, edit, or delete membership plans.
            </p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Plans Grid */}
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white rounded-[16px] overflow-hidden border-2 border-[#ECEFF2] relative"
            >
              {plan.popular && (
                <div className="absolute top-0 right-0 bg-[#FF8A00] text-white px-3 py-1 text-[10px] font-semibold rounded-bl-[8px]">
                  MOST POPULAR
                </div>
              )}
              
              {/* Header */}
              <div className={`bg-gradient-to-r ${plan.color} p-5 text-white`}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Crown className="w-5 h-5" />
                    <h3 className="font-semibold text-[16px]">{plan.name}</h3>
                  </div>
                  {plan.savings && (
                    <div className="bg-white/20 backdrop-blur px-2 py-1 rounded-[6px] text-[10px] font-semibold">
                      {plan.savings}
                    </div>
                  )}
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-[32px] font-bold">{plan.price}</span>
                  <span className="text-[14px] opacity-90">{plan.duration}</span>
                </div>
              </div>

              {/* Features */}
              <div className="p-5">
                <h4 className="text-[#39434F] font-semibold text-[13px] mb-3">Features Included:</h4>
                <div className="space-y-2.5">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-5 h-5 bg-[#ECFDF5] rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-[#10B981]" />
                      </div>
                      <span className="text-[#718096] text-[13px]">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* Stats */}
                <div className="mt-4 pt-4 border-t border-[#ECEFF2] grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[#718096] text-[10px] mb-1">Active Users</p>
                    <p className="text-[#39434F] font-semibold text-[14px]">
                      {plan.id === 'premium-monthly' ? '145' :
                       plan.id === 'premium-quarterly' ? '89' :
                       plan.id === 'premium-annual' ? '178' : '44'}
                    </p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-[10px] mb-1">Status</p>
                    <div className="inline-flex items-center px-2 py-1 bg-[#ECFDF5] text-[#10B981] rounded-[6px] text-[10px] font-medium border border-[#BBF7D0]">
                      Active
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Info Card */}
        <div className="mt-6 bg-[#EFF6FF] border border-[#BFDBFE] rounded-[12px] p-4">
          <h4 className="text-[#39434F] font-semibold text-[13px] mb-2">Plan Information</h4>
          <div className="space-y-2 text-[11px] text-[#718096]">
            <p>• Members can purchase plans through the member app or at the branch</p>
            <p>• Plans auto-renew unless cancelled by the member</p>
            <p>• Premium members get unlimited FREE bookings across all sports</p>
            <p>• Standard members get 10 bookings per month</p>
          </div>
        </div>
      </div>
    </div>
  );
}
