import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Bell, Calendar, FileText, Activity, IndianRupee, Star, Sparkles, Plus } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientDashboard, setRescheduleAppointment } from '../../store/slices/patientSlice';

// Hardcoded ID for Siyam Patel
const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function PatientDashboard({ onNavigate }) {
  const dispatch = useDispatch();
  const { dashboard, loading, error } = useSelector((state) => state.patient);

  useEffect(() => {
    dispatch(fetchPatientDashboard(PATIENT_ID));
  }, [dispatch]);

  const quickActions = [
    { icon: Calendar, label: 'Appointments', colors: ['#0A6659', '#0D8B7A', '#00D9FF'], screen: 'appointments' },
    { icon: FileText, label: 'Records', colors: ['#3B82F6', '#8B5CF6', '#EC4899'], screen: 'health-records' },
    { icon: Activity, label: 'Health Vitals', colors: ['#F97316', '#EF4444', '#EC4899'], screen: 'vitals' },
    { icon: Sparkles, label: 'Medical History', colors: ['#0A6659', '#085448', '#00D9FF'], screen: 'medical-history' },
    { icon: IndianRupee, label: 'Payments', colors: ['#14B8A6', '#06B6D4', '#00D9FF'], screen: 'payments' },
  ];

  if (loading.dashboard) {
    return (
      <View className="flex-1 bg-[#F5F7FA] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-[#F5F7FA] items-center justify-center">
        <Text className="text-red-500 text-lg">Failed to load dashboard.</Text>
        <TouchableOpacity onPress={() => dispatch(fetchPatientDashboard(PATIENT_ID))} className="mt-4 bg-[#0A6659] px-6 py-2 rounded-full">
          <Text className="text-white">Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const patientName = dashboard?.patientName || 'Patient';
  const patientImage = dashboard?.patientImage || 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop';
  const upcoming = dashboard?.upcomingAppointment;

  return (
    <View className="flex-1 bg-[#F5F7FA]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Header */}
        <View className="px-5 pt-10 pb-6">
          <View className="flex-row items-center justify-between mb-8">
            <View className="flex-row items-center">
              <TouchableOpacity onPress={() => onNavigate('profile')}>
                <View className="relative">
                  <Image
                    source={{ uri: patientImage }}
                    className="w-12 h-12 rounded-18 border-2 border-white shadow-lg overflow-hidden"
                  />
                  <LinearGradient
                    colors={['#0A6659', '#00D9FF']}
                    className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-lg border-2 border-white overflow-hidden"
                  />
                </View>
              </TouchableOpacity>
              <View className="ml-3">
                <Text className="text-[#1A1A1A] text-[24px] font-bold">Hello, {patientName.split(' ')[0]}!</Text>
                <Text className="text-[#6B7280] text-sm font-medium">How are you feeling today?</Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => onNavigate('notifications')}
              className="w-12 h-12 bg-white rounded-18 items-center justify-center shadow-lg border border-gray-100 overflow-hidden"
            >
              <Bell size={20} color="#1A1A1A" />
              <LinearGradient
                colors={['#0A6659', '#00D9FF']}
                className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full border-2 border-white overflow-hidden"
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming Appointment */}
        <View className="px-5 mb-8">
          <Text className="text-[#1A1A1A] font-bold text-lg mb-4">Upcoming Appointment</Text>
          <View className="bg-white rounded-32 p-6 shadow-2xl shadow-black/5 border border-gray-100 relative overflow-hidden">
            {/* Sparkle Decoration */}
            <View className="absolute top-4 right-4 bg-[#0A665910] w-8 h-8 rounded-full items-center justify-center overflow-hidden">
              <Sparkles size={14} color="#0A6659" />
            </View>

            {upcoming ? (
              <>
                <View className="flex-row items-center mb-6">
                  <View className="relative">
                    <Image
                      source={{ uri: upcoming.doctorImage || 'https://via.placeholder.com/100' }}
                      className="w-16 h-16 rounded-20 shadow-md overflow-hidden"
                    />
                    <LinearGradient
                      colors={['#0A6659', '#00D9FF']}
                      className="absolute -bottom-1 -right-1 w-6 h-6 rounded-xl items-center justify-center shadow-lg overflow-hidden"
                    >
                      <Star size={12} color="white" fill="white" />
                    </LinearGradient>
                  </View>
                  <View className="flex-1 ml-4">
                    <Text className="text-[#1A1A1A] font-bold text-[17px]">{upcoming.doctorName}</Text>
                    <Text className="text-[#6B7280] text-sm font-medium mb-1">{upcoming.specialty}</Text>
                    <View className="flex-row items-center">
                      <Star size={14} color="#EAB308" fill="#EAB308" />
                      <Text className="text-[#1A1A1A] text-sm ml-1 font-bold">{upcoming.rating}</Text>
                      <Text className="text-[#9CA3AF] text-sm ml-1">({upcoming.reviews}+)</Text>
                    </View>
                  </View>
                </View>

                <View className="space-y-4 mb-6">
                  <View className="bg-gray-50 rounded-20 p-4 border border-gray-100 flex-row items-center shadow-sm overflow-hidden">
                    <LinearGradient
                      colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                      className="w-11 h-11 rounded-16 items-center justify-center rounded-xl shadow-lg shadow-[#0A6659]/20 overflow-hidden"
                    >
                      <Calendar size={20} color="white" />
                    </LinearGradient>
                    <View className="ml-4">
                      <Text className="text-[#9CA3AF] text-xs font-bold mb-0.5">Date & Time</Text>
                      <Text className="text-[#1A1A1A] text-sm font-bold">{upcoming.date} • {upcoming.time}</Text>
                    </View>
                  </View>
                </View>

                <View className="space-y-3 gap-3">
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(setRescheduleAppointment(upcoming));
                      onNavigate('reschedule-appointment');
                    }}
                    className="w-full bg-gray-50 border border-gray-200 py-4 rounded-24 items-center shadow-sm overflow-hidden"
                  >
                    <Text className="text-[#1A1A1A] font-bold">Reschedule</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => onNavigate('appointments')}
                    activeOpacity={0.9}
                    className="rounded-24 overflow-hidden"
                  >
                    <LinearGradient
                      colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      className="py-4 items-center shadow-xl shadow-[#0A6659]/30"
                    >
                      <Text className="text-white font-bold">View Details</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </View>
              </>
            ) : (
              <View className="items-center justify-center py-6">
                <Text className="text-[#718096] text-center mb-4">No upcoming appointments.</Text>
                <TouchableOpacity
                  onPress={() => onNavigate('book-appointment')}
                  activeOpacity={0.9}
                  className="rounded-24 overflow-hidden w-full"
                >
                  <LinearGradient
                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="py-4 items-center shadow-xl shadow-[#0A6659]/30"
                  >
                    <Text className="text-white font-bold">Book Now</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </View>

        {/* Quick Actions */}
        <View className="px-5 mb-8">
          <Text className="text-[#1A1A1A] font-bold text-lg mb-4">Quick Actions</Text>
          <View className="flex-row flex-wrap justify-between">
            {quickActions.map((action, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => onNavigate(action.screen)}
                style={{ width: '48%' }}
                className="bg-white rounded-28 p-6 mb-4 shadow-lg shadow-black/5 border border-gray-100 overflow-hidden"
              >
                <LinearGradient
                  colors={action.colors}
                  className="w-14 h-14 rounded-20 items-center justify-center mb-4 shadow-xl overflow-hidden"
                >
                  <action.icon size={26} color="white" />
                </LinearGradient>
                <Text className="text-[#1A1A1A] font-bold text-[15px]">{action.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Floating Button */}
      <TouchableOpacity
        onPress={() => onNavigate('book-appointment')}
        className="absolute bottom-32 right-8 w-14 h-14 shadow-2xl z-10 overflow-hidden rounded-xl"
      >
        <LinearGradient
          colors={['#0A6659', '#0D8B7A', '#00D9FF']}
          className="w-full h-full items-center justify-center shadow-xl shadow-[#0A6659]/40 overflow-hidden"
        >
          <Plus size={24} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}
