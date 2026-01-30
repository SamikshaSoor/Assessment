import { ArrowLeft, Lock, Eye, EyeOff, Shield, Smartphone, Key, ToggleLeft, ToggleRight, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface PrivacySecurityProps {
  onNavigate: (screen: string) => void;
}

export function PrivacySecurity({ onNavigate }: PrivacySecurityProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [settings, setSettings] = useState({
    twoFactorAuth: true,
    biometricLogin: true,
    shareDataWithDoctors: true,
    marketingEmails: false,
    pushNotifications: true,
    locationServices: false
  });

  const toggleSetting = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

  const securityOptions = [
    {
      id: 'changePassword',
      title: 'Change Password',
      description: 'Update your password regularly',
      icon: Key,
      color: 'from-blue-500 to-blue-600',
      action: true
    },
    {
      id: 'loginHistory',
      title: 'Login History',
      description: 'View recent login activity',
      icon: Smartphone,
      color: 'from-purple-500 to-purple-600',
      action: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">Privacy & Security</h2>
            <p className="text-[#718096] text-sm">Manage your account security</p>
          </div>
        </div>
      </div>

      <div className="px-5 py-6 space-y-6">
        {/* Security Status */}
        <div className="bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[24px] p-6 shadow-lg">
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <Shield size={28} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="text-white mb-2">Security Status</p>
              <p className="text-white/80 text-sm mb-3">Your account is well protected</p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 bg-white/20 rounded-full h-2">
                  <div className="bg-white rounded-full h-2" style={{ width: '85%' }} />
                </div>
                <span className="text-white text-sm">85%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Security Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Lock size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[#2D3748]">Two-Factor Authentication</p>
                  <p className="text-[#718096] text-sm">Extra security for your account</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting('twoFactorAuth')}
                className="ml-3"
              >
                {settings.twoFactorAuth ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                  <Smartphone size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[#2D3748]">Biometric Login</p>
                  <p className="text-[#718096] text-sm">Use fingerprint or face ID</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting('biometricLogin')}
                className="ml-3"
              >
                {settings.biometricLogin ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Password Management */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Password Management</h3>
          <div className="space-y-3">
            {securityOptions.map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-colors"
                >
                  <div className="flex items-center space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${option.color} rounded-xl flex items-center justify-center`}>
                      <Icon size={18} className="text-white" />
                    </div>
                    <div className="text-left">
                      <p className="text-[#2D3748]">{option.title}</p>
                      <p className="text-[#718096] text-sm">{option.description}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-[#CBD5E0]" />
                </button>
              );
            })}
          </div>
        </div>

        {/* Privacy Settings */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Privacy Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex-1">
                <p className="text-[#2D3748] mb-1">Share Data with Doctors</p>
                <p className="text-[#718096] text-sm">Allow doctors to view your health records</p>
              </div>
              <button
                onClick={() => toggleSetting('shareDataWithDoctors')}
                className="ml-3"
              >
                {settings.shareDataWithDoctors ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex-1">
                <p className="text-[#2D3748] mb-1">Marketing Emails</p>
                <p className="text-[#718096] text-sm">Receive promotional emails and offers</p>
              </div>
              <button
                onClick={() => toggleSetting('marketingEmails')}
                className="ml-3"
              >
                {settings.marketingEmails ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex-1">
                <p className="text-[#2D3748] mb-1">Push Notifications</p>
                <p className="text-[#718096] text-sm">Get notified about appointments</p>
              </div>
              <button
                onClick={() => toggleSetting('pushNotifications')}
                className="ml-3"
              >
                {settings.pushNotifications ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>

            <div className="flex items-center justify-between py-3">
              <div className="flex-1">
                <p className="text-[#2D3748] mb-1">Location Services</p>
                <p className="text-[#718096] text-sm">Find nearby doctors and clinics</p>
              </div>
              <button
                onClick={() => toggleSetting('locationServices')}
                className="ml-3"
              >
                {settings.locationServices ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Data Management</h3>
          <div className="space-y-3">
            <button className="w-full py-4 bg-gray-50 text-[#2D3748] rounded-2xl hover:bg-gray-100 transition-colors">
              Download My Data
            </button>
            <button className="w-full py-4 bg-red-50 text-red-600 rounded-2xl hover:bg-red-100 transition-colors">
              Delete My Account
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
