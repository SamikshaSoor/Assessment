import { ArrowLeft, Crown, Check, X } from 'lucide-react';

interface MembershipScreenProps {
  navigate: (screen: string) => void;
  setIsMember: (value: boolean) => void;
}

export default function MembershipScreen({ navigate, setIsMember }: MembershipScreenProps) {
  const plans = [
    {
      name: 'Monthly',
      price: 999,
      duration: '1 Month',
      popular: false,
      savings: null,
    },
    {
      name: 'Quarterly',
      price: 2499,
      duration: '3 Months',
      popular: true,
      savings: '₹500',
    },
    {
      name: 'Yearly',
      price: 7999,
      duration: '12 Months',
      popular: false,
      savings: '₹3989',
    },
  ];

  const memberBenefits = [
    'Unlimited free bookings',
    'Priority slot booking',
    'Cancel anytime for free',
    'Exclusive event access',
    'No hidden charges',
    '24/7 support',
  ];

  const nonMemberLimitations = [
    'Pay for each booking',
    'Limited slot availability',
    'Cancellation charges apply',
    'Standard event access',
    'Additional fees may apply',
    'Standard support',
  ];

  return (
    <div className="h-full flex flex-col bg-[#F5F6F8]">
      {/* Header */}
      <div className="flex-shrink-0 bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('profile')} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <h2 className="text-[#39434F]">Membership Plans</h2>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-[18px] pt-5 pb-[100px]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-6 mb-6 text-white text-center" style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.15)' }}>
          <Crown className="w-12 h-12 mx-auto mb-3" />
          <h2 className="font-semibold mb-2">Go Premium!</h2>
          <p className="text-white/90 text-[14px]">
            Play unlimited sports for FREE with our membership
          </p>
        </div>

        {/* Membership Plans */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Choose Your Plan</h3>
          <div className="space-y-3">
            {plans.map((plan, idx) => (
              <button
                key={idx}
                className={`w-full bg-white rounded-[16px] p-5 border-2 ${
                  plan.popular 
                    ? 'border-[#0A6659]' 
                    : 'border-[#ECEFF2]'
                } relative overflow-hidden transition-all hover:scale-[1.02]`}
                style={plan.popular ? { boxShadow: '0 6px 16px rgba(10, 102, 89, 0.12)' } : { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-[#FF8A00] text-white text-[11px] font-semibold px-3 py-1 rounded-bl-[10px]">
                    POPULAR
                  </div>
                )}

                <div className="flex items-center justify-between mb-3">
                  <div className="text-left">
                    <h4 className="text-[#39434F] font-semibold mb-1">{plan.name}</h4>
                    <p className="text-[#718096] text-[13px]">{plan.duration}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-[#0A6659] font-semibold">₹{plan.price}</div>
                    <div className="text-[#718096] text-[12px]">
                      ₹{Math.round(plan.price / (plan.name === 'Yearly' ? 12 : plan.name === 'Quarterly' ? 3 : 1))}/month
                    </div>
                  </div>
                </div>

                {plan.savings && (
                  <div className="bg-[#E8F5F1] text-[#0A6659] text-[12px] font-medium px-3 py-1 rounded-full inline-block">
                    Save {plan.savings}
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Benefits Comparison */}
        <div className="mb-6">
          <h3 className="text-[#39434F] mb-4">Member vs Non-Member</h3>
          
          <div className="bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2]" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}>
            {/* Header */}
            <div className="grid grid-cols-2 border-b border-[#ECEFF2]">
              <div className="p-4 bg-[#E8F5F1]">
                <div className="flex items-center gap-2 text-[#0A6659] font-semibold">
                  <Crown className="w-4 h-4" />
                  <span>Member</span>
                </div>
              </div>
              <div className="p-4 bg-[#F5F6F8]">
                <div className="text-[#718096] font-semibold">Non-Member</div>
              </div>
            </div>

            {/* Rows */}
            {memberBenefits.map((benefit, idx) => (
              <div key={idx} className="grid grid-cols-2 border-b border-[#ECEFF2] last:border-0">
                <div className="p-4 flex items-center gap-2">
                  <Check className="w-4 h-4 text-[#0A6659] flex-shrink-0" />
                  <span className="text-[#39434F] text-[13px]">{benefit}</span>
                </div>
                <div className="p-4 flex items-center gap-2 bg-[#F5F6F8]">
                  <X className="w-4 h-4 text-[#FF4444] flex-shrink-0" />
                  <span className="text-[#718096] text-[13px]">{nonMemberLimitations[idx]}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Benefits List */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]" style={{ boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }}>
          <h3 className="text-[#39434F] mb-4">What You Get</h3>
          <div className="space-y-3">
            {[
              { icon: '🎯', text: 'Book any sport, any time', bg: 'bg-gradient-to-br from-[#E8F5F1] to-[#D4ECE5]' },
              { icon: '💰', text: 'Save thousands every month', bg: 'bg-gradient-to-br from-[#FFF4E6] to-[#FFE8CC]' },
              { icon: '⚡', text: 'Instant booking confirmation', bg: 'bg-gradient-to-br from-[#FFF9E6] to-[#FFF3CC]' },
              { icon: '🏆', text: 'Priority access to tournaments', bg: 'bg-gradient-to-br from-[#E6F3FF] to-[#CCE7FF]' },
              { icon: '🎁', text: 'Exclusive member rewards', bg: 'bg-gradient-to-br from-[#F3E8FF] to-[#E6CCFF]' },
              { icon: '📱', text: 'Easy app management', bg: 'bg-gradient-to-br from-[#F5F6F8] to-[#E5E7EB]' },
            ].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3">
                <div className={`w-10 h-10 flex items-center justify-center ${item.bg} rounded-[10px] text-[20px] shadow-sm`}>
                  {item.icon}
                </div>
                <span className="text-[#39434F] text-[14px]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="flex-shrink-0 w-full bg-white border-t border-[#ECEFF2] px-[18px] py-4" style={{ boxShadow: '0 -2px 10px rgba(0, 0, 0, 0.04)' }}>
        <button
          onClick={() => {
            setIsMember(true);
            alert('Membership Activated! 🎉');
            navigate('profile');
          }}
          className="w-full h-[52px] bg-[#0A6659] text-white rounded-[12px] font-medium transition-all hover:bg-[#0A7850] active:scale-[0.98]"
          style={{ boxShadow: '0 4px 12px rgba(10, 102, 89, 0.25)' }}
        >
          Buy Membership
        </button>
        <p className="text-center text-[#718096] text-[12px] mt-3">
          Cancel anytime. No questions asked.
        </p>
      </div>
    </div>
  );
}
