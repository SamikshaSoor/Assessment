import { ArrowLeft, User, Trophy, Calendar, DollarSign, Check, Users, UserPlus, Search } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminCreateBookingScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function AdminCreateBookingScreen({ navigate }: AdminCreateBookingScreenProps) {
  const [bookingType, setBookingType] = useState<'existing' | 'guest' | null>(null);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // User Information
    userId: '',
    mobile: '',
    firstName: '',
    lastName: '',
    email: '',
    // Sport & Facility
    sport: '',
    facility: '',
    // Date & Time
    date: '',
    timeSlot: '',
    // Pricing
    basePrice: 500,
    tax: 0,
    discount: 0,
    offerId: '',
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [showUserSearch, setShowUserSearch] = useState(false);

  const existingUsers = [
    { id: 'U001', name: 'Gaurav Kumar', mobile: '+91 98765 43210', memberType: 'Premium' },
    { id: 'U002', name: 'Priya Singh', mobile: '+91 98765 43211', memberType: 'Premium' },
    { id: 'U003', name: 'Rahul Verma', mobile: '+91 98765 43212', memberType: 'Basic' },
    { id: 'U004', name: 'Sneha Sharma', mobile: '+91 98765 43213', memberType: 'Basic' },
    { id: 'U005', name: 'Amit Patel', mobile: '+91 98765 43214', memberType: 'Premium' },
  ];

  const sports = [
    { id: 'S001', name: 'Badminton', facilities: ['F001', 'F002'] },
    { id: 'S002', name: 'Cricket', facilities: ['F001', 'F003'] },
    { id: 'S003', name: 'Football', facilities: ['F002', 'F003'] },
    { id: 'S004', name: 'Tennis', facilities: ['F001', 'F002'] },
  ];

  const facilities = [
    { id: 'F001', name: 'Dharampeth Sports Complex' },
    { id: 'F002', name: 'Manish Nagar Stadium' },
    { id: 'F003', name: 'Ayodhya Nagar Arena' },
  ];

  const timeSlots = [
    '06:00 AM - 07:00 AM',
    '07:00 AM - 08:00 AM',
    '08:00 AM - 09:00 AM',
    '09:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '05:00 PM - 06:00 PM',
    '06:00 PM - 07:00 PM',
    '07:00 PM - 08:00 PM',
  ];

  const offers = [
    { id: 'OFF001', name: 'New User Discount - 10% Off', discount: 10 },
    { id: 'OFF002', name: 'Weekend Special - 15% Off', discount: 15 },
    { id: 'OFF003', name: 'Premium Member - 20% Off', discount: 20 },
  ];

  const filteredUsers = existingUsers.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.mobile.includes(searchQuery)
  );

  const handleInputChange = (field: string, value: string | number) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleUserSelect = (user: any) => {
    setFormData({
      ...formData,
      userId: user.id,
      firstName: user.name.split(' ')[0],
      lastName: user.name.split(' ').slice(1).join(' '),
      mobile: user.mobile,
    });
    setShowUserSearch(false);
    setCurrentStep(2);
  };

  const handleNext = () => {
    if (currentStep === 1 && bookingType === 'guest') {
      if (!formData.mobile || !formData.firstName || !formData.lastName) {
        toast.error('Please fill all required fields');
        return;
      }
    }
    if (currentStep === 2 && (!formData.sport || !formData.facility)) {
      toast.error('Please select sport and facility');
      return;
    }
    if (currentStep === 3 && (!formData.date || !formData.timeSlot)) {
      toast.error('Please select date and time slot');
      return;
    }
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    } else if (bookingType && currentStep === 1) {
      setBookingType(null);
    }
  };

  const handleSubmit = () => {
    const total = calculateTotal().total;
    toast.success(`Booking created successfully! Total: ₹${total.toFixed(2)}`);
    navigate('admin-bookings');
  };

  const calculateTotal = () => {
    const basePrice = formData.basePrice || 500;
    const tax = basePrice * 0.18;
    const discountAmount = formData.offerId 
      ? (basePrice * (offers.find(o => o.id === formData.offerId)?.discount || 0) / 100)
      : formData.discount;
    const total = basePrice + tax - discountAmount;
    return { basePrice, tax, discountAmount, total };
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-6">
      {[1, 2, 3, 4].map((step) => (
        <div key={step} className="flex items-center flex-1">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-semibold text-[12px] ${
            currentStep >= step ? 'bg-[#0A8F58] text-white' : 'bg-[#ECEFF2] text-[#718096]'
          }`}>
            {currentStep > step ? <Check className="w-4 h-4" /> : step}
          </div>
          {step < 4 && (
            <div className={`flex-1 h-[2px] mx-2 ${
              currentStep > step ? 'bg-[#0A8F58]' : 'bg-[#ECEFF2]'
            }`} />
          )}
        </div>
      ))}
    </div>
  );

  // Booking Type Selection (Initial Screen)
  const renderBookingTypeSelection = () => (
    <div className="space-y-4">
      <h3 className="text-[#39434F] font-semibold mb-4">Select Booking Type</h3>
      
      <button
        onClick={() => {
          setBookingType('existing');
          setShowUserSearch(true);
        }}
        className="w-full bg-white border-2 border-[#ECEFF2] rounded-[12px] p-5 hover:border-[#0A8F58] transition-all active:scale-[0.98] text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#E8F5F1] rounded-[12px] flex items-center justify-center">
            <Users className="w-7 h-7 text-[#0A8F58]" />
          </div>
          <div className="flex-1">
            <h4 className="text-[#39434F] font-semibold text-[16px] mb-1">Existing User Booking</h4>
            <p className="text-[#718096] text-[13px]">Book for registered users with membership benefits</p>
          </div>
        </div>
      </button>

      <button
        onClick={() => {
          setBookingType('guest');
          setCurrentStep(1);
        }}
        className="w-full bg-white border-2 border-[#ECEFF2] rounded-[12px] p-5 hover:border-[#1E90FF] transition-all active:scale-[0.98] text-left"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-[#EFF6FF] rounded-[12px] flex items-center justify-center">
            <UserPlus className="w-7 h-7 text-[#1E90FF]" />
          </div>
          <div className="flex-1">
            <h4 className="text-[#39434F] font-semibold text-[16px] mb-1">Guest / Non-Member Booking</h4>
            <p className="text-[#718096] text-[13px]">Book for walk-in guests without membership</p>
          </div>
        </div>
      </button>
    </div>
  );

  // User Search for Existing Users
  const renderUserSearch = () => (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[#39434F] font-semibold">Select Existing User</h3>
        <div className="px-3 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
          {existingUsers.length} Users
        </div>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
        <input
          type="text"
          placeholder="Search by name or mobile number"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
        />
      </div>

      <div className="space-y-2 max-h-[400px] overflow-y-auto">
        {filteredUsers.map((user) => (
          <button
            key={user.id}
            onClick={() => handleUserSelect(user)}
            className="w-full bg-white border border-[#ECEFF2] rounded-[10px] p-4 hover:border-[#0A8F58] hover:bg-[#F5FFF9] transition-all active:scale-[0.98] text-left"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[#39434F] font-semibold text-[14px]">{user.name}</p>
                  <p className="text-[#718096] text-[12px]">{user.mobile}</p>
                </div>
              </div>
              <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${
                user.memberType === 'Premium'
                  ? 'bg-[#E8F5F1] text-[#0A8F58]'
                  : 'bg-[#F5F6F8] text-[#718096]'
              }`}>
                {user.memberType}
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  // Step 1: Guest User Information
  const renderStep1 = () => (
    <div className="space-y-4">
      <h3 className="text-[#39434F] font-semibold mb-4">Guest Information</h3>
      
      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">
          Mobile Number <span className="text-[#EF4444]">*</span>
        </label>
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={formData.mobile}
          onChange={(e) => handleInputChange('mobile', e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[#39434F] text-[13px] font-medium mb-2">
            First Name <span className="text-[#EF4444]">*</span>
          </label>
          <input
            type="text"
            placeholder="First name"
            value={formData.firstName}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
        <div>
          <label className="block text-[#39434F] text-[13px] font-medium mb-2">
            Last Name <span className="text-[#EF4444]">*</span>
          </label>
          <input
            type="text"
            placeholder="Last name"
            value={formData.lastName}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          />
        </div>
      </div>

      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">Email (Optional)</label>
        <input
          type="email"
          placeholder="Enter email address"
          value={formData.email}
          onChange={(e) => handleInputChange('email', e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
        />
      </div>
    </div>
  );

  // Step 2: Sport & Facility Selection
  const renderStep2 = () => (
    <div className="space-y-4">
      <h3 className="text-[#39434F] font-semibold mb-4">Sport & Facility Selection</h3>
      
      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">
          Select Sport <span className="text-[#EF4444]">*</span>
        </label>
        <select
          value={formData.sport}
          onChange={(e) => {
            handleInputChange('sport', e.target.value);
            handleInputChange('facility', '');
          }}
          className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
        >
          <option value="">Choose a sport</option>
          {sports.map((sport) => (
            <option key={sport.id} value={sport.id}>{sport.name}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">
          Select Facility <span className="text-[#EF4444]">*</span>
        </label>
        <select
          value={formData.facility}
          onChange={(e) => handleInputChange('facility', e.target.value)}
          className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
          disabled={!formData.sport}
        >
          <option value="">Choose a facility</option>
          {facilities
            .filter((f) => {
              const sport = sports.find((s) => s.id === formData.sport);
              return sport?.facilities.includes(f.id);
            })
            .map((facility) => (
              <option key={facility.id} value={facility.id}>{facility.name}</option>
            ))}
        </select>
      </div>
    </div>
  );

  // Step 3: Date & Time Selection
  const renderStep3 = () => (
    <div className="space-y-4">
      <h3 className="text-[#39434F] font-semibold mb-4">Select Date & Time</h3>
      
      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">
          Date <span className="text-[#EF4444]">*</span>
        </label>
        <input
          type="date"
          value={formData.date}
          onChange={(e) => handleInputChange('date', e.target.value)}
          min={new Date().toISOString().split('T')[0]}
          className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
        />
      </div>

      <div>
        <label className="block text-[#39434F] text-[13px] font-medium mb-2">
          Time Slot <span className="text-[#EF4444]">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2">
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => handleInputChange('timeSlot', slot)}
              className={`px-3 py-2.5 rounded-[8px] text-[12px] font-medium transition-all ${
                formData.timeSlot === slot
                  ? 'bg-[#0A8F58] text-white border-2 border-[#0A8F58]'
                  : 'bg-white text-[#39434F] border border-[#ECEFF2] hover:border-[#0A8F58]'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  // Step 4: Checkout & Pricing
  const renderStep4 = () => {
    const { basePrice, tax, discountAmount, total } = calculateTotal();
    
    return (
      <div className="space-y-4">
        <h3 className="text-[#39434F] font-semibold mb-4">Checkout & Payment</h3>
        
        <div className="bg-[#F5F6F8] rounded-[12px] p-4 space-y-3">
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[#718096]">Base Price</span>
            <span className="text-[#39434F] font-semibold">₹{basePrice}</span>
          </div>
          <div className="flex items-center justify-between text-[14px]">
            <span className="text-[#718096]">Tax (18%)</span>
            <span className="text-[#39434F] font-semibold">₹{tax.toFixed(2)}</span>
          </div>

          {/* Apply Offers */}
          <div>
            <label className="block text-[#718096] text-[13px] mb-2">Apply Offer</label>
            <select
              value={formData.offerId}
              onChange={(e) => handleInputChange('offerId', e.target.value)}
              className="w-full px-3 py-2 bg-white border border-[#ECEFF2] rounded-[6px] text-[13px] focus:outline-none focus:border-[#0A8F58]"
            >
              <option value="">No offer applied</option>
              {offers.map((offer) => (
                <option key={offer.id} value={offer.id}>{offer.name}</option>
              ))}
            </select>
          </div>

          {/* Manual Discount */}
          {!formData.offerId && (
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#718096]">Manual Discount</span>
              <input
                type="number"
                value={formData.discount}
                onChange={(e) => handleInputChange('discount', parseFloat(e.target.value) || 0)}
                className="w-24 px-2 py-1 bg-white border border-[#ECEFF2] rounded-[6px] text-right text-[14px] focus:outline-none focus:border-[#0A8F58]"
                placeholder="0"
              />
            </div>
          )}

          {discountAmount > 0 && (
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#10B981]">Discount Applied</span>
              <span className="text-[#10B981] font-semibold">-₹{discountAmount.toFixed(2)}</span>
            </div>
          )}

          <div className="h-[1px] bg-[#ECEFF2]" />
          <div className="flex items-center justify-between">
            <span className="text-[#39434F] font-semibold text-[16px]">Total Amount</span>
            <span className="text-[#0A8F58] font-semibold text-[18px]">₹{total.toFixed(2)}</span>
          </div>
        </div>

        <div className="bg-[#E8F5F1] rounded-[12px] p-4">
          <h4 className="text-[#39434F] font-semibold text-[13px] mb-2">Booking Summary</h4>
          <div className="space-y-2 text-[12px]">
            <div className="flex justify-between">
              <span className="text-[#718096]">{bookingType === 'existing' ? 'User:' : 'Guest:'}</span>
              <span className="text-[#39434F]">{formData.firstName} {formData.lastName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Mobile:</span>
              <span className="text-[#39434F]">{formData.mobile}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Sport:</span>
              <span className="text-[#39434F]">{sports.find(s => s.id === formData.sport)?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Facility:</span>
              <span className="text-[#39434F]">{facilities.find(f => f.id === formData.facility)?.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Date:</span>
              <span className="text-[#39434F]">{formData.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#718096]">Time:</span>
              <span className="text-[#39434F]">{formData.timeSlot}</span>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => {
              if (bookingType && !showUserSearch) {
                if (currentStep === 1) {
                  setBookingType(null);
                } else {
                  handleBack();
                }
              } else {
                navigate('admin-bookings');
              }
            }}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Create Booking</h2>
        </div>
        {bookingType && !showUserSearch && renderStepIndicator()}
      </div>

      {/* Form Content */}
      <div className="px-[18px] py-6 pb-24">
        {!bookingType && renderBookingTypeSelection()}
        {bookingType === 'existing' && showUserSearch && renderUserSearch()}
        {bookingType === 'guest' && currentStep === 1 && renderStep1()}
        {bookingType && currentStep === 2 && renderStep2()}
        {bookingType && currentStep === 3 && renderStep3()}
        {bookingType && currentStep === 4 && renderStep4()}
      </div>

      {/* Action Buttons */}
      {bookingType && !showUserSearch && (
        <div className="fixed bottom-[74px] left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
          <div className="max-w-[402px] mx-auto flex gap-3">
            {currentStep > 1 && (
              <button
                onClick={handleBack}
                className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Back
              </button>
            )}
            {currentStep < 4 ? (
              <button
                onClick={handleNext}
                className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
              >
                Next
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
              >
                Confirm Booking
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
