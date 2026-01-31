import { ArrowLeft, User, Phone, Plus, Trash2, Plane, Train, Car, Bus, Clock, MapPin, Check, Users, CreditCard, Smartphone, Building, Wallet, QrCode, Download, Share2, CheckCircle } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';

interface EventRegistrationScreenProps {
  navigate: (screen: string) => void;
  event: any;
}

interface TeamMember {
  id: string;
  name: string;
  mobile: string;
}

export default function EventRegistrationScreen({ navigate, event }: EventRegistrationScreenProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    { id: '1', name: '', mobile: '' }
  ]);
  const [travelDetails, setTravelDetails] = useState({
    modeOfTravel: '',
    arrivalTime: '',
    arrivalLocation: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [registrationComplete, setRegistrationComplete] = useState(false);
  const [qrCodeData, setQrCodeData] = useState('');
  const qrCodeRef = useRef<HTMLCanvasElement>(null);

  // Team Members Functions
  const addTeamMember = () => {
    setTeamMembers([
      ...teamMembers,
      { id: Date.now().toString(), name: '', mobile: '' }
    ]);
  };

  const removeTeamMember = (id: string) => {
    if (teamMembers.length > 1) {
      setTeamMembers(teamMembers.filter(member => member.id !== id));
    }
  };

  const updateTeamMember = (id: string, field: 'name' | 'mobile', value: string) => {
    setTeamMembers(teamMembers.map(member => 
      member.id === id ? { ...member, [field]: value } : member
    ));
  };

  // Travel Details Functions
  const updateTravelDetail = (field: string, value: string) => {
    setTravelDetails({ ...travelDetails, [field]: value });
  };

  // Validation Functions
  const canProceedToStep2 = () => {
    return teamMembers.every(member => member.name.trim() !== '' && member.mobile.trim() !== '');
  };

  const canProceedToStep3 = () => {
    return travelDetails.modeOfTravel !== '' && 
           travelDetails.arrivalTime !== '' && 
           travelDetails.arrivalLocation.trim() !== '';
  };

  const handleNext = () => {
    if (currentStep === 1 && canProceedToStep2()) {
      setCurrentStep(2);
    } else if (currentStep === 2 && canProceedToStep3()) {
      setCurrentStep(3);
    }
  };

  const handleBack = () => {
    if (currentStep === 3) {
      setCurrentStep(2);
    } else if (currentStep === 2) {
      setCurrentStep(1);
    } else {
      navigate('event-detail');
    }
  };

  // Generate QR Code
  const generateQRCode = (data: string) => {
    const canvas = qrCodeRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const size = 200;
    const qrSize = 25; // 25x25 modules for QR
    const moduleSize = size / qrSize;

    // Simple QR-like pattern generator (for demo purposes)
    canvas.width = size;
    canvas.height = size;
    
    // White background
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);

    // Generate pattern based on data
    ctx.fillStyle = '#000000';
    const seed = data.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    
    for (let i = 0; i < qrSize; i++) {
      for (let j = 0; j < qrSize; j++) {
        // Create a pseudo-random pattern based on seed and position
        const value = ((seed * (i + 1) * (j + 1)) % 3);
        if (value === 0) {
          ctx.fillRect(j * moduleSize, i * moduleSize, moduleSize, moduleSize);
        }
      }
    }

    // Add corner squares (QR code pattern)
    const cornerSize = moduleSize * 7;
    // Top-left corner
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(moduleSize, moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(moduleSize * 2, moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);

    // Top-right corner
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cornerSize, 0, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(size - cornerSize + moduleSize, moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(size - cornerSize + moduleSize * 2, moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);

    // Bottom-left corner
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, size - cornerSize, cornerSize, cornerSize);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(moduleSize, size - cornerSize + moduleSize, cornerSize - 2 * moduleSize, cornerSize - 2 * moduleSize);
    ctx.fillStyle = '#000000';
    ctx.fillRect(moduleSize * 2, size - cornerSize + moduleSize * 2, cornerSize - 4 * moduleSize, cornerSize - 4 * moduleSize);
  };

  const handlePayment = () => {
    if (!paymentMethod) {
      alert('Please select a payment method');
      return;
    }

    setIsProcessingPayment(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessingPayment(false);
      setRegistrationComplete(true);
      
      // Generate unique registration ID and QR code data
      const registrationId = `KK${Date.now().toString().slice(-8)}`;
      const qrData = JSON.stringify({
        registrationId,
        eventName: event?.name || 'Weekend Tournament',
        teamSize: teamMembers.length,
        teamLeader: teamMembers[0]?.name || 'Team',
        date: new Date().toISOString(),
      });
      
      setQrCodeData(registrationId);
      
      // Generate QR code
      setTimeout(() => generateQRCode(qrData), 100);
    }, 2500);
  };

  const downloadQRCode = () => {
    const canvas = qrCodeRef.current;
    if (!canvas) return;

    const link = document.createElement('a');
    link.download = `KhelKud-QR-${qrCodeData}.png`;
    link.href = canvas.toDataURL();
    link.click();
  };

  const shareQRCode = () => {
    alert('QR Code sharing functionality would be implemented here!');
  };

  const handleFinish = () => {
    navigate('bookings');
  };

  const travelModes = [
    { value: 'flight', label: 'Flight', icon: Plane },
    { value: 'train', label: 'Train', icon: Train },
    { value: 'car', label: 'Car', icon: Car },
    { value: 'bus', label: 'Bus', icon: Bus },
  ];

  const paymentMethods = [
    { value: 'upi', label: 'UPI', icon: Smartphone, description: 'Pay via UPI apps' },
    { value: 'card', label: 'Card', icon: CreditCard, description: 'Credit/Debit Card' },
    { value: 'netbanking', label: 'Net Banking', icon: Building, description: 'Pay via bank' },
    { value: 'wallet', label: 'Wallet', icon: Wallet, description: 'Digital wallets' },
  ];

  const entryFee = event?.price || 500;
  const totalAmount = entryFee * teamMembers.length;

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>

      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={handleBack} className="p-2 -ml-2">
            <ArrowLeft className="w-5 h-5 text-[#718096]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">
              {registrationComplete ? 'Registration Successful' : 'Event Registration'}
            </h2>
            <p className="text-[#718096] text-[14px]">{event?.name || 'Weekend Tournament'}</p>
          </div>
        </div>
      </div>

      {/* Stepper - Hide when registration is complete */}
      {!registrationComplete && (
        <div className="bg-white px-[18px] py-5 border-b border-[#ECEFF2]">
          <div className="flex items-center justify-between max-w-[366px] mx-auto">
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-1">
              <div className={`w-[36px] h-[36px] rounded-full flex items-center justify-center text-[14px] font-semibold ${
                currentStep === 1 
                  ? 'bg-[#0A6659] text-white' 
                  : currentStep > 1 
                  ? 'bg-[#0A6659] text-white' 
                  : 'bg-[#F5F6F8] text-[#718096] border border-[#ECEFF2]'
              }`}>
                {currentStep > 1 ? <Check className="w-5 h-5" /> : '1'}
              </div>
              <div className="text-[10px] text-[#718096] text-center">Team</div>
            </div>

            {/* Line 1-2 */}
            <div className={`flex-1 h-[2px] mx-2 ${
              currentStep > 1 ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'
            }`} />

            {/* Step 2 */}
            <div className="flex flex-col items-center gap-1">
              <div className={`w-[36px] h-[36px] rounded-full flex items-center justify-center text-[14px] font-semibold ${
                currentStep === 2 
                  ? 'bg-[#0A6659] text-white' 
                  : currentStep > 2 
                  ? 'bg-[#0A6659] text-white' 
                  : 'bg-[#F5F6F8] text-[#718096] border border-[#ECEFF2]'
              }`}>
                {currentStep > 2 ? <Check className="w-5 h-5" /> : '2'}
              </div>
              <div className="text-[10px] text-[#718096] text-center">Travel</div>
            </div>

            {/* Line 2-3 */}
            <div className={`flex-1 h-[2px] mx-2 ${
              currentStep > 2 ? 'bg-[#0A6659]' : 'bg-[#ECEFF2]'
            }`} />

            {/* Step 3 */}
            <div className="flex flex-col items-center gap-1">
              <div className={`w-[36px] h-[36px] rounded-full flex items-center justify-center text-[14px] font-semibold ${
                currentStep === 3 
                  ? 'bg-[#0A6659] text-white' 
                  : 'bg-[#F5F6F8] text-[#718096] border border-[#ECEFF2]'
              }`}>
                3
              </div>
              <div className="text-[10px] text-[#718096] text-center">Payment</div>
            </div>
          </div>
        </div>
      )}

      <div className="px-[18px] pt-5 pb-[100px]">
        {/* Step 1: Team Members */}
        {currentStep === 1 && !registrationComplete && (
          <div className="space-y-4">
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-[#39434F]">Team Members</h3>
                <span className="text-[14px] text-[#718096]">{teamMembers.length} {teamMembers.length === 1 ? 'Member' : 'Members'}</span>
              </div>
              
              <div className="space-y-4">
                {teamMembers.map((member, index) => (
                  <div key={member.id} className="p-4 bg-[#F5F6F8] rounded-[12px] space-y-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[14px] font-medium text-[#39434F]">Member {index + 1}</span>
                      {teamMembers.length > 1 && (
                        <button
                          onClick={() => removeTeamMember(member.id)}
                          className="p-1 text-[#FF4444] hover:bg-white rounded-[6px] transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    
                    <div>
                      <label className="block text-[#718096] text-[13px] mb-2">
                        Full Name <span className="text-[#FF4444]">*</span>
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                        <input
                          type="text"
                          value={member.name}
                          onChange={(e) => updateTeamMember(member.id, 'name', e.target.value)}
                          placeholder="Enter full name"
                          className="w-full h-[44px] pl-10 pr-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] placeholder:text-[#718096]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[#718096] text-[13px] mb-2">
                        Mobile Number <span className="text-[#FF4444]">*</span>
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                        <input
                          type="tel"
                          value={member.mobile}
                          onChange={(e) => updateTeamMember(member.id, 'mobile', e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full h-[44px] pl-10 pr-3 bg-white border border-[#ECEFF2] rounded-[10px] text-[#39434F] text-[14px] placeholder:text-[#718096]"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={addTeamMember}
                className="w-full mt-4 h-[44px] bg-[#F5F6F8] border-2 border-dashed border-[#0A6659] text-[#0A6659] rounded-[10px] font-medium text-[14px] flex items-center justify-center gap-2 hover:bg-[#0A6659]/5 transition-colors"
              >
                <Plus className="w-5 h-5" />
                Add Another Member
              </button>
            </div>

            {/* Info Card */}
            <div className="bg-[#E6F4F1] border border-[#0A6659]/20 rounded-[12px] p-4">
              <div className="flex gap-3">
                <Users className="w-5 h-5 text-[#0A6659] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[#0A6659] font-medium text-[14px] mb-1">Team Registration</h4>
                  <p className="text-[#0A6659]/80 text-[13px]">
                    Add all team members participating in this event. This helps admin assign accommodation and transportation for each player.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Travel Details */}
        {currentStep === 2 && !registrationComplete && (
          <div className="space-y-4">
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Travel Information</h3>
              
              <div className="space-y-4">
                {/* Mode of Travel */}
                <div>
                  <label className="block text-[#718096] text-[14px] mb-3">
                    Mode of Travel <span className="text-[#FF4444]">*</span>
                  </label>
                  <div className="grid grid-cols-2 gap-3">
                    {travelModes.map((mode) => {
                      const Icon = mode.icon;
                      return (
                        <button
                          key={mode.value}
                          onClick={() => updateTravelDetail('modeOfTravel', mode.value)}
                          className={`p-4 rounded-[12px] border-2 transition-all ${
                            travelDetails.modeOfTravel === mode.value
                              ? 'border-[#0A6659] bg-[#E6F4F1]'
                              : 'border-[#ECEFF2] bg-white hover:border-[#0A6659]/30'
                          }`}
                        >
                          <Icon className={`w-6 h-6 mx-auto mb-2 ${
                            travelDetails.modeOfTravel === mode.value ? 'text-[#0A6659]' : 'text-[#718096]'
                          }`} />
                          <div className={`text-[14px] font-medium ${
                            travelDetails.modeOfTravel === mode.value ? 'text-[#0A6659]' : 'text-[#39434F]'
                          }`}>
                            {mode.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Arrival Time */}
                <div>
                  <label className="block text-[#718096] text-[14px] mb-2">
                    Arrival Time <span className="text-[#FF4444]">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                    <input
                      type="datetime-local"
                      value={travelDetails.arrivalTime}
                      onChange={(e) => updateTravelDetail('arrivalTime', e.target.value)}
                      className="w-full h-[48px] pl-12 pr-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F]"
                    />
                  </div>
                </div>

                {/* Arrival Location */}
                <div>
                  <label className="block text-[#718096] text-[14px] mb-2">
                    Arrival Location <span className="text-[#FF4444]">*</span>
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#718096]" />
                    <input
                      type="text"
                      value={travelDetails.arrivalLocation}
                      onChange={(e) => updateTravelDetail('arrivalLocation', e.target.value)}
                      placeholder="e.g., Mumbai Airport, Terminal 2"
                      className="w-full h-[48px] pl-12 pr-4 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[12px] text-[#39434F] placeholder:text-[#718096]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Info Card */}
            <div className="bg-[#FFF4E6] border border-[#FF8A00]/20 rounded-[12px] p-4">
              <div className="flex gap-3">
                <Plane className="w-5 h-5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[#FF8A00] font-medium text-[14px] mb-1">Travel Coordination</h4>
                  <p className="text-[#FF8A00]/80 text-[13px]">
                    This information helps the admin arrange transportation and accommodation for your team efficiently.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Payment */}
        {currentStep === 3 && !registrationComplete && (
          <div className="space-y-4">
            {/* Payment Summary */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Payment Summary</h3>
              
              <div className="space-y-3 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#718096]">Event</span>
                  <span className="text-[#39434F] font-medium">{event?.name || 'Weekend Tournament'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Team Members</span>
                  <span className="text-[#39434F] font-medium">{teamMembers.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Entry Fee (per person)</span>
                  <span className="text-[#39434F] font-medium">₹{entryFee}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#ECEFF2]">
                  <span className="text-[#39434F] font-semibold">Total Amount</span>
                  <span className="text-[#0A6659] font-semibold text-[18px]">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Select Payment Method</h3>
              
              <div className="space-y-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  return (
                    <button
                      key={method.value}
                      onClick={() => setPaymentMethod(method.value)}
                      className={`w-full p-4 rounded-[12px] border-2 transition-all flex items-center gap-4 ${
                        paymentMethod === method.value
                          ? 'border-[#0A6659] bg-[#E6F4F1]'
                          : 'border-[#ECEFF2] bg-white hover:border-[#0A6659]/30'
                      }`}
                    >
                      <div className={`w-[48px] h-[48px] rounded-[10px] flex items-center justify-center ${
                        paymentMethod === method.value ? 'bg-[#0A6659]' : 'bg-[#F5F6F8]'
                      }`}>
                        <Icon className={`w-6 h-6 ${
                          paymentMethod === method.value ? 'text-white' : 'text-[#718096]'
                        }`} />
                      </div>
                      <div className="flex-1 text-left">
                        <div className={`font-medium ${
                          paymentMethod === method.value ? 'text-[#0A6659]' : 'text-[#39434F]'
                        }`}>
                          {method.label}
                        </div>
                        <div className="text-[13px] text-[#718096]">{method.description}</div>
                      </div>
                      {paymentMethod === method.value && (
                        <CheckCircle className="w-5 h-5 text-[#0A6659]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Security Info */}
            <div className="bg-[#E6F4F1] border border-[#0A6659]/20 rounded-[12px] p-4">
              <div className="flex gap-3">
                <CheckCircle className="w-5 h-5 text-[#0A6659] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[#0A6659] font-medium text-[14px] mb-1">Secure Payment</h4>
                  <p className="text-[#0A6659]/80 text-[13px]">
                    Your payment information is encrypted and secure. You'll receive a QR code after successful payment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Registration Complete - QR Code Screen */}
        {registrationComplete && (
          <div className="space-y-4">
            {/* Success Message */}
            <div className="bg-white rounded-[16px] p-6 border border-[#ECEFF2] text-center">
              <div className="w-[80px] h-[80px] bg-[#E6F4F1] rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-[#0A6659]" />
              </div>
              <h3 className="text-[#39434F] mb-2">Registration Successful!</h3>
              <p className="text-[#718096] text-[14px]">
                Your team has been successfully registered for {event?.name || 'the tournament'}
              </p>
            </div>

            {/* QR Code Card */}
            <div className="bg-white rounded-[16px] p-6 border border-[#ECEFF2]">
              <div className="text-center mb-4">
                <h3 className="text-[#39434F] mb-2">Your Team Access QR Code</h3>
                <p className="text-[#718096] text-[13px]">
                  Use this QR code for lodging, transport, and facility entry
                </p>
              </div>

              {/* QR Code */}
              <div className="bg-white p-6 rounded-[16px] border-2 border-[#0A6659] mb-4">
                <canvas
                  ref={qrCodeRef}
                  className="w-full h-auto mx-auto"
                  style={{ maxWidth: '200px', display: 'block' }}
                />
                <div className="mt-4 text-center">
                  <div className="text-[#718096] text-[12px] mb-1">Registration ID</div>
                  <div className="text-[#39434F] font-semibold text-[16px] tracking-wider">{qrCodeData}</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={downloadQRCode}
                  className="h-[48px] bg-[#F5F6F8] text-[#39434F] rounded-[10px] font-medium flex items-center justify-center gap-2 hover:bg-[#ECEFF2] transition-colors"
                >
                  <Download className="w-5 h-5" />
                  Download
                </button>
                <button
                  onClick={shareQRCode}
                  className="h-[48px] bg-[#F5F6F8] text-[#39434F] rounded-[10px] font-medium flex items-center justify-center gap-2 hover:bg-[#ECEFF2] transition-colors"
                >
                  <Share2 className="w-5 h-5" />
                  Share
                </button>
              </div>
            </div>

            {/* Registration Details */}
            <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
              <h3 className="text-[#39434F] mb-4">Registration Details</h3>
              
              <div className="space-y-3 text-[14px]">
                <div className="flex justify-between">
                  <span className="text-[#718096]">Event</span>
                  <span className="text-[#39434F] font-medium">{event?.name || 'Weekend Tournament'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Date</span>
                  <span className="text-[#39434F] font-medium">{event?.date || 'Dec 15-17, 2024'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Team Size</span>
                  <span className="text-[#39434F] font-medium">{teamMembers.length} members</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Team Leader</span>
                  <span className="text-[#39434F] font-medium">{teamMembers[0]?.name || 'N/A'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#718096]">Travel Mode</span>
                  <span className="text-[#39434F] font-medium capitalize">{travelDetails.modeOfTravel}</span>
                </div>
                <div className="flex justify-between pt-3 border-t border-[#ECEFF2]">
                  <span className="text-[#39434F] font-semibold">Amount Paid</span>
                  <span className="text-[#0A6659] font-semibold">₹{totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Important Notice */}
            <div className="bg-[#FFF4E6] border border-[#FF8A00]/20 rounded-[12px] p-4">
              <div className="flex gap-3">
                <QrCode className="w-5 h-5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-[#FF8A00] font-medium text-[14px] mb-1">Important Notice</h4>
                  <p className="text-[#FF8A00]/80 text-[13px]">
                    Please keep this QR code accessible. You'll need to show it for lodging check-in, transport boarding, and facility entry during the tournament.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      {!registrationComplete && (
        <div className="fixed bottom-[74px] left-0 right-0 px-[18px] py-4 bg-white border-t border-[#ECEFF2]">
          <div className="flex justify-center gap-3">
            {(currentStep === 2 || currentStep === 3) && (
              <button
                onClick={handleBack}
                disabled={isProcessingPayment}
                className="flex-1 max-w-[180px] h-[48px] bg-white border-2 border-[#0A6659] text-[#0A6659] rounded-[10px] font-medium disabled:opacity-50"
              >
                Back
              </button>
            )}
            <button
              onClick={currentStep === 3 ? handlePayment : handleNext}
              disabled={
                (currentStep === 1 && !canProceedToStep2()) || 
                (currentStep === 2 && !canProceedToStep3()) ||
                (currentStep === 3 && !paymentMethod) ||
                isProcessingPayment
              }
              className="flex-1 max-w-[366px] h-[48px] bg-[#0A6659] text-white rounded-[10px] font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessingPayment ? (
                <span className="flex items-center justify-center gap-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Processing...
                </span>
              ) : currentStep === 1 ? (
                'Next: Travel Details'
              ) : currentStep === 2 ? (
                'Next: Payment'
              ) : (
                `Pay ₹${totalAmount}`
              )}
            </button>
          </div>
        </div>
      )}

      {/* Finish Button - After Registration */}
      {registrationComplete && (
        <div className="fixed bottom-[74px] left-0 right-0 px-[18px] py-4 bg-white border-t border-[#ECEFF2]">
          <div className="flex justify-center">
            <button
              onClick={handleFinish}
              className="w-full max-w-[366px] h-[48px] bg-[#0A6659] text-white rounded-[10px] font-medium"
            >
              View My Bookings
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
