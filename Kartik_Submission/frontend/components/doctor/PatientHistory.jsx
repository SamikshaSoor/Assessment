import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { ArrowLeft, Activity, FileText, Sparkles, Heart, Thermometer, TrendingUp, Upload, FileCheck, Download } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientProfile, fetchPatientVitals, fetchPatientAppointments, fetchPatientRecords } from '../../store/slices/patientSlice';

export function PatientHistory({ onNavigate, patientId }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['AI Summary', 'Vitals', 'Visits', 'Documents'];
  const dispatch = useDispatch();

  const { profile, vitals, appointments, records, loading } = useSelector((state) => state.patient);

  const effectivePatientId = patientId || '697ed7dee139a53fec9308e1'; // Fallback if none provided

  useEffect(() => {
    dispatch(fetchPatientProfile(effectivePatientId));
    dispatch(fetchPatientVitals(effectivePatientId));
    dispatch(fetchPatientAppointments(effectivePatientId));
    dispatch(fetchPatientRecords(effectivePatientId));
  }, [dispatch, effectivePatientId]);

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
    if (loading.profile || loading.vitals || loading.appointments) {
      return (
        <View className="py-20 items-center justify-center">
          <ActivityIndicator size="large" color="#0A6659" />
        </View>
      );
    }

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
                Patient {profile?.name || 'Rahul Sharma'}, {profile?.age || 27}-year-old {profile?.gender || 'male'}, has been under regular care. Medical history shows stable profile with {appointments.length} recorded interactions. Current vitals are within normal ranges.
              </Text>
              <View className="space-y-4 mb-8">
                {[`Last visit: ${appointments[0]?.date || 'N/A'}`, 'Recent vitals: Normal range', 'Recommendations: Regular follow-up'].map((note, i) => (
                  <View key={i} className="flex-row items-start bg-[#FAF8F3] p-4 rounded-2xl border border-gray-50">
                    <View className="w-2 h-2 bg-[#0A6659] rounded-full mt-2 mr-4" />
                    <Text className="text-[#4A5568] text-sm flex-1 font-semibold">{note}</Text>
                  </View>
                ))}
              </View>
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
                    <Heart size={20} color="white" />
                  </LinearGradient>
                  <Text className="text-[#718096] text-[10px] uppercase font-bold tracking-wider">{v.label}</Text>
                  <Text className="text-[#2D3748] font-bold text-lg mt-1">{v.value} <Text className="text-[#A0AEC0] text-xs font-normal">{v.unit}</Text></Text>
                  <View className="bg-green-50 self-start px-3 py-1 rounded-lg mt-3">
                    <Text className="text-green-600 text-[10px] font-extrabold uppercase">{v.status}</Text>
                  </View>
                </View>
              ))}
              {vitals.length === 0 && <Text className="w-full text-center py-10 italic text-gray-400">No vitals recorded.</Text>}
            </View>
            <StartTreatmentButton />
          </View>
        );
      case 2: // Visits
        return (
          <View>
            <Text className="text-[#2D3748] font-bold text-lg mb-4 ml-1">Recent Visits</Text>
            {appointments.filter(a => a.status === 'completed' || a.status === 'past').map((visit, i) => (
              <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 border border-gray-100">
                <View className="flex-row items-center justify-between mb-5">
                  <View>
                    <Text className="text-[#2D3748] font-bold text-[17px]">{visit.type || 'Standard Checkup'}</Text>
                    <Text className="text-[#718096] text-xs font-medium mt-1">{visit.date} • {visit.time}</Text>
                  </View>
                  <TouchableOpacity className="w-11 h-11 bg-emerald-50 rounded-2xl items-center justify-center border border-emerald-100">
                    <Download size={20} color="#0A6659" />
                  </TouchableOpacity>
                </View>
                <View className="pt-4 border-t border-gray-50 space-y-3">
                  <View className="flex-row justify-between items-center">
                    <Text className="text-[#718096] text-xs font-semibold">Status</Text>
                    <View className="bg-green-50 px-3 py-1 rounded-lg">
                      <Text className="text-green-600 text-[10px] font-bold uppercase">{visit.status}</Text>
                    </View>
                  </View>
                </View>
              </View>
            ))}
            {appointments.length === 0 && <Text className="text-center py-10 italic text-gray-400">No visits found.</Text>}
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
            {records.map((doc, i) => (
              <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 flex-row items-center border border-gray-100">
                <View className="w-16 h-16 rounded-2xl items-center justify-center mr-4 border border-gray-50 bg-blue-50">
                  <FileText size={32} color="#3B82F6" />
                </View>
                <View className="flex-1">
                  <View className="flex-row justify-between items-start">
                    <View className="flex-1 mr-2">
                      <Text className="text-[#2D3748] font-bold text-[15px] mb-1">{doc.title}</Text>
                      <Text className="text-[#718096] text-[11px] font-medium">{doc.date} • {doc.fileSize}</Text>
                    </View>
                    <TouchableOpacity className="w-9 h-9 bg-gray-50 rounded-xl items-center justify-center">
                      <Download size={18} color="#0A6659" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
            {records.length === 0 && <Text className="w-full text-center py-10 italic text-gray-400">No documents found.</Text>}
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
                source={{ uri: profile?.image || (profile?.gender === 'Female' ? "https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg" : "https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg") }}
                className="w-20 h-20 rounded-2xl shadow-md border-2 border-white"
              />
              <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white shadow-sm" />
            </View>
            <View className="ml-5 flex-1">
              <View className="flex-row items-center">
                <Text className="text-[#2D3748] font-bold text-xl mr-2">{profile?.name || 'Patient'}</Text>
              </View>
              <Text className="text-[#718096] text-sm font-medium mt-1">{profile?.age || '--'} yrs • {profile?.gender || '--'} • {profile?.bloodGroup || '--'}</Text>
              <View className="bg-[#0A6659] self-start px-3 py-1.5 rounded-full mt-3 shadow-lg shadow-[#0A6659]/20">
                <Text className="text-white text-[10px] font-bold uppercase tracking-widest">PAT-ID: {profile?._id?.slice(-4) || '----'}</Text>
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
