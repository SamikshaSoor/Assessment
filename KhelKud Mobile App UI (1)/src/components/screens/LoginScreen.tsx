import { useState, useEffect } from 'react';
import { User, Lock, Phone, Eye, EyeOff, ChevronRight } from 'lucide-react';
import { Button } from '../ui/button';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '../ui/input-otp';
import { toast } from 'sonner@2.0.3';

interface LoginScreenProps {
  navigate: (screen: string) => void;
  onLogin: (userType: 'user' | 'admin', userData: any) => void;
}

export default function LoginScreen({ navigate, onLogin }: LoginScreenProps) {
  const [loginType, setLoginType] = useState<'user' | 'admin'>('user');
  
  // User Login State (previously Member)
  const [mobileNumber, setMobileNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [timer, setTimer] = useState(120); // 2 minutes in seconds
  const [canResend, setCanResend] = useState(false);
  
  // Admin Login State (previously Employee)
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Mock data
  const mockUsers = [
    { id: 'user001', name: 'Gaurav Kumar', mobile: '9876543210' },
    { id: 'user002', name: 'Priya Sharma', mobile: '9876543211' },
    { id: 'user003', name: 'Rahul Verma', mobile: '9876543212' },
  ];

  const mockAdmins = [
    { 
      id: 'admin001', 
      name: 'Rajesh Sharma', 
      username: 'rajesh.sharma',
      password: 'admin@123',
      facility_id: 'facility_001',
      facility_name: 'Dharampeth',
      role: 'admin',
      status: 'active',
      permissions: ['all'] // Full CRUD permissions
    },
    { 
      id: 'admin002', 
      name: 'Priya Singh', 
      username: 'priya.singh',
      password: 'admin@456',
      facility_id: 'facility_002',
      facility_name: 'Manish Nagar',
      role: 'admin',
      status: 'active',
      permissions: ['all'] // Full CRUD permissions
    },
    { 
      id: 'admin003', 
      name: 'Amit Patel', 
      username: 'amit.patel',
      password: 'admin@789',
      facility_id: 'facility_003',
      facility_name: 'Mankapur',
      role: 'admin',
      status: 'active',
      permissions: ['all'] // Full CRUD permissions
    },
  ];

  // OTP Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (otpSent && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => {
          if (prev <= 1) {
            setCanResend(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [otpSent, timer]);

  // Format timer display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Handle Send OTP
  const handleSendOTP = () => {
    // Validate mobile number
    const cleanMobile = mobileNumber.replace(/\s/g, '');
    if (cleanMobile.length !== 10 || !/^\d+$/.test(cleanMobile)) {
      toast.error('Please enter a valid 10-digit mobile number');
      return;
    }

    // Check if mobile exists in users database
    const user = mockUsers.find(m => m.mobile === cleanMobile);
    if (!user) {
      toast.error('Mobile number not registered. Please contact support.');
      return;
    }

    // Simulate OTP sending
    setOtpSent(true);
    setTimer(120);
    setCanResend(false);
    toast.success('OTP sent to your mobile number');
    console.log('Mock OTP: 123456'); // In production, this would be sent via SMS
  };

  // Handle Resend OTP
  const handleResendOTP = () => {
    if (!canResend) return;
    
    setTimer(120);
    setCanResend(false);
    setOtp('');
    toast.success('OTP resent successfully');
    console.log('Mock OTP: 123456');
  };

  // Handle User Login (previously Member Login)
  const handleUserLogin = () => {
    if (!otpSent) {
      toast.error('Please send OTP first');
      return;
    }

    if (otp.length !== 6) {
      toast.error('Please enter complete 6-digit OTP');
      return;
    }

    // Validate OTP (mock validation - in production, verify with backend)
    if (otp !== '123456') {
      toast.error('Invalid OTP. Please try again.');
      return;
    }

    // Find user
    const cleanMobile = mobileNumber.replace(/\s/g, '');
    const user = mockUsers.find(m => m.mobile === cleanMobile);
    
    if (!user) {
      toast.error('User not found');
      return;
    }

    // Successful login
    const loginData = {
      token: `user_token_${user.id}_${Date.now()}`,
      user_type: 'user',
      user_id: user.id,
      name: user.name,
      mobile: user.mobile,
      isUser: true
    };

    onLogin('user', loginData);
    toast.success(`Welcome back, ${user.name}!`);
    navigate('home');
  };

  // Handle Admin Login (previously Employee Login)
  const handleAdminLogin = () => {
    // Validation
    if (!username.trim()) {
      toast.error('Please enter username');
      return;
    }
    if (!password.trim()) {
      toast.error('Please enter password');
      return;
    }

    // Find admin
    const admin = mockAdmins.find(
      adm => adm.username === username.trim() && adm.password === password
    );

    if (!admin) {
      toast.error('Invalid username or password');
      return;
    }

    if (admin.status !== 'active') {
      toast.error('Your account is inactive. Please contact support.');
      return;
    }

    // Successful login
    const loginData = {
      token: `admin_token_${admin.id}_${Date.now()}`,
      user_type: 'admin',
      admin_id: admin.id,
      assigned_facility_id: admin.facility_id,
      name: admin.name,
      username: admin.username,
      facility_name: admin.facility_name,
      role: admin.role,
      permissions: admin.permissions
    };

    onLogin('admin', loginData);
    toast.success(`Welcome back, ${admin.name}!`);
    navigate('admin-dashboard');
  };

  // Handle Quick Login for Development
  const handleQuickLogin = () => {
    const defaultAdmin = mockAdmins[0]; // Use first admin (Rajesh Sharma)
    
    const loginData = {
      token: `admin_token_${defaultAdmin.id}_${Date.now()}`,
      user_type: 'admin',
      admin_id: defaultAdmin.id,
      assigned_facility_id: defaultAdmin.facility_id,
      name: defaultAdmin.name,
      username: defaultAdmin.username,
      facility_name: defaultAdmin.facility_name,
      role: defaultAdmin.role,
      permissions: defaultAdmin.permissions
    };

    onLogin('admin', loginData);
    toast.success(`🚀 Dev Mode: Logged in as ${defaultAdmin.name}`);
    navigate('admin-dashboard');
  };

  // Handle tab change
  const handleTabChange = (type: 'user' | 'admin') => {
    setLoginType(type);
    // Reset all fields
    setMobileNumber('');
    setOtp('');
    setOtpSent(false);
    setTimer(120);
    setCanResend(false);
    setUsername('');
    setPassword('');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="min-h-full flex flex-col px-[20px] py-[30px]">
        {/* Logo & Branding */}
        <div className="text-center mb-8">
          <div className="w-[80px] h-[80px] mx-auto mb-4 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-[20px] flex items-center justify-center shadow-lg">
            <div className="text-white">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </div>
          </div>
          <h1 className="text-[#043932] mb-2">KhelKud</h1>
          <p className="text-[#718096] text-[14px]">Sports Booking & Event Management</p>
        </div>

        {/* Login Type Toggle */}
        <div className="bg-white rounded-[16px] p-[6px] mb-6 flex gap-[6px] border border-[#ECEFF2] shadow-sm">
          <button
            onClick={() => handleTabChange('user')}
            className={`flex-1 py-3 px-4 rounded-[12px] font-medium transition-all duration-200 ${
              loginType === 'user'
                ? 'bg-[#0A8F58] text-white shadow-md'
                : 'text-[#718096] hover:bg-[#F5F6F8]'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <User className="w-[18px] h-[18px]" />
              <span className="text-[14px]">User</span>
            </div>
          </button>
          <button
            onClick={() => handleTabChange('admin')}
            className={`flex-1 py-3 px-4 rounded-[12px] font-medium transition-all duration-200 ${
              loginType === 'admin'
                ? 'bg-[#0A8F58] text-white shadow-md'
                : 'text-[#718096] hover:bg-[#F5F6F8]'
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Lock className="w-[18px] h-[18px]" />
              <span className="text-[14px]">Admin</span>
            </div>
          </button>
        </div>

        {/* USER LOGIN FORM */}
        {loginType === 'user' && (
          <div className="bg-white rounded-[16px] p-6 border border-[#ECEFF2] shadow-sm">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-[32px] h-[32px] bg-[#E8F5F1] rounded-full flex items-center justify-center">
                  <Phone className="w-[16px] h-[16px] text-[#0A8F58]" />
                </div>
                <h3 className="text-[#39434F] font-semibold">User Login</h3>
              </div>
              <p className="text-[#718096] text-[13px]">
                Enter your mobile number to receive OTP
              </p>
            </div>

            {/* Mobile Number Input */}
            <div className="mb-4">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Mobile Number
              </label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                  <Phone className="w-4 h-4 text-[#718096]" />
                  <span className="text-[#718096] text-[14px]">+91</span>
                </div>
                <input
                  type="tel"
                  value={mobileNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    if (value.length <= 10) setMobileNumber(value);
                  }}
                  placeholder="Enter 10-digit mobile number"
                  disabled={otpSent}
                  className="w-full pl-[72px] pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-2 focus:ring-[#E8F5F1] disabled:bg-[#F5F6F8] disabled:cursor-not-allowed"
                  maxLength={10}
                />
              </div>
              <p className="text-[#718096] text-[11px] mt-1">
                Demo: 9876543210
              </p>
            </div>

            {/* Send OTP / Change Number Button */}
            {!otpSent ? (
              <button
                onClick={handleSendOTP}
                className="w-full py-3 bg-[#0A8F58] text-white rounded-[10px] font-semibold hover:bg-[#086650] transition-all shadow-sm active:scale-[0.98]"
              >
                Send OTP
              </button>
            ) : (
              <>
                {/* OTP Input */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-[#39434F] text-[13px] font-medium">
                      Enter OTP
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-[#0A8F58] rounded-full animate-pulse" />
                      <span className="text-[#0A8F58] text-[12px] font-medium">
                        {formatTime(timer)}
                      </span>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <InputOTP
                      maxLength={6}
                      value={otp}
                      onChange={(value) => setOtp(value)}
                    >
                      <InputOTPGroup>
                        <InputOTPSlot index={0} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                        <InputOTPSlot index={1} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                        <InputOTPSlot index={2} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                        <InputOTPSlot index={3} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                        <InputOTPSlot index={4} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                        <InputOTPSlot index={5} className="w-[48px] h-[52px] text-[18px] border-[#ECEFF2] focus:border-[#0A8F58]" />
                      </InputOTPGroup>
                    </InputOTP>
                  </div>
                  <p className="text-[#718096] text-[11px] text-center mt-2">
                    Demo OTP: 123456
                  </p>
                </div>

                {/* Verify OTP Button */}
                <button
                  onClick={handleUserLogin}
                  disabled={otp.length !== 6}
                  className="w-full py-3 bg-[#0A8F58] text-white rounded-[10px] font-semibold hover:bg-[#086650] transition-all shadow-sm active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100 mb-3"
                >
                  Verify & Login
                </button>

                {/* Resend OTP / Change Number */}
                <div className="flex items-center justify-between">
                  <button
                    onClick={handleResendOTP}
                    disabled={!canResend}
                    className={`text-[13px] font-medium ${
                      canResend
                        ? 'text-[#0A8F58] hover:underline'
                        : 'text-[#CBD5E0] cursor-not-allowed'
                    }`}
                  >
                    Resend OTP
                  </button>
                  <button
                    onClick={() => {
                      setOtpSent(false);
                      setOtp('');
                      setMobileNumber('');
                      setTimer(120);
                      setCanResend(false);
                    }}
                    className="text-[13px] font-medium text-[#718096] hover:text-[#0A8F58] transition-colors"
                  >
                    Change Number
                  </button>
                </div>
              </>
            )}

            {/* Info Box */}
            <div className="mt-6 p-4 bg-[#EFF6FF] rounded-[10px] border border-[#BFDBFE]">
              <div className="flex gap-3">
                <div className="w-[20px] h-[20px] bg-[#1E90FF] rounded-full flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <path d="M12 16v-4M12 8h.01" />
                  </svg>
                </div>
                <div>
                  <p className="text-[#1E40AF] text-[12px] font-medium mb-1">
                    OTP Valid for 2 Minutes
                  </p>
                  <p className="text-[#1E40AF] text-[11px] leading-relaxed">
                    Please enter the 6-digit OTP sent to your registered mobile number. Do not share OTP with anyone.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ADMIN LOGIN FORM */}
        {loginType === 'admin' && (
          <div className="bg-white rounded-[16px] p-6 border border-[#ECEFF2] shadow-sm">
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-[32px] h-[32px] bg-[#E8F5F1] rounded-full flex items-center justify-center">
                  <Lock className="w-[16px] h-[16px] text-[#0A8F58]" />
                </div>
                <h3 className="text-[#39434F] font-semibold">Admin Login</h3>
              </div>
              <p className="text-[#718096] text-[13px]">
                Use your admin credentials to login
              </p>
            </div>

            {/* Username Input */}
            <div className="mb-4">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Username
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter your username"
                  className="w-full pl-10 pr-4 py-3 border border-[#ECEFF2] rounded-[10px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-2 focus:ring-[#E8F5F1]"
                  autoComplete="username"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="mb-6">
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full pl-10 pr-12 py-3 border border-[#ECEFF2] rounded-[10px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-2 focus:ring-[#E8F5F1]"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#718096] hover:text-[#39434F] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Login Button */}
            <button
              onClick={handleAdminLogin}
              className="w-full py-3 bg-[#0A8F58] text-white rounded-[10px] font-semibold hover:bg-[#086650] transition-all shadow-sm active:scale-[0.98] mb-4"
            >
              Login to Dashboard
            </button>

            {/* Quick Login Button for Development */}
            <button
              onClick={handleQuickLogin}
              className="w-full py-3 bg-[#FF8A00] text-white rounded-[10px] font-semibold hover:bg-[#FF6300] transition-all shadow-sm active:scale-[0.98] mb-4"
            >
              Quick Login (Dev Mode)
            </button>

            {/* Demo Credentials */}
            <div className="p-4 bg-[#FFF7ED] rounded-[10px] border border-[#FDBA74]">
              <div className="flex gap-3">
                <div className="w-[20px] h-[20px] bg-[#FF8A00] rounded-full flex items-center justify-center flex-shrink-0 mt-[2px]">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3">
                    <circle cx="12" cy="12" r="10" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-[#92400E] text-[11px] font-medium mb-2">
                    Demo Credentials
                  </p>
                  <div className="space-y-1">
                    <p className="text-[#92400E] text-[10px] font-mono">
                      Username: <span className="font-semibold">rajesh.sharma</span>
                    </p>
                    <p className="text-[#92400E] text-[10px] font-mono">
                      Password: <span className="font-semibold">admin@123</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Notice */}
            <div className="mt-4 p-3 bg-[#F5F6F8] rounded-[8px] border border-[#ECEFF2]">
              <p className="text-[#718096] text-[11px] text-center">
                🔒 Your session is secured with encryption
              </p>
            </div>
          </div>
        )}

        {/* Help & Support */}
        <div className="mt-6 text-center">
          <p className="text-[#718096] text-[12px] mb-2">
            Need help?
          </p>
          <button className="text-[#0A8F58] text-[13px] font-semibold hover:underline">
            Contact Support
          </button>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 text-center">
          <p className="text-[#CBD5E0] text-[11px]">
            © 2024 KhelKud. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}