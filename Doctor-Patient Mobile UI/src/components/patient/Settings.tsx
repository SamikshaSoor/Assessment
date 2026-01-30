import { ArrowLeft, Globe, Moon, Sun, Download, Trash2, ChevronRight, ToggleLeft, ToggleRight } from 'lucide-react';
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
              <p className="text-[#2D3748]">245 MB</p>
            </div>
            <div className="bg-gray-100 rounded-full h-2">
              <div className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-full h-2" style={{ width: '35%' }} />
            </div>
            <p className="text-[#A0AEC0] text-xs mt-2">700 MB available</p>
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
    </div>
  );
}