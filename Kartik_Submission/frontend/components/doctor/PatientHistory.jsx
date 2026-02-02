import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, StyleSheet } from 'react-native';
import { ArrowLeft, Activity, FileText, Sparkles, Heart, Thermometer, TrendingUp, Upload, FileCheck, Download } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function PatientHistory({ onNavigate }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['AI Summary', 'Vitals', 'Visits', 'Documents'];

  const vitals = [
    { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: Heart },
    { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: Activity },
    { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', icon: Thermometer },
    { label: 'Weight', value: '75', unit: 'kg', status: 'healthy', icon: TrendingUp },
  ];

  const StartTreatmentButton = () => (
    <TouchableOpacity
      onPress={() => onNavigate('treatment')}
      activeOpacity={0.9}
      className="shadow-xl shadow-[#0A6659]/30 mb-8 mt-4"
    >
      <LinearGradient
        colors={['#0A6659', '#0D8B7A', '#00D9FF']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        className="py-5 rounded-28 items-center justify-center overflow-hidden"
      >
        <View className="flex-row items-center">
          <Activity size={22} color="white" />
          <Text className="text-white font-bold text-lg ml-3">Start New Treatment</Text>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 0: // AI Summary
        return (
          <View>
            <View className="bg-white rounded-32 p-6 shadow-sm mb-6 border border-gray-100">
              <View className="flex-row items-center mb-6">
                <LinearGradient
                  colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                  className="w-12 h-12 rounded-2xl items-center justify-center mr-4 shadow-lg"
                >
                  <Sparkles size={24} color="white" />
                </LinearGradient>
                <View>
                  <Text className="text-[#2D3748] font-bold text-lg">AI Medical Summary</Text>
                  <Text className="text-[#718096] text-xs font-medium">Generated from history</Text>
                </View>
              </View>
              <Text className="text-[#4A5568] leading-6 mb-6 font-medium text-[15px]">
                Patient Rajesh Kumar, 45-year-old male, has been under regular care since Oct 2025. Medical history shows recurring viral infections with complete recovery. Current vitals are stable and within normal range.
              </Text>
              <View className="space-y-4 mb-8">
                {['Last visit: Regular checkup with normal vitals', 'No ongoing medications', 'Recommended: Annual health screening due'].map((note, i) => (
                  <View key={i} className="flex-row items-start bg-[#FAF8F3] p-4 rounded-2xl border border-gray-50">
                    <View className="w-2 h-2 bg-[#0A6659] rounded-full mt-2 mr-4" />
                    <Text className="text-[#4A5568] text-sm flex-1 font-semibold">{note}</Text>
                  </View>
                ))}
              </View>
              <TouchableOpacity className="bg-gray-50 border border-gray-100 py-4 rounded-24 items-center">
                <Text className="text-[#0A6659] font-bold text-sm">Regenerate Detailed Summary</Text>
              </TouchableOpacity>
            </View>
            <StartTreatmentButton />
          </View>
        );
      case 1: // Vitals
        return (
          <View>
            <Text className="text-[#2D3748] font-bold text-lg mb-4 ml-1">Latest Vitals</Text>
            <View className="flex-row flex-wrap justify-between">
              {vitals.map((v, i) => (
                <View key={i} className="w-[48%] bg-white rounded-28 p-5 shadow-sm mb-4 border border-gray-100">
                  <LinearGradient
                    colors={['#0A6659', '#0D8B7A']}
                    className="w-12 h-12 rounded-xl items-center justify-center mb-4 shadow-md"
                  >
                    <v.icon size={20} color="white" />
                  </LinearGradient>
                  <Text className="text-[#718096] text-[10px] uppercase font-bold tracking-wider">{v.label}</Text>
                  <Text className="text-[#2D3748] font-bold text-lg mt-1">{v.value} <Text className="text-[#A0AEC0] text-xs font-normal">{v.unit}</Text></Text>
                  <View className="bg-green-50 self-start px-3 py-1 rounded-lg mt-3">
                    <Text className="text-green-600 text-[10px] font-extrabold uppercase">{v.status}</Text>
                  </View>
                </View>
              ))}
            </View>
            <StartTreatmentButton />
          </View>
        );
      case 2: // Visits
        return (
          <View>
            <Text className="text-[#2D3748] font-bold text-lg mb-4 ml-1">Recent Visits</Text>
            {[
              { title: 'Regular Checkup', date: 'Dec 8, 2025 • 10:30 AM', status: 'Healthy', fee: '₹500' },
              { title: 'Fever & Cold', date: 'Nov 15, 2025 • 02:15 PM', status: 'Viral Fever', fee: '₹800' }
            ].map((visit, i) => (
              <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 border border-gray-100">
                <View className="flex-row items-center justify-between mb-5">
                  <View>
                    <Text className="text-[#2D3748] font-bold text-[17px]">{visit.title}</Text>
                    <Text className="text-[#718096] text-xs font-medium mt-1">{visit.date}</Text>
                  </View>
                  <TouchableOpacity className="w-11 h-11 bg-emerald-50 rounded-2xl items-center justify-center border border-emerald-100">
                    <Download size={20} color="#0A6659" />
                  </TouchableOpacity>
                </View>
                <View className="pt-4 border-t border-gray-50 space-y-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-[#718096] text-xs font-semibold">Diagnosis</Text>
                    <View className="bg-green-50 px-3 py-1 rounded-lg">
                      <Text className="text-green-600 text-[10px] font-bold uppercase">{visit.status}</Text>
                    </View>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-[#718096] text-xs font-semibold">Doctor</Text>
                    <Text className="text-[#2D3748] text-xs font-bold">Dr. Rajesh Mehta</Text>
                  </View>
                  <View className="flex-row justify-between items-center">
                    <Text className="text-[#718096] text-xs font-semibold">Fee Paid</Text>
                    <Text className="text-[#0A6659] text-sm font-extrabold">{visit.fee}</Text>
                  </View>
                </View>
              </View>
            ))}
            <StartTreatmentButton />
          </View>
        );
      case 3: // Documents
        return (
          <View>
            <TouchableOpacity className="overflow-hidden rounded-24 mb-6 shadow-lg shadow-[#0A6659]/30">
              <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="py-4 items-center flex-row justify-center"
              >
                <Upload size={20} color="white" />
                <Text className="text-white font-bold ml-2">Upload New Document</Text>
              </LinearGradient>
            </TouchableOpacity>
            <Text className="text-[#2D3748] font-bold text-lg mb-4 ml-1">Patient Documents</Text>
            {[
              { name: 'Chest X-Ray', size: '2.4 MB', date: 'Nov 15, 2025', type: 'X-Ray', ext: 'JPG', icon: FileText, color: '#3B82F6' },
              { name: 'Blood Test Report', size: '1.8 MB', date: 'Oct 22, 2025', type: 'Lab Report', ext: 'PDF', icon: FileCheck, color: '#EF4444' }
            ].map((doc, i) => (
              <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 flex-row items-center border border-gray-100">
                <View style={{ backgroundColor: doc.color + '10' }} className="w-16 h-16 rounded-2xl items-center justify-center mr-4 border border-gray-50">
                  <doc.icon size={32} color={doc.color} />
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1 mr-2">
                      <Text className="text-[#2D3748] font-bold text-[15px] mb-1">{doc.name}</Text>
                      <Text className="text-[#718096] text-[11px] font-medium">{doc.date} • {doc.size}</Text>
                    </View>
                    <TouchableOpacity className="w-9 h-9 bg-gray-50 rounded-xl items-center justify-center">
                      <Download size={18} color="#0A6659" />
                    </TouchableOpacity>
                  </View>
                  <View className="flex-row mt-3">
                    <View style={{ backgroundColor: doc.color + '10' }} className="px-3 py-1 rounded-lg mr-2 border border-blue-50">
                      <Text style={{ color: doc.color }} className="text-[10px] font-bold uppercase tracking-wide">{doc.type}</Text>
                    </View>
                    <View className="bg-gray-100 px-3 py-1 rounded-lg">
                      <Text className="text-[#718096] text-[10px] font-extrabold">{doc.ext}</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
            <StartTreatmentButton />
          </View>
        );
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 100 }}
        stickyHeaderIndices={[1]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Card / Header */}
        <View className="bg-white px-5 pt-12 pb-8 rounded-b-[40px] shadow-sm mb-4">
          <View className="flex-row items-center justify-between mb-8">
            <View className="flex-row items-center">
              <TouchableOpacity
                onPress={() => onNavigate('dashboard')}
                className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
              >
                <ArrowLeft size={20} color="#4A5568" />
              </TouchableOpacity>
              <Text className="text-[#2D3748] text-xl font-bold">Patient History</Text>
            </View>
            <TouchableOpacity className="w-11 h-11 bg-[#0A6659]/10 rounded-full items-center justify-center">
              <Download size={20} color="#0A6659" />
            </TouchableOpacity>
          </View>

          <View className="bg-[#FAF8F3] rounded-[32px] p-6 flex-row items-center border border-gray-100">
            <View className="relative">
              <Image
                source={{ uri: "https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop" }}
                className="w-20 h-20 rounded-2xl shadow-md border-2 border-white"
              />
              <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-sm" />
            </View>
            <View className="ml-5 flex-1">
              <View className="flex-row items-center">
                <Text className="text-[#2D3748] font-bold text-xl mr-2">Rajesh Kumar</Text>
              </View>
              <Text className="text-[#718096] text-sm font-medium mt-1">45 yrs • Male • O+</Text>
              <View className="bg-[#0A6659] self-start px-3 py-1.5 rounded-full mt-3 shadow-lg shadow-[#0A6659]/20">
                <Text className="text-white text-[10px] font-bold uppercase tracking-widest">PAT-ID: 7642</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Tabs - Sticky */}
        <View className="bg-[#FAF8F3] px-5 py-4 z-10">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
            {tabs.map((tab, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveTab(index)}
                activeOpacity={0.8}
                className={`px-6 py-3 rounded-20 mr-3 shadow-md ${index === activeTab ? 'bg-[#0A6659] shadow-[#0A6659]/30' : 'bg-white shadow-black/5 border border-gray-50'
                  }`}
              >
                <Text className={`text-sm font-bold ${index === activeTab ? 'text-white' : 'text-[#718096]'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Dynamic Content */}
        <View className="px-5">
          {renderTabContent()}
        </View>
      </ScrollView>
    </View>
  );
}
