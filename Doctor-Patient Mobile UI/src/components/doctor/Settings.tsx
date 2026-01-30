import { ArrowLeft, Globe, Moon, Sun, Download, Trash2, ChevronRight, ToggleLeft, ToggleRight, Clock, Users } from 'lucide-react';
import { useState } from 'react';

interface SettingsProps {
  onNavigate: (screen: string) => void;
}

export function Settings({ onNavigate }: SettingsProps) {
  const [settings, setSettings] = useState({
    darkMode: false,
    autoDownloadReports: true,
    language: 'English',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12-hour'
  });

  const [appointmentSettings, setAppointmentSettings] = useState({
    slotDuration: 30, // in minutes
    patientsPerSlot: 1
  });

  const [showSlotDurationModal, setShowSlotDurationModal] = useState(false);
  const [showPatientsPerSlotModal, setShowPatientsPerSlotModal] = useState(false);

  const slotDurationOptions = [15, 20, 30, 45, 60, 90, 120];
  const patientsPerSlotOptions = [1, 2, 3, 4, 5];

  const toggleSetting = (key: string) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
  };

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
            <h2 className="text-[#2D3748]">Settings</h2>
            <p className="text-[#718096] text-sm">Customize your app experience</p>
          </div>
        </div>
      </div>

      <div className="px-5 py-6 space-y-6">
        {/* Appointment Slot Settings */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm border-2 border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] rounded-xl flex items-center justify-center">
              <Clock size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-[#2D3748]">Appointment Slot Settings</h3>
              <p className="text-[#718096] text-xs">Manage your scheduling preferences</p>
            </div>
          </div>

          <div className="space-y-3">
            {/* Slot Duration */}
            <button 
              onClick={() => setShowSlotDurationModal(true)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                    <Clock size={18} className="text-blue-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-[#2D3748] font-semibold">Slot Duration</p>
                    <p className="text-[#718096] text-sm">Time per appointment</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] px-4 py-2 rounded-xl">
                    <span className="text-white font-semibold">{appointmentSettings.slotDuration} min</span>
                  </div>
                  <ChevronRight size={18} className="text-[#CBD5E0]" />
                </div>
              </div>
            </button>

            {/* Patients Per Slot */}
            <button 
              onClick={() => setShowPatientsPerSlotModal(true)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                    <Users size={18} className="text-purple-600" />
                  </div>
                  <div className="text-left">
                    <p className="text-[#2D3748] font-semibold">Patients Per Slot</p>
                    <p className="text-[#718096] text-sm">Max bookings per slot</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-4 py-2 rounded-xl">
                    <span className="text-white font-semibold">{appointmentSettings.patientsPerSlot} {appointmentSettings.patientsPerSlot === 1 ? 'patient' : 'patients'}</span>
                  </div>
                  <ChevronRight size={18} className="text-[#CBD5E0]" />
                </div>
              </div>
            </button>

            {/* Info Card */}
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-4 border border-emerald-200">
              <div className="flex items-start space-x-3">
                <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Clock size={16} className="text-emerald-700" />
                </div>
                <div>
                  <p className="text-emerald-900 text-sm font-semibold mb-1">Current Configuration</p>
                  <p className="text-emerald-700 text-xs">
                    Each {appointmentSettings.slotDuration}-minute slot can accommodate {appointmentSettings.patientsPerSlot} {appointmentSettings.patientsPerSlot === 1 ? 'patient' : 'patients'}. 
                    {appointmentSettings.patientsPerSlot > 1 && ' Multiple patients will be scheduled at the same time.'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Appearance</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
                  {settings.darkMode ? (
                    <Moon size={18} className="text-white" />
                  ) : (
                    <Sun size={18} className="text-white" />
                  )}
                </div>
                <div>
                  <p className="text-[#2D3748]">Dark Mode</p>
                  <p className="text-[#718096] text-sm">Use dark theme</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting('darkMode')}
                className="ml-3"
              >
                {settings.darkMode ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>

            <button className="w-full flex items-center justify-between py-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center">
                  <Globe size={18} className="text-white" />
                </div>
                <div className="text-left">
                  <p className="text-[#2D3748]">Language</p>
                  <p className="text-[#718096] text-sm">{settings.language}</p>
                </div>
              </div>
              <ChevronRight size={20} className="text-[#CBD5E0]" />
            </button>
          </div>
        </div>

        {/* Downloads */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Downloads</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3">
              <div className="flex items-center space-x-3 flex-1">
                <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
                  <Download size={18} className="text-white" />
                </div>
                <div>
                  <p className="text-[#2D3748]">Auto-Download Reports</p>
                  <p className="text-[#718096] text-sm">Save reports automatically</p>
                </div>
              </div>
              <button
                onClick={() => toggleSetting('autoDownloadReports')}
                className="ml-3"
              >
                {settings.autoDownloadReports ? (
                  <ToggleRight size={40} className="text-[#0A6659]" />
                ) : (
                  <ToggleLeft size={40} className="text-gray-300" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Date & Time */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Date & Time Format</h3>
          <div className="space-y-3">
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="text-left">
                <p className="text-[#2D3748] mb-1">Date Format</p>
                <p className="text-[#718096] text-sm">{settings.dateFormat}</p>
              </div>
              <ChevronRight size={20} className="text-[#CBD5E0]" />
            </button>
            <button className="w-full flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
              <div className="text-left">
                <p className="text-[#2D3748] mb-1">Time Format</p>
                <p className="text-[#718096] text-sm">{settings.timeFormat}</p>
              </div>
              <ChevronRight size={20} className="text-[#CBD5E0]" />
            </button>
          </div>
        </div>

        {/* Storage */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">Storage</h3>
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-[#718096] text-sm">App Storage Used</p>
              <p className="text-[#2D3748]">512 MB</p>
            </div>
            <div className="bg-gray-100 rounded-full h-2">
              <div className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-full h-2" style={{ width: '50%' }} />
            </div>
            <p className="text-[#A0AEC0] text-xs mt-2">500 MB available</p>
          </div>
          <button className="w-full py-3 bg-gray-50 text-[#2D3748] rounded-2xl hover:bg-gray-100 transition-colors flex items-center justify-center space-x-2">
            <Trash2 size={18} />
            <span>Clear Cache</span>
          </button>
        </div>

        {/* App Info */}
        <div className="bg-white rounded-[24px] p-5 shadow-sm">
          <h3 className="text-[#2D3748] mb-4">About</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2">
              <p className="text-[#718096]">App Version</p>
              <p className="text-[#2D3748]">2.5.1</p>
            </div>
            <div className="flex items-center justify-between py-2">
              <p className="text-[#718096]">Build Number</p>
              <p className="text-[#2D3748]">251</p>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
            <button className="w-full py-3 bg-gray-50 text-[#2D3748] rounded-2xl hover:bg-gray-100 transition-colors">
              Terms of Service
            </button>
            <button className="w-full py-3 bg-gray-50 text-[#2D3748] rounded-2xl hover:bg-gray-100 transition-colors">
              Privacy Policy
            </button>
          </div>
        </div>
      </div>

      {/* Slot Duration Modal */}
      {showSlotDurationModal && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-white rounded-t-[32px] shadow-2xl animate-slide-up pb-safe max-h-[80vh] overflow-y-auto">
            <div className="px-5 pt-6 pb-4 border-b border-gray-100 sticky top-0 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748] font-bold">Select Slot Duration</h3>
                <button
                  onClick={() => setShowSlotDurationModal(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <ChevronRight size={18} className="text-[#4A5568] rotate-90" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Choose appointment duration</p>
            </div>

            <div className="px-5 py-6 space-y-3">
              {slotDurationOptions.map((duration) => (
                <button
                  key={duration}
                  onClick={() => {
                    setAppointmentSettings(prev => ({ ...prev, slotDuration: duration }));
                    setShowSlotDurationModal(false);
                  }}
                  className={`w-full p-5 rounded-2xl transition-all ${
                    appointmentSettings.slotDuration === duration
                      ? 'bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white shadow-lg scale-[1.02]'
                      : 'bg-white text-[#2D3748] border-2 border-gray-200 hover:border-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        appointmentSettings.slotDuration === duration
                          ? 'bg-white/20 backdrop-blur-sm'
                          : 'bg-blue-50'
                      }`}>
                        <Clock size={20} className={appointmentSettings.slotDuration === duration ? 'text-white' : 'text-blue-600'} />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">
                          {duration < 60 ? `${duration} minutes` : `${duration / 60} hour${duration > 60 ? 's' : ''}`}
                        </p>
                        <p className={`text-xs ${
                          appointmentSettings.slotDuration === duration ? 'text-white/80' : 'text-[#718096]'
                        }`}>
                          {duration <= 20 ? 'Quick consultation' : duration <= 45 ? 'Standard appointment' : 'Extended session'}
                        </p>
                      </div>
                    </div>
                    {appointmentSettings.slotDuration === duration && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-[#0A6659] rounded-full" />
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Patients Per Slot Modal */}
      {showPatientsPerSlotModal && (
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-end">
          <div className="w-full bg-white rounded-t-[32px] shadow-2xl animate-slide-up pb-safe">
            <div className="px-5 pt-6 pb-4 border-b border-gray-100">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-[#2D3748] font-bold">Patients Per Slot</h3>
                <button
                  onClick={() => setShowPatientsPerSlotModal(false)}
                  className="w-9 h-9 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                  <ChevronRight size={18} className="text-[#4A5568] rotate-90" />
                </button>
              </div>
              <p className="text-[#718096] text-sm">Set maximum patients per time slot</p>
            </div>

            <div className="px-5 py-6 space-y-3">
              {patientsPerSlotOptions.map((count) => (
                <button
                  key={count}
                  onClick={() => {
                    setAppointmentSettings(prev => ({ ...prev, patientsPerSlot: count }));
                    setShowPatientsPerSlotModal(false);
                  }}
                  className={`w-full p-5 rounded-2xl transition-all ${
                    appointmentSettings.patientsPerSlot === count
                      ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-purple-700 text-white shadow-lg scale-[1.02]'
                      : 'bg-white text-[#2D3748] border-2 border-gray-200 hover:border-purple-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        appointmentSettings.patientsPerSlot === count
                          ? 'bg-white/20 backdrop-blur-sm'
                          : 'bg-purple-50'
                      }`}>
                        <Users size={20} className={appointmentSettings.patientsPerSlot === count ? 'text-white' : 'text-purple-600'} />
                      </div>
                      <div className="text-left">
                        <p className="font-semibold">
                          {count} {count === 1 ? 'Patient' : 'Patients'}
                        </p>
                        <p className={`text-xs ${
                          appointmentSettings.patientsPerSlot === count ? 'text-white/80' : 'text-[#718096]'
                        }`}>
                          {count === 1 
                            ? 'One-on-one consultation' 
                            : count === 2 
                            ? 'Pair consultation' 
                            : `Group of ${count} patients`}
                        </p>
                      </div>
                    </div>
                    {appointmentSettings.patientsPerSlot === count && (
                      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center">
                        <div className="w-3 h-3 bg-purple-600 rounded-full" />
                      </div>
                    )}
                  </div>
                </button>
              ))}

              {/* Warning for multiple patients */}
              {appointmentSettings.patientsPerSlot > 1 && (
                <div className="bg-orange-50 rounded-2xl p-4 border-2 border-orange-200 mt-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-orange-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Users size={16} className="text-orange-700" />
                    </div>
                    <div>
                      <p className="text-orange-900 text-sm font-semibold mb-1">Group Appointments</p>
                      <p className="text-orange-700 text-xs">
                        Multiple patients will be booked for the same time slot. Make sure you can handle concurrent appointments.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}