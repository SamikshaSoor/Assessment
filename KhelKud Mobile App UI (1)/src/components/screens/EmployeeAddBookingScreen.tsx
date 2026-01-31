import { ArrowLeft, Calendar, Clock, MapPin, Users, Search } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface EmployeeAddBookingScreenProps {
  navigate: (screen: string) => void;
}

export default function EmployeeAddBookingScreen({ navigate }: EmployeeAddBookingScreenProps) {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    member: '',
    memberType: 'non-member',
    sport: '',
    facility: '',
    date: '',
    timeSlot: '',
    branch: 'Dharampeth', // Auto-assigned to employee's facility
  });

  const members = [
    { id: 'M001', name: 'Gaurav Kumar', phone: '+91 98765 43210', type: 'Premium' },
    { id: 'M002', name: 'Rahul Verma', phone: '+91 98765 43211', type: 'Non-member' },
    { id: 'M003', name: 'Priya Singh', phone: '+91 98765 43212', type: 'Premium' },
  ];

  const sports = [
    { id: 'S001', name: 'Badminton', icon: '🏸', facilities: ['Court 1', 'Court 2', 'Court 3'] },
    { id: 'S002', name: 'Football', icon: '⚽', facilities: ['Field A', 'Field B'] },
    { id: 'S003', name: 'Tennis', icon: '🎾', facilities: ['Court 1', 'Court 2'] },
    { id: 'S004', name: 'Basketball', icon: '🏀', facilities: ['Court A'] },
  ];

  const timeSlots = [
    '6:00 AM - 7:00 AM',
    '7:00 AM - 8:00 AM',
    '8:00 AM - 9:00 AM',
    '9:00 AM - 10:00 AM',
    '10:00 AM - 11:00 AM',
    '4:00 PM - 5:00 PM',
    '5:00 PM - 6:00 PM',
    '6:00 PM - 7:00 PM',
    '7:00 PM - 8:00 PM',
    '8:00 PM - 9:00 PM',
  ];

  const handleSubmit = () => {
    if (!formData.member || !formData.sport || !formData.facility || !formData.date || !formData.timeSlot) {
      toast.error('Please fill all required fields');
      return;
    }

    toast.success('Booking created successfully!');
    navigate('employee-bookings');
  };

  const selectedSport = sports.find(s => s.name === formData.sport);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={() => navigate('employee-bookings')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Add New Booking</h2>
            <p className="text-[#718096] text-[12px]">Create booking for member or non-member</p>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div className={`h-1.5 rounded-full flex-1 ${s <= step ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'}`} />
            </div>
          ))}
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Step 1: Select Member */}
        {step === 1 && (
          <div>
            <h3 className="text-[#39434F] font-semibold mb-4">Select Member</h3>

            {/* Member Type Toggle */}
            <div className="bg-white rounded-[12px] p-1 mb-4 flex border border-[#ECEFF2]">
              <button
                onClick={() => setFormData({ ...formData, memberType: 'member' })}
                className={`flex-1 py-2.5 rounded-[10px] text-[13px] font-medium transition-all ${
                  formData.memberType === 'member'
                    ? 'bg-[#0A6659] text-white'
                    : 'text-[#718096]'
                }`}
              >
                Existing Member
              </button>
              <button
                onClick={() => setFormData({ ...formData, memberType: 'non-member' })}
                className={`flex-1 py-2.5 rounded-[10px] text-[13px] font-medium transition-all ${
                  formData.memberType === 'non-member'
                    ? 'bg-[#0A6659] text-white'
                    : 'text-[#718096]'
                }`}
              >
                Walk-in / Non-member
              </button>
            </div>

            {formData.memberType === 'member' ? (
              <>
                {/* Search Members */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="text"
                    placeholder="Search member by name or phone"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>

                {/* Member List */}
                <div className="space-y-2">
                  {members.map((member) => (
                    <button
                      key={member.id}
                      onClick={() => setFormData({ ...formData, member: member.name })}
                      className={`w-full bg-white rounded-[10px] p-4 border transition-all ${
                        formData.member === member.name
                          ? 'border-[#0A6659] bg-[#E8F5F1]'
                          : 'border-[#ECEFF2]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <p className="text-[#39434F] font-medium text-[14px] mb-1">{member.name}</p>
                          <p className="text-[#718096] text-[12px]">{member.phone}</p>
                        </div>
                        <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${
                          member.type === 'Premium'
                            ? 'bg-[#0A6659] text-white'
                            : 'bg-[#F5F6F8] text-[#718096]'
                        }`}>
                          {member.type}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="space-y-3">
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Customer Name *
                  </label>
                  <input
                    type="text"
                    value={formData.member}
                    onChange={(e) => setFormData({ ...formData, member: e.target.value })}
                    placeholder="Enter customer name"
                    className="w-full px-4 py-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>
                <div>
                  <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>
              </div>
            )}

            <button
              onClick={() => formData.member && setStep(2)}
              disabled={!formData.member}
              className="w-full mt-6 py-3 bg-[#0A6659] text-white rounded-[10px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#086650] transition-colors"
            >
              Continue
            </button>
          </div>
        )}

        {/* Step 2: Select Sport & Facility */}
        {step === 2 && (
          <div>
            <h3 className="text-[#39434F] font-semibold mb-4">Select Sport & Facility</h3>

            {/* Sport Selection */}
            <div className="mb-4">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Select Sport *
              </label>
              <div className="grid grid-cols-2 gap-3">
                {sports.map((sport) => (
                  <button
                    key={sport.id}
                    onClick={() => setFormData({ ...formData, sport: sport.name, facility: '' })}
                    className={`bg-white rounded-[10px] p-4 border transition-all ${
                      formData.sport === sport.name
                        ? 'border-[#0A6659] bg-[#E8F5F1]'
                        : 'border-[#ECEFF2]'
                    }`}
                  >
                    <div className="text-[32px] mb-2">{sport.icon}</div>
                    <p className="text-[#39434F] text-[13px] font-medium">{sport.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Facility Selection */}
            {formData.sport && selectedSport && (
              <div className="mb-4">
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Select Facility *
                </label>
                <div className="space-y-2">
                  {selectedSport.facilities.map((facility) => (
                    <button
                      key={facility}
                      onClick={() => setFormData({ ...formData, facility })}
                      className={`w-full bg-white rounded-[10px] p-3 border transition-all flex items-center justify-between ${
                        formData.facility === facility
                          ? 'border-[#0A6659] bg-[#E8F5F1]'
                          : 'border-[#ECEFF2]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4 text-[#718096]" />
                        <span className="text-[#39434F] text-[13px] font-medium">{facility}</span>
                      </div>
                      <div className="px-2 py-1 bg-[#ECFDF5] text-[#10B981] rounded-[6px] text-[10px] font-medium">
                        Available
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-semibold hover:bg-[#F5F6F8] transition-colors"
              >
                Back
              </button>
              <button
                onClick={() => formData.sport && formData.facility && setStep(3)}
                disabled={!formData.sport || !formData.facility}
                className="flex-1 py-3 bg-[#0A6659] text-white rounded-[10px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#086650] transition-colors"
              >
                Continue
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Select Date & Time */}
        {step === 3 && (
          <div>
            <h3 className="text-[#39434F] font-semibold mb-4">Select Date & Time</h3>

            {/* Date Selection */}
            <div className="mb-4">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Select Date *
              </label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[13px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>
            </div>

            {/* Time Slot Selection */}
            <div className="mb-4">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Select Time Slot *
              </label>
              <div className="grid grid-cols-2 gap-2 max-h-[300px] overflow-y-auto">
                {timeSlots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setFormData({ ...formData, timeSlot: slot })}
                    className={`bg-white rounded-[8px] p-3 border transition-all ${
                      formData.timeSlot === slot
                        ? 'border-[#0A6659] bg-[#E8F5F1]'
                        : 'border-[#ECEFF2]'
                    }`}
                  >
                    <div className="flex items-center gap-2 justify-center">
                      <Clock className="w-3.5 h-3.5 text-[#718096]" />
                      <span className="text-[#39434F] text-[11px] font-medium">{slot}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Summary */}
            {formData.date && formData.timeSlot && (
              <div className="bg-[#E8F5F1] rounded-[10px] p-4 mb-4">
                <h4 className="text-[#39434F] font-semibold text-[13px] mb-3">Booking Summary</h4>
                <div className="space-y-2 text-[12px]">
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Member:</span>
                    <span className="text-[#39434F] font-medium">{formData.member}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Sport:</span>
                    <span className="text-[#39434F] font-medium">{formData.sport}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Facility:</span>
                    <span className="text-[#39434F] font-medium">{formData.facility}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Branch:</span>
                    <span className="text-[#39434F] font-medium">{formData.branch}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Date:</span>
                    <span className="text-[#39434F] font-medium">{formData.date}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#718096]">Time:</span>
                    <span className="text-[#39434F] font-medium">{formData.timeSlot}</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#0A6659]/20">
                    <span className="text-[#718096]">Amount:</span>
                    <span className="text-[#0A6659] font-semibold">
                      {formData.memberType === 'member' ? 'FREE' : '₹500'}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-semibold hover:bg-[#F5F6F8] transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formData.date || !formData.timeSlot}
                className="flex-1 py-3 bg-[#0A6659] text-white rounded-[10px] font-semibold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#086650] transition-colors"
              >
                Create Booking
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}