import { ArrowLeft, User, Mail, Phone, MapPin, Calendar, Crown, Save } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddUserScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddUserScreen({ navigate }: AdminAddUserScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
    membershipPlan: 'premium-monthly',
    branch: 'Dharampeth',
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

    toast.success('User added successfully!');
    navigate('admin-users');
  };

  const selectedPlan = membershipPlans.find(plan => plan.id === formData.membershipPlan);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-users')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Add New User</h2>
            <p className="text-[#718096] text-[12px]">Register a new user with membership plan</p>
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
                  placeholder="+91 98765 43210"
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
                Street Address
              </label>
              <input
                type="text"
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="Enter street address"
                className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
              />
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
                  Pincode
                </label>
                <input
                  type="text"
                  value={formData.pincode}
                  onChange={(e) => setFormData({ ...formData, pincode: e.target.value })}
                  placeholder="440001"
                  className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Membership Information */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Membership Information</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Select Branch *
              </label>
              <select
                value={formData.branch}
                onChange={(e) => setFormData({ ...formData, branch: e.target.value })}
                className="w-full px-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
              >
                {branches.map((branch) => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-3">
                Membership Plan *
              </label>
              <div className="space-y-3">
                {membershipPlans.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setFormData({ ...formData, membershipPlan: plan.id })}
                    className={`w-full text-left p-4 rounded-[10px] border-2 transition-all ${
                      formData.membershipPlan === plan.id
                        ? 'border-[#0A6659] bg-[#E8F5F1]'
                        : 'border-[#ECEFF2] hover:border-[#CBD5E0]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        {plan.id.includes('premium') && (
                          <Crown className="w-4 h-4 text-[#FF8A00]" />
                        )}
                        <span className="text-[#39434F] font-medium text-[13px]">{plan.name}</span>
                      </div>
                      <span className="text-[#0A6659] font-semibold text-[14px]">{plan.price}</span>
                    </div>
                    <div className="text-[#718096] text-[11px] space-y-1">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center gap-2">
                          <div className="w-1 h-1 rounded-full bg-[#0A6659]" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex gap-3">
          <button
            onClick={() => navigate('admin-users')}
            className="flex-1 py-3 bg-[#F5F6F8] text-[#718096] rounded-[10px] font-medium hover:bg-[#E5E7EB] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-[#0A6659] text-white rounded-[10px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Save className="w-4 h-4" />
            Save User
          </button>
        </div>

        {/* Admin Note */}
        <div className="mt-4 p-4 bg-[#EFF6FF] border border-[#BFDBFE] rounded-[10px]">
          <p className="text-[#1E40AF] text-[11px] text-center">
            ✓ Admin Access - You have full permissions to create and manage users
          </p>
        </div>
      </div>
    </div>
  );
}
