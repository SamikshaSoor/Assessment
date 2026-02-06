import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, Settings, User, HelpCircle, LogOut, ChevronRight, Heart, Activity } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientProfile, fetchPatientAppointments, fetchPatientPrescriptions } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function PatientProfile({ onNavigate, onBack }) {
  const dispatch = useDispatch();
  const { profile, appointments, prescriptions, loading, error } = useSelector((state) => state.patient);

  useEffect(() => {
    dispatch(fetchPatientProfile(PATIENT_ID));
    dispatch(fetchPatientAppointments(PATIENT_ID));
    dispatch(fetchPatientPrescriptions(PATIENT_ID));
  }, [dispatch]);

  const menuItems = [
    { icon: User, label: 'Edit Profile', color: ['#0A6659', '#085448'], screen: 'edit-profile' },
    { icon: Activity, label: 'Medical History', color: ['#3B82F6', '#2563EB'], screen: 'medical-history' },
    { icon: Heart, label: 'My Health Records', color: ['#EF4444', '#DC2626'], screen: 'health-records' },
    { icon: HelpCircle, label: 'Help & Support', color: ['#FB923C', '#EA580C'], screen: 'help-support' },
    { icon: Settings, label: 'Settings', color: ['#0A6659', '#085448'], screen: 'settings' },
  ];

  if (loading.profile) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  const patientName = profile?.name || 'Patient';
  const patientImage = profile?.image || 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop';
  const patientAge = profile?.age || '--';
  const patientGender = profile?.gender || '--';
  const patientIdDisplay = profile?._id ? `ID: ${profile._id.slice(-8).toUpperCase()}` : 'ID: --';

  const consultationCount = appointments?.length || 0;
  const prescriptionCount = prescriptions?.length || 0;

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="bg-white px-5 pt-16 pb-8 rounded-b-40 shadow-sm items-center overflow-hidden">
          <View className="flex-row items-center justify-between w-full mb-8">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <Text className="text-[#2D3748] text-xl font-bold">My Profile</Text>
            <View className="w-11" />
          </View>

          {/* Profile Card */}
          <View className="items-center">
            <Image
              source={{ uri: patientImage }}
              className="w-28 h-28 rounded-28 border-4 border-gray-100 mb-4 overflow-hidden"
            />
            <Text className="text-[#2D3748] text-2xl font-bold mb-1">{patientName}</Text>
            <Text className="text-[#718096] text-sm mb-3">{patientGender} • {patientAge} years</Text>
            <View className="px-4 py-2 bg-gray-50 rounded-xl">
              <Text className="text-[#4A5568] text-sm font-bold">{patientIdDisplay}</Text>
            </View>
          </View>
        </View>

        {/* Health Summary Stats */}
        <View className="px-5 -mt-8">
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-24 p-6 shadow-xl flex-row justify-between overflow-hidden"
          >
            <View className="items-center flex-1">
              <Text className="text-white text-xl font-bold mb-1">{consultationCount}</Text>
              <Text className="text-white/80 text-xs text-center">Consultations</Text>
            </View>
            <View className="items-center flex-1 border-x border-white/20">
              <Text className="text-white text-xl font-bold mb-1">{prescriptionCount}</Text>
              <Text className="text-white/80 text-xs text-center">Prescriptions</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-white text-xl font-bold mb-1">85%</Text>
              <Text className="text-white/80 text-xs text-center">Health Score</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Menu Items */}
        <View className="px-5 pt-8 pb-6">
          <View className="space-y-4">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => onNavigate(item.screen)}
                className="bg-white rounded-full px-6 py-5 shadow-sm flex-row items-center justify-between mb-4 overflow-hidden"
              >
                <View className="flex-row items-center">
                  <LinearGradient
                    colors={item.color}
                    className="w-12 h-12 rounded-xl items-center justify-center mr-4"
                  >
                    <item.icon size={20} color="white" />
                  </LinearGradient>
                  <Text className="text-[#2D3748] font-bold text-base">{item.label}</Text>
                </View>
                <ChevronRight size={20} color="#CBD5E0" />
              </TouchableOpacity>
            ))}
          </View>

          {/* Logout */}
          <TouchableOpacity
            onPress={onBack}
            className="w-full mt-6 bg-red-50 rounded-full py-5 flex-row items-center justify-center shadow-sm overflow-hidden"
          >
            <LogOut size={20} color="#EF4444" />
            <Text className="text-[#EF4444] font-bold ml-3">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
