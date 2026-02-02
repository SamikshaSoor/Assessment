import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch, StyleSheet } from 'react-native';
import { ArrowLeft, Globe, Moon, Sun, Download, Trash2, ChevronRight, Calendar, Clock, Info, ShieldCheck, FileText } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function Settings({ onNavigate }) {
  const [settings, setSettings] = useState({
    darkMode: false,
    autoDownloadReports: true,
    language: 'English',
    dateFormat: 'DD/MM/YYYY',
    timeFormat: '12-hour'
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const SettingRow = ({ icon: Icon, label, subLabel, value, onPress, isToggle = false, toggleValue, onToggle, showBorder = true, iconColors = ['#0A6659', '#0D8B7A'] }) => (
    <TouchableOpacity
      activeOpacity={isToggle ? 1 : 0.7}
      onPress={!isToggle ? onPress : undefined}
      className={`flex-row items-center justify-between py-4 ${showBorder ? 'border-b border-gray-50' : ''}`}
    >
      <View className="flex-row items-center flex-1">
        <LinearGradient
          colors={iconColors}
          className="w-10 h-10 rounded-xl items-center justify-center mr-4"
        >
          <Icon size={18} color="white" />
        </LinearGradient>
        <View className="flex-1">
          <Text className="text-[#2D3748] font-bold text-[15px]">{label}</Text>
          {subLabel && <Text className="text-[#718096] text-[12px]">{subLabel}</Text>}
        </View>
      </View>
      {isToggle ? (
        <Switch
          value={toggleValue}
          onValueChange={onToggle}
          trackColor={{ false: '#E2E8F0', true: '#0A6659' }}
          thumbColor="white"
        />
      ) : (
        <View className="flex-row items-center">
          {value && <Text className="text-[#A0AEC0] text-sm mr-2">{value}</Text>}
          <ChevronRight size={18} color="#CBD5E0" />
        </View>
      )}
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-32 shadow-sm z-10">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Settings</Text>
            <Text className="text-[#718096] text-xs font-medium">Customize your app experience</Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Appearance Section */}
        <View className="mb-6">
          <Text className="text-[#718096] text-xs font-bold mb-3 ml-1 uppercase tracking-wider">Appearance</Text>
          <View className="bg-white rounded-32 px-5 py-2 shadow-sm border border-gray-100">
            <SettingRow
              icon={Moon}
              label="Dark Mode"
              subLabel="Use dark theme"
              isToggle={true}
              toggleValue={settings.darkMode}
              onToggle={() => toggleSetting('darkMode')}
              iconColors={['#6366F1', '#4F46E5']}
            />
            <SettingRow
              icon={Globe}
              label="Language"
              value={settings.language}
              showBorder={false}
              iconColors={['#3B82F6', '#2563EB']}
            />
          </View>
        </View>

        {/* Downloads Section */}
        <View className="mb-6">
          <Text className="text-[#718096] text-xs font-bold mb-3 ml-1 uppercase tracking-wider">Downloads</Text>
          <View className="bg-white rounded-32 px-5 py-2 shadow-sm border border-gray-100">
            <SettingRow
              icon={Download}
              label="Auto-Download Reports"
              subLabel="Save reports automatically"
              isToggle={true}
              toggleValue={settings.autoDownloadReports}
              onToggle={() => toggleSetting('autoDownloadReports')}
              showBorder={false}
              iconColors={['#10B981', '#059669']}
            />
          </View>
        </View>

        {/* Date & Time Format Section */}
        <View className="mb-6">
          <Text className="text-[#718096] text-xs font-bold mb-3 ml-1 uppercase tracking-wider">Date & Time Format</Text>
          <View className="bg-white rounded-32 px-5 py-2 shadow-sm border border-gray-100">
            <SettingRow
              icon={Calendar}
              label="Date Format"
              value={settings.dateFormat}
              iconColors={['#F59E0B', '#D97706']}
            />
            <SettingRow
              icon={Clock}
              label="Time Format"
              value={settings.timeFormat}
              showBorder={false}
              iconColors={['#8B5CF6', '#7C3AED']}
            />
          </View>
        </View>

        {/* Storage Section */}
        <View className="mb-6">
          <Text className="text-[#718096] text-xs font-bold mb-3 ml-1 uppercase tracking-wider">Storage</Text>
          <View className="bg-white rounded-32 p-6 shadow-sm border border-gray-100">
            <View className="mb-6">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-[#2D3748] font-bold text-[15px]">App Storage Used</Text>
                <Text className="text-[#0A6659] font-bold text-[15px]">245 MB</Text>
              </View>
              <View className="bg-gray-100 h-2.5 rounded-full overflow-hidden">
                <LinearGradient
                  colors={['#0A6659', '#00D9FF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={{ width: '35%', height: '100%' }}
                />
              </View>
              <View className="flex-row justify-between mt-2">
                <Text className="text-[#A0AEC0] text-[10px] font-bold">700 MB AVAILABLE</Text>
                <Text className="text-[#A0AEC0] text-[10px] font-bold">TOTAL 1 GB</Text>
              </View>
            </View>
            <TouchableOpacity className="w-full py-4 bg-red-50 rounded-2xl flex-row items-center justify-center">
              <Trash2 size={18} color="#EF4444" />
              <Text className="text-[#EF4444] font-bold ml-2">Clear Cache</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View className="mb-10">
          <Text className="text-[#718096] text-xs font-bold mb-3 ml-1 uppercase tracking-wider">About</Text>
          <View className="bg-white rounded-32 px-5 py-2 shadow-sm border border-gray-100">
            <SettingRow
              icon={Info}
              label="App Version"
              value="2.5.1"
              iconColors={['#94A3B8', '#64748B']}
            />
            <SettingRow
              icon={Info}
              label="Build Number"
              value="251"
              iconColors={['#94A3B8', '#64748B']}
            />
            <SettingRow
              icon={FileText}
              label="Terms of Service"
              iconColors={['#94A3B8', '#64748B']}
            />
            <SettingRow
              icon={ShieldCheck}
              label="Privacy Policy"
              showBorder={false}
              iconColors={['#94A3B8', '#64748B']}
            />
          </View>
        </View>

        {/* Footer Credit */}
        <View className="items-center mb-10">
          <Text className="text-[#CBD5E0] text-[10px] uppercase font-bold tracking-[3px]">Zenith Health • Made with Love</Text>
        </View>
      </ScrollView>
    </View>
  );
}
