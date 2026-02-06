import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, ActivityIndicator } from 'react-native';
import { Search, Bell, ChevronRight, Clock, Phone, IndianRupee } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorDashboard } from '../../store/slices/doctorSlice';

// Hardcoded ID for Dr. Rajesh Mehta
const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function DoctorDashboard({ onNavigate, navigateToHistory }) {
  const [isAvailable, setIsAvailable] = useState(true);
  const dispatch = useDispatch();
  const { dashboard, loading, error } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(fetchDoctorDashboard(DOCTOR_ID));
  }, [dispatch]);

  if (loading.dashboard) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <Text className="text-red-500 text-lg">Failed to load dashboard.</Text>
        <TouchableOpacity onPress={() => dispatch(fetchDoctorDashboard(DOCTOR_ID))} className="mt-4 bg-[#0A6659] px-6 py-2 rounded-full">
          <Text className="text-white">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const doctorName = dashboard?.doctorName || 'Dr. Mehta';
  const doctorImage = dashboard?.doctorImage || 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop';
  const checkedInPatients = dashboard?.checkedInPatients || [];
  const upcomingAppointment = dashboard?.upcomingAppointment;
  const paymentData = dashboard?.earningsChart || [];

  // Calculate total earnings from the chart data
  const totalEarned = paymentData.reduce((sum, item) => sum + item.amount, 0);
  const maxAmount = paymentData.length > 0 ? Math.max(...paymentData.map(d => d.amount)) : 100;

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="px-5 pt-10 pb-6">
          <View className="flex-row items-center justify-between mb-8">
            <View className="flex-row items-center">
              <TouchableOpacity onPress={() => onNavigate('profile')} className="mr-3">
                <Image
                  source={{ uri: doctorImage }}
                  className="w-11 h-11 rounded-full border border-gray-200"
                />
              </TouchableOpacity>
              <View>
                <Text className="text-[#2D3748] text-[24px] font-bold">Hello, {doctorName.split(' ')[0]}!</Text>
                <Text className="text-[#718096] text-sm">Have a great day at work</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => onNavigate('notifications')}
              className="w-11 h-11 bg-white rounded-full items-center justify-center shadow-sm"
            >
              <Bell size={20} color="#4A5568" />
            </TouchableOpacity>
          </View>

          {/* Search Bar */}
          <View className="relative">
            <View className="absolute left-4 top-1/2 -mt-2.5 z-10">
              <Search size={20} color="#A0AEC0" />
            </View>
            <TextInput
              placeholder="Search Patient"
              placeholderTextColor="#A0AEC0"
              className="w-full bg-white rounded-2xl pl-12 pr-4 py-4 text-[#2D3748] shadow-sm overflow-hidden"
            />
          </View>

          {/* Availability Toggle */}
          <View className="mt-4 bg-white rounded-32 p-6 shadow-sm border border-gray-50 overflow-hidden">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <View className="flex-row items-center mb-1">
                  <View className={`w-2 h-2 rounded-full mr-2 ${isAvailable ? 'bg-green-500' : 'bg-red-500'}`} />
                  <Text className="text-[#2D3748] font-bold text-[16px]">Availability Status</Text>
                </View>
                <Text className="text-[#718096] text-xs font-medium">
                  {isAvailable
                    ? 'You are active & visible to patients'
                    : 'Hidden from new bookings'}
                </Text>
              </View>
              <TouchableOpacity
                onPress={() => setIsAvailable(!isAvailable)}
                activeOpacity={0.9}
                className="ml-4"
              >
                <View
                  className={`w-16 h-9 rounded-full px-1 justify-center ${isAvailable ? 'bg-[#0A6659]' : 'bg-[#E2E8F0]'}`}
                >
                  <View
                    className={`w-7 h-7 bg-white rounded-full shadow-xl ${isAvailable ? 'self-end' : 'self-start'}`}
                  />
                </View>
              </TouchableOpacity>
            </View>
            {!isAvailable && (
              <View className="mt-4 pt-4 border-t border-gray-50">
                <View className="flex-row items-center bg-red-50 px-4 py-3 rounded-2xl">
                  <View className="w-2 h-2 bg-red-500 rounded-full mr-3" />
                  <Text className="text-red-700 text-[11px] font-bold flex-1">Patients cannot book new appointments while you're offline</Text>
                </View>
              </View>
            )}
          </View>
        </View>

        {/* Upcoming Appointment */}
        <View className="px-5 mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-[#2D3748] font-bold text-lg">Next Appointment</Text>
            <TouchableOpacity
              onPress={() => onNavigate('appointments')}
              className="flex-row items-center"
            >
              <Text className="text-[#0A6659] text-sm font-bold mr-1">See all</Text>
              <ChevronRight size={16} color="#0A6659" />
            </TouchableOpacity>
          </View>

          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-28 p-6 shadow-xl overflow-hidden"
          >
            {upcomingAppointment ? (
              <>
                <View className="flex-row items-start justify-between mb-4">
                  <TouchableOpacity
                    onPress={() => navigateToHistory(upcomingAppointment.patientId)}
                    className="flex-row items-center flex-1"
                  >
                    <Image
                      source={{ uri: upcomingAppointment.patientImage || (upcomingAppointment.patientGender === 'Female' ? 'https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg' : 'https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg') }}
                      className="w-16 h-16 rounded-2xl border-2 border-white/30"
                    />
                    <View className="ml-4">
                      <Text className="text-white font-bold text-lg">{upcomingAppointment.patientName}</Text>
                      <Text className="text-white/80 text-sm">{upcomingAppointment.age} years • {upcomingAppointment.type}</Text>
                    </View>
                  </TouchableOpacity>
                  <TouchableOpacity className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center border border-white/30">
                    <Phone size={18} color="white" />
                  </TouchableOpacity>
                </View>

                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center">
                    <Clock size={16} color="white" />
                    <Text className="text-white ml-2 text-sm font-semibold">{upcomingAppointment.time}</Text>
                  </View>
                  <View className="bg-white/20 px-4 py-2 rounded-xl border border-white/30">
                    <Text className="text-white text-sm font-bold">{upcomingAppointment.date}</Text>
                  </View>
                </View>
              </>
            ) : (
              <View className="items-center py-4">
                <Text className="text-white font-bold text-lg">No upcoming appointments</Text>
                <Text className="text-white/80 text-sm">Enjoy your free time!</Text>
              </View>
            )}
          </LinearGradient>
        </View>

        {/* Checked-In Patients */}
        <View className="px-5 mb-6">
          <View className="mb-4">
            <Text className="text-[#2D3748] font-bold text-lg">Checked-In Patients</Text>
            <Text className="text-[#718096] text-sm">{checkedInPatients.length} patients waiting</Text>
          </View>

          <View className="space-y-3">
            {checkedInPatients.map((patient) => (
              <TouchableOpacity
                key={patient.id}
                onPress={() => navigateToHistory(patient.id)}
                className="bg-white rounded-24 p-5 shadow-sm flex-row items-center mb-3 overflow-hidden"
              >
                <View className="relative">
                  <Image
                    source={{ uri: patient.image || (patient.gender === 'Female' ? 'https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg' : 'https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg') }}
                    className="w-16 h-16 rounded-2xl"
                  />
                  <View className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white" />
                </View>
                <View className="flex-1 ml-4">
                  <Text className="text-[#2D3748] font-bold">{patient.name}</Text>
                  <Text className="text-[#718096] text-sm">{patient.age} years • {patient.case}</Text>
                  <View className="flex-row items-center mt-1">
                    <Clock size={14} color="#0A6659" />
                    <Text className="text-[#0A6659] text-xs font-bold ml-1">Waiting {patient.waitTime}</Text>
                  </View>
                </View>
                <View className="items-end">
                  <View className="bg-emerald-50 px-3 py-1.5 rounded-xl mb-1">
                    <Text className="text-[#0A6659] text-[10px] font-bold uppercase">Ready</Text>
                  </View>
                  <ChevronRight size={18} color="#CBD5E0" />
                </View>
              </TouchableOpacity>
            ))}
            {checkedInPatients.length === 0 && (
              <View className="p-4 bg-white rounded-2xl items-center">
                <Text className="text-gray-400">No patients currently checked in.</Text>
              </View>
            )}
          </View>
        </View>

        {/* Today's Payment */}
        <View className="px-5">
          <Text className="text-[#2D3748] font-bold text-lg mb-4">Today's Payment</Text>
          <View className="bg-white rounded-t-40 rounded-b-24 p-6 shadow-sm overflow-hidden">
            <View className="flex-row items-center justify-between mb-6">
              <View>
                <Text className="text-[#718096] text-sm mb-1">Total Earned Today</Text>
                <Text className="text-[#2D3748] text-2xl font-bold">₹{totalEarned}</Text>
              </View>
              <View className="w-12 h-12 bg-[#0A6659]/10 rounded-2xl items-center justify-center">
                <IndianRupee size={24} color="#0A6659" />
              </View>
            </View>

            {/* Payment Graph */}
            <View className="flex-row items-end justify-between h-24 mb-6">
              {paymentData.map((data, idx) => {
                const height = maxAmount > 0 ? (data.amount / maxAmount) * 80 : 0;
                return (
                  <View key={idx} className="items-center flex-1">
                    <LinearGradient
                      colors={['#0A6659', '#0A6659CC']}
                      className="w-full max-w-[24px] rounded-t-full"
                      style={{ height }}
                    />
                    <Text className="text-[#718096] text-[10px] mt-2 font-bold">{data.time}</Text>
                  </View>
                );
              })}
            </View>

            <TouchableOpacity
              onPress={() => onNavigate('payments')}
              className="w-full bg-emerald-50 rounded-xl py-4 items-center"
            >
              <Text className="text-[#0A6659] font-bold text-sm">View All Payments</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView >
    </View >
  );
}
