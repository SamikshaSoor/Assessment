import React, { useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, Settings, User, HelpCircle, LogOut, ChevronRight, CheckCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorProfile } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function DoctorProfile({ onNavigate, onBack }) {
  const dispatch = useDispatch();
  const { profile, loading, error } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(fetchDoctorProfile(DOCTOR_ID));
  }, [dispatch]);

  const menuItems = [
    { icon: User, label: 'Edit Profile', color: ['#0A6659', '#085448'], screen: 'edit-profile' },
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

  const doctorName = profile?.name || 'Dr. Amit Verma';
  const doctorImage = profile?.image || 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop';
  const specialization = profile?.specialization || 'General Medicine';
  const experience = profile?.experience || '15';

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="bg-white px-5 pt-16 pb-8 shadow-sm items-center">
          <View className="flex-row items-center justify-between w-full mb-8">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <Text className="text-[#2D3748] text-xl font-bold">Profile</Text>
            <View className="w-11" />
          </View>

          {/* Profile Card */}
          <View className="items-center">
            <View className="relative">
              <Image
                source={{ uri: doctorImage }}
                className="w-28 h-28 rounded-28 border-4 border-gray-100 overflow-hidden"
              />
              <View className="absolute bottom-1 right-1 w-6 h-6 bg-[#0A6659] rounded-full border-2 border-white items-center justify-center overflow-hidden">
                <CheckCircle size={12} color="white" />
              </View>
            </View>
            <Text className="text-[#2D3748] text-2xl font-bold mt-4 mb-1">{doctorName}</Text>
            <Text className="text-[#718096] text-sm">MBBS, MD - {specialization}</Text>
            <View className="px-4 py-2 bg-gray-50 rounded-xl mt-3">
              <Text className="text-[#4A5568] text-xs font-bold uppercase tracking-wider">{experience} years experience</Text>
            </View>
          </View>
        </View>

        {/* Stats */}
        <View className="px-5 -mt-8">
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-24 p-6 shadow-xl flex-row justify-between overflow-hidden"
          >
            <View className="items-center flex-1">
              <Text className="text-white text-xl font-bold mb-1">1.2K</Text>
              <Text className="text-white/80 text-xs">Patients</Text>
            </View>
            <View className="items-center flex-1 border-x border-white/20">
              <Text className="text-white text-xl font-bold mb-1">4.9</Text>
              <Text className="text-white/80 text-xs">Rating</Text>
            </View>
            <View className="items-center flex-1">
              <Text className="text-white text-xl font-bold mb-1">250+</Text>
              <Text className="text-white/80 text-xs">Reviews</Text>
            </View>
          </LinearGradient>
        </View>

        {/* Menu Items */}
        <View className="px-5 pt-8 pb-6">
          <View className="space-y-4">
            {menuItems.map((item, index) => (
              <TouchableOpacity
                key={index}
                activeOpacity={0.7}
                onPress={() => onNavigate(item.screen)}
                className="bg-white rounded-20 p-5 shadow-sm flex-row items-center justify-between mb-4 overflow-hidden"
              >
                <View className="flex-row items-center">
                  <LinearGradient
                    colors={item.color}
                    className="w-11 h-11 rounded-xl items-center justify-center mr-4"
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
            className="w-full mt-6 bg-red-50 rounded-24 p-5 flex-row items-center justify-center shadow-sm overflow-hidden"
          >
            <LogOut size={20} color="#EF4444" />
            <Text className="text-[#EF4444] font-bold ml-3">Logout Account</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
