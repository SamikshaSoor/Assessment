import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, Platform } from 'react-native';
import { ArrowLeft, Globe, Moon, Sun, Download, Trash2, ChevronRight, Clock, Users, Calendar, Smartphone, Info, ShieldCheck, FileText, CalendarDays } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function Settings({ onNavigate }) {
  const [settings, setSettings] = useState({
    darkMode: false,
    autoDownloadReports: true,
    language: 'English',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12-hour'
  });

  const [appointmentSettings, setAppointmentSettings] = useState({
    slotDuration: 30,
    patientsPerSlot: 1
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const SettingRow = ({ icon: Icon, title, subtitle, value, onPress, isSwitch, switchValue, onSwitchChange, iconBg = 'bg-gray-50', iconColor = '#4A5568' }) => (
    <TouchableOpacity
      onPress={onPress}
      disabled={isSwitch}
      activeOpacity={0.7}
      className="flex-row items-center justify-between py-4 border-b border-gray-50/50"
    >
      <View className="flex-row items-center flex-1">
        <View className={`w-12 h-12 ${iconBg} rounded-[18px] items-center justify-center mr-4`}>
          <Icon size={20} color={iconColor} />
        </View>
        <View className="flex-1">
          <Text className="text-[#2D3748] font-bold text-[15px]">{title}</Text>
          {subtitle && <Text className="text-[#A0AEC0] text-xs font-medium mt-0.5">{subtitle}</Text>}
        </View>
      </View>

      {isSwitch ? (
        <Switch
          value={switchValue}
          onValueChange={onSwitchChange}
          trackColor={{ false: '#E2E8F0', true: '#0A6659' }}
          thumbColor="white"
          ios_backgroundColor="#E2E8F0"
          style={{ transform: [{ scaleX: 0.8 }, { scaleY: 0.8 }] }}
        />
      ) : (
        <View className="flex-row items-center">
          {value && <Text className="text-[#0A6659] font-bold text-sm mr-2">{value}</Text>}
          <ChevronRight size={18} color="#CBD5E0" />
        </View>
      )}
    </TouchableOpacity>
  );

  const SectionHeader = ({ title, subtitle }) => (
    <View className="mb-4 mt-6">
      <Text className="text-[#2D3748] font-black text-lg tracking-tight uppercase">{title}</Text>
      {subtitle && <Text className="text-[#718096] text-xs font-medium mt-1">{subtitle}</Text>}
    </View>
  );

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Settings</Text>
            <Text className="text-[#718096] text-xs font-medium">Preferences & Configuration</Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 10, paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Appointment Slot Settings */}
        <SectionHeader title="Appointment Slot Settings" subtitle="Manage your scheduling preferences" />
        <View className="bg-white rounded-[32px] px-6 py-2 shadow-sm border border-gray-50 mb-4">
          <SettingRow
            icon={Clock}
            title="Slot Duration"
            subtitle="Time per appointment"
            value={`${appointmentSettings.slotDuration} min`}
            iconBg="bg-blue-50"
            iconColor="#3B82F6"
          />
          <SettingRow
            icon={Users}
            title="Patients Per Slot"
            subtitle="Max bookings per slot"
            value={`${appointmentSettings.patientsPerSlot} patient`}
            iconBg="bg-purple-50"
            iconColor="#9333EA"
          />
          <View className="py-4 bg-[#FAF8F3] rounded-24 px-4 my-2 border border-gray-50">
            <Text className="text-[#718096] text-xs font-bold leading-5">
              Current Configuration: Each {appointmentSettings.slotDuration}-minute slot can accommodate {appointmentSettings.patientsPerSlot} patient.
            </Text>
          </View>
        </View>

        {/* Appearance */}
        <SectionHeader title="Appearance" />
        <View className="bg-white rounded-[32px] px-6 py-2 shadow-sm border border-gray-50 mb-4">
          <SettingRow
            icon={Moon}
            title="Dark Mode"
            subtitle="Use dark theme"
            isSwitch={true}
            switchValue={settings.darkMode}
            onSwitchChange={() => toggleSetting('darkMode')}
            iconBg="bg-indigo-50"
            iconColor="#4F46E5"
          />
          <SettingRow
            icon={Globe}
            title="Language"
            value={settings.language}
            iconBg="bg-teal-50"
            iconColor="#0D9488"
          />
        </View>

        {/* Downloads */}
        <SectionHeader title="Downloads" />
        <View className="bg-white rounded-[32px] px-6 py-2 shadow-sm border border-gray-50 mb-4">
          <SettingRow
            icon={Download}
            title="Auto-Download Reports"
            subtitle="Save reports automatically"
            isSwitch={true}
            switchValue={settings.autoDownloadReports}
            onSwitchChange={() => toggleSetting('autoDownloadReports')}
            iconBg="bg-emerald-50"
            iconColor="#059669"
          />
        </View>

        {/* Date & Time Format */}
        <SectionHeader title="Date & Time Format" />
        <View className="bg-white rounded-[32px] px-6 py-2 shadow-sm border border-gray-50 mb-4">
          <SettingRow
            icon={Calendar}
            title="Date Format"
            value={settings.dateFormat}
            iconBg="bg-orange-50"
            iconColor="#EA580C"
          />
          <SettingRow
            icon={Clock}
            title="Time Format"
            value={settings.timeFormat}
            iconBg="bg-rose-50"
            iconColor="#E11D48"
          />
        </View>

        {/* Storage */}
        <SectionHeader title="Storage" />
        <View className="bg-white rounded-[32px] px-6 py-6 shadow-sm border border-gray-50 mb-4">
          <View className="flex-row items-center mb-6">
            <View className="w-12 h-12 bg-amber-50 rounded-[18px] items-center justify-center mr-4">
              <Smartphone size={20} color="#D97706" />
            </View>
            <View className="flex-1">
              <Text className="text-[#2D3748] font-bold text-[15px]">App Storage Used</Text>
              <Text className="text-[#718096] text-xs font-semibold mt-1">512 MB</Text>
            </View>
            <Text className="text-amber-600 font-bold text-xs uppercase">500 MB available</Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            className="w-full bg-red-50 py-4 rounded-24 flex-row items-center justify-center border border-red-100"
          >
            <Trash2 size={18} color="#EF4444" />
            <Text className="text-[#EF4444] font-bold ml-2">Clear Cache</Text>
          </TouchableOpacity>
        </View>

        {/* About */}
        <SectionHeader title="About" />
        <View className="bg-white rounded-[32px] px-6 py-2 shadow-sm border border-gray-50 mb-10">
          <SettingRow
            icon={Info}
            title="App Version"
            value="2.5.1"
            iconBg="bg-slate-50"
            iconColor="#475569"
          />
          <SettingRow
            icon={CalendarDays}
            title="Build Number"
            value="251"
            iconBg="bg-slate-50"
            iconColor="#64748b"
          />
          <View className="flex-row items-center justify-center py-6 gap-6">
            <TouchableOpacity className="flex-row items-center">
              <ShieldCheck size={16} color="#0A6659" />
              <Text className="text-[#0A6659] font-bold text-xs ml-2">Terms of Service</Text>
            </TouchableOpacity>
            <View className="w-1.5 h-1.5 bg-gray-200 rounded-full" />
            <TouchableOpacity className="flex-row items-center">
              <FileText size={16} color="#0A6659" />
              <Text className="text-[#0A6659] font-bold text-xs ml-2">Privacy Policy</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
