import { ArrowLeft, Calendar, MapPin, Trophy, DollarSign, Users, Award, Check } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddEventScreenProps {
  navigate: (screen: string, data?: any) => void;
  event?: any;
}

export default function AdminAddEventScreen({ navigate, event }: AdminAddEventScreenProps) {
  const isEdit = !!event;
  const [currentStep, setCurrentStep] = useState(1);
  
  const [formData, setFormData] = useState({
    // Step 1: Basic Sports Details
    name: event?.name || '',
    sport: event?.sport || '',
    startDate: event?.startDate || '',
    endDate: event?.endDate || '',
    venue: event?.venue || '',
    status: event?.status || 'draft',
    
    // Step 2: Event Details
    registrationFee: event?.registrationFee || '',
    numberOfTeams: event?.numberOfTeams || '',
    numberOfGroups: event?.numberOfGroups || '',
    prizePool: event?.prizePool || '',
    winnerPrize: event?.winnerPrize || '',
    runnerUpPrize: event?.runnerUpPrize || '',
    otherPrizes: event?.otherPrizes || '',
  });

  const sports = [
    { id: 'cricket', name: 'Cricket', icon: '🏏' },
    { id: 'football', name: 'Football', icon: '⚽' },
    { id: 'badminton', name: 'Badminton', icon: '🏸' },
    { id: 'basketball', name: 'Basketball', icon: '🏀' },
    { id: 'tennis', name: 'Tennis', icon: '🎾' },
    { id: 'swimming', name: 'Swimming', icon: '🏊' },
    { id: 'volleyball', name: 'Volleyball', icon: '🏐' },
    { id: 'table-tennis', name: 'Table Tennis', icon: '🏓' },
  ];

  const statuses = [
    { id: 'draft', label: 'Draft', description: 'Not visible to users' },
    { id: 'published', label: 'Published', description: 'Open for registrations' },
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const validateStep1 = () => {
    if (!formData.name.trim()) {
      toast.error('Please enter event name');
      return false;
    }
    if (!formData.sport) {
      toast.error('Please select a sport');
      return false;
    }
    if (!formData.startDate || !formData.endDate) {
      toast.error('Please select event dates');
      return false;
    }
    if (!formData.venue.trim()) {
      toast.error('Please enter venue');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.registrationFee || parseFloat(formData.registrationFee) < 0) {
      toast.error('Please enter a valid registration fee');
      return false;
    }
    if (!formData.numberOfTeams || parseInt(formData.numberOfTeams) < 2) {
      toast.error('Please enter at least 2 teams');
      return false;
    }
    if (!formData.numberOfGroups || parseInt(formData.numberOfGroups) < 1) {
      toast.error('Please enter at least 1 group');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1 && validateStep1()) {
      setCurrentStep(2);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSave = () => {
    if (!validateStep2()) return;
    
    // Save logic would go here
    toast.success(isEdit ? 'Event updated successfully!' : 'Event created successfully!');
    navigate('admin-events');
  };

  const steps = [
    { number: 1, label: 'Basic Details', icon: Trophy },
    { number: 2, label: 'Event Configuration', icon: Award },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-4">
          <button 
            onClick={() => navigate('admin-events')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">{isEdit ? 'Edit Event' : 'Add New Event'}</h2>
        </div>

        {/* Progress Stepper */}
        <div className="flex items-center justify-between relative">
          {/* Progress Line */}
          <div className="absolute top-5 left-0 right-0 h-[2px] bg-[#ECEFF2] z-0">
            <div 
              className="h-full bg-[#0A6659] transition-all duration-300"
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            />
          </div>

          {/* Steps */}
          {steps.map((step) => {
            const StepIcon = step.icon;
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;

            return (
              <div key={step.number} className="flex flex-col items-center gap-2 z-10 flex-1">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                    isCompleted 
                      ? 'bg-[#0A6659] text-white' 
                      : isActive 
                        ? 'bg-[#0A6659] text-white ring-4 ring-[#E8F5F1]' 
                        : 'bg-white border-2 border-[#ECEFF2] text-[#D1D5DB]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <StepIcon className="w-5 h-5" />
                  )}
                </div>
                <span className={`text-[11px] font-medium text-center ${
                  isActive || isCompleted ? 'text-[#0A6659]' : 'text-[#718096]'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="px-[18px] py-6 pb-[100px]">
        {/* Step 1: Basic Sports Details */}
        {currentStep === 1 && (
          <div className="space-y-6">
            {/* Event Name */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Event Name *
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Premier Cricket Championship 2024"
                className="w-full px-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
              />
            </div>

            {/* Sport Selection */}
            <div>
              <label className="block text-[#39434F] font-medium mb-3 text-[14px]">
                Select Sport *
              </label>
              <div className="grid grid-cols-4 gap-3">
                {sports.map((sport) => (
                  <button
                    key={sport.id}
                    onClick={() => handleInputChange('sport', sport.name)}
                    className={`flex flex-col items-center gap-2 p-3 rounded-[12px] border transition-all ${
                      formData.sport === sport.name
                        ? 'bg-[#E8F5F1] border-[#0A6659] shadow-sm'
                        : 'bg-white border-[#ECEFF2] hover:border-[#0A6659]'
                    }`}
                  >
                    <span className="text-[24px]">{sport.icon}</span>
                    <span className="text-[10px] text-[#39434F] font-medium text-center leading-tight">
                      {sport.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Date Range */}
            <div>
              <label className="block text-[#39434F] font-medium mb-3 text-[14px]">
                Event Dates *
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Start Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => handleInputChange('endDate', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Venue */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Venue *
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="text"
                  value={formData.venue}
                  onChange={(e) => handleInputChange('venue', e.target.value)}
                  placeholder="e.g., Sports Complex, Sector 18, Noida"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
            </div>

            {/* Status */}
            <div>
              <label className="block text-[#39434F] font-medium mb-3 text-[14px]">
                Event Status *
              </label>
              <div className="space-y-3">
                {statuses.map((status) => (
                  <button
                    key={status.id}
                    onClick={() => handleInputChange('status', status.id)}
                    className={`w-full p-4 rounded-[12px] border text-left transition-all ${
                      formData.status === status.id
                        ? 'bg-[#E8F5F1] border-[#0A6659]'
                        : 'bg-white border-[#ECEFF2] hover:border-[#0A6659]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
                          formData.status === status.id
                            ? 'border-[#0A6659] bg-[#0A6659]'
                            : 'border-[#D1D5DB] bg-white'
                        }`}
                      >
                        {formData.status === status.id && (
                          <div className="w-2 h-2 rounded-full bg-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="text-[#39434F] font-medium text-[14px] mb-0.5">
                          {status.label}
                        </div>
                        <div className="text-[#718096] text-[12px]">{status.description}</div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Event Configuration */}
        {currentStep === 2 && (
          <div className="space-y-6">
            {/* Registration Fee */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Registration Fee *
              </label>
              <div className="relative">
                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <span className="absolute left-9 top-1/2 -translate-y-1/2 text-[#718096] text-[14px]">₹</span>
                <input
                  type="number"
                  value={formData.registrationFee}
                  onChange={(e) => handleInputChange('registrationFee', e.target.value)}
                  placeholder="e.g., 5000"
                  min="0"
                  className="w-full pl-14 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <p className="text-[#718096] text-[12px] mt-2">Fee per team registration</p>
            </div>

            {/* Number of Teams */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Number of Teams *
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="number"
                  value={formData.numberOfTeams}
                  onChange={(e) => handleInputChange('numberOfTeams', e.target.value)}
                  placeholder="e.g., 16"
                  min="2"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <p className="text-[#718096] text-[12px] mt-2">Maximum teams allowed to participate</p>
            </div>

            {/* Number of Groups */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Number of Groups *
              </label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="number"
                  value={formData.numberOfGroups}
                  onChange={(e) => handleInputChange('numberOfGroups', e.target.value)}
                  placeholder="e.g., 4"
                  min="1"
                  className="w-full pl-10 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
              <p className="text-[#718096] text-[12px] mt-2">Teams will be divided into groups</p>
            </div>

            {/* Prize Pool */}
            <div>
              <label className="block text-[#39434F] font-medium mb-2 text-[14px]">
                Total Prize Pool
              </label>
              <div className="relative">
                <Trophy className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <span className="absolute left-9 top-1/2 -translate-y-1/2 text-[#718096] text-[14px]">₹</span>
                <input
                  type="number"
                  value={formData.prizePool}
                  onChange={(e) => handleInputChange('prizePool', e.target.value)}
                  placeholder="e.g., 50000"
                  min="0"
                  className="w-full pl-14 pr-4 py-3 bg-white border border-[#ECEFF2] rounded-[12px] text-[#39434F] text-[14px] focus:outline-none focus:border-[#0A6659] transition-colors"
                />
              </div>
            </div>

            {/* Prize Distribution */}
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-4 h-4 text-[#0A6659]" />
                <h3 className="text-[#39434F] font-medium text-[14px]">Prize Distribution</h3>
              </div>

              <div className="space-y-3">
                {/* Winner Prize */}
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Winner Prize</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096] text-[14px]">₹</span>
                    <input
                      type="number"
                      value={formData.winnerPrize}
                      onChange={(e) => handleInputChange('winnerPrize', e.target.value)}
                      placeholder="25000"
                      min="0"
                      className="w-full pl-8 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>

                {/* Runner-up Prize */}
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Runner-up Prize</label>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#718096] text-[14px]">₹</span>
                    <input
                      type="number"
                      value={formData.runnerUpPrize}
                      onChange={(e) => handleInputChange('runnerUpPrize', e.target.value)}
                      placeholder="15000"
                      min="0"
                      className="w-full pl-8 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors"
                    />
                  </div>
                </div>

                {/* Other Prizes */}
                <div>
                  <label className="block text-[#718096] text-[12px] mb-2">Other Prizes (Description)</label>
                  <textarea
                    value={formData.otherPrizes}
                    onChange={(e) => handleInputChange('otherPrizes', e.target.value)}
                    placeholder="e.g., Best Player: ₹5,000, Best Bowler: ₹3,000"
                    rows={3}
                    className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659] transition-colors resize-none"
                  />
                </div>
              </div>
            </div>

            {/* Info Note */}
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[12px] p-4">
              <p className="text-[#1E90FF] text-[12px] leading-relaxed">
                <strong>Note:</strong> Teams, matches, and groups can be managed after creating the event from the Event Detail screen.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="flex gap-3">
          {currentStep === 1 ? (
            <>
              <button
                onClick={() => navigate('admin-events')}
                className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleNext}
                className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
              >
                Next
              </button>
            </>
          ) : (
            <>
              <button
                onClick={handleBack}
                className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Back
              </button>
              <button
                onClick={handleSave}
                className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
              >
                {isEdit ? 'Update Event' : 'Create Event'}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
