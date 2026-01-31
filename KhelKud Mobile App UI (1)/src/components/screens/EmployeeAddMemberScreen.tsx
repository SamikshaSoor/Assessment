import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, Crown } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface EmployeeAddMemberScreenProps {
  navigate: (screen: string) => void;
}

export default function EmployeeAddMemberScreen({ navigate }: EmployeeAddMemberScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    membershipPlan: 'premium-monthly',
    branch: 'Dharampeth', // Auto-assigned to employee's facility
    dateOfBirth: '',
  });

  const membershipPlans = [
    { id: 'premium-monthly', name: 'Premium Monthly', price: '₹999/month', features: ['Unlimited bookings', 'Priority slots', 'All sports access'] },
    { id: 'premium-quarterly', name: 'Premium Quarterly', price: '₹2,499/3 months', features: ['Unlimited bookings', 'Priority slots', 'All sports access', '15% savings'] },
    { id: 'premium-annual', name: 'Premium Annual', price: '₹8,999/year', features: ['Unlimited bookings', 'Priority slots', 'All sports access', '25% savings'] },
    { id: 'standard-monthly', name: 'Standard Monthly', price: '₹599/month', features: ['10 bookings/month', 'Standard slots', 'All sports access'] },
  ];

  const branches = ['Dharampeth', 'Manish Nagar', 'Mankapur', 'Ayodhya Nagar'];

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.phone || !formData.membershipPlan) {
      toast.error('Please fill all required fields');
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    // Phone validation
    if (formData.phone.length < 10) {
      toast.error('Please enter a valid phone number');
      return;
    }

    toast.success('Member added successfully!');
    navigate('employee-members');
  };

  const selectedPlan = membershipPlans.find(plan => plan.id === formData.membershipPlan);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('employee-members')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Add New Member</h2>
            <p className="text-[#718096] text-[12px]">Register a new member with membership plan</p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Personal Information */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Personal Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Enter full name"
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Email Address *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="email@example.com"
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Phone Number *
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Date of Birth
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="date"
                  value={formData.dateOfBirth}
                  onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Address Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Address
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-3 w-4 h-4 text-[#718096]" />
                <textarea
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  placeholder="Enter full address"
                  rows={3}
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659] resize-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  City
                </label>
                <input
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  placeholder="City"
                  className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  State
                </label>
                <input
                  type="text"
                  value={formData.state}
                  onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                  placeholder="State"
                  className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                PIN Code
              </label>
              <input
                type="text"
                value={formData.pincode}
                onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                placeholder="Enter PIN code"
                maxLength={6}
                className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
              />
            </div>
          </div>
        </div>

        {/* Membership Plan */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Membership Plan *</h3>
          
          <div className="space-y-3">
            {membershipPlans.map((plan) => (
              <button
                key={plan.id}
                onClick={() => setFormData({ ...formData, membershipPlan: plan.id })}
                className={`w-full rounded-[10px] p-4 border transition-all text-left ${
                  formData.membershipPlan === plan.id
                    ? 'border-[#0A6659] bg-[#E8F5F1]'
                    : 'border-[#ECEFF2] bg-white'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {plan.id.includes('premium') && <Crown className="w-4 h-4 text-[#0A6659]" />}
                      <p className="text-[#39434F] font-semibold text-[14px]">{plan.name}</p>
                    </div>
                    <p className="text-[#0A6659] font-semibold text-[13px]">{plan.price}</p>
                  </div>
                </div>
                <div className="space-y-1">
                  {plan.features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-1 h-1 bg-[#718096] rounded-full" />
                      <span className="text-[#718096] text-[11px]">{feature}</span>
                    </div>
                  ))}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Branch Selection */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Preferred Branch *</h3>
          
          <div className="grid grid-cols-2 gap-3">
            {branches.map((branch) => (
              <button
                key={branch}
                onClick={() => setFormData({ ...formData, branch })}
                className={`py-3 px-4 rounded-[8px] border transition-all text-[13px] font-medium ${
                  formData.branch === branch
                    ? 'border-[#0A6659] bg-[#E8F5F1] text-[#0A6659]'
                    : 'border-[#ECEFF2] bg-white text-[#718096]'
                }`}
              >
                {branch}
              </button>
            ))}
          </div>
        </div>

        {/* Summary */}
        {selectedPlan && (
          <div className="bg-[#E8F5F1] rounded-[12px] p-4 mb-4">
            <h4 className="text-[#39434F] font-semibold text-[13px] mb-3">Registration Summary</h4>
            <div className="space-y-2 text-[12px]">
              <div className="flex justify-between">
                <span className="text-[#718096]">Membership Plan:</span>
                <span className="text-[#39434F] font-medium">{selectedPlan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Price:</span>
                <span className="text-[#39434F] font-medium">{selectedPlan.price}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#718096]">Branch:</span>
                <span className="text-[#39434F] font-medium">{formData.branch}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#0A6659]/20">
                <span className="text-[#39434F] font-semibold">Today's Payment:</span>
                <span className="text-[#0A6659] font-semibold">{selectedPlan.price.split('/')[0]}</span>
              </div>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          className="w-full py-3 bg-[#0A6659] text-white rounded-[10px] font-semibold hover:bg-[#086650] transition-colors"
        >
          Add Member
        </button>
      </div>
    </div>
  );
}