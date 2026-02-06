import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, ActivityIndicator } from 'react-native';
import { ArrowLeft, Plus, Clock, Video, Phone, Calendar, ChevronRight, MapPin, CheckCircle2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorAppointments } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function Appointments({ onNavigate, navigateToHistory }) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['Today', 'Upcoming', 'Online', 'Past'];

  const dispatch = useDispatch();
  const { appointments: allAppointments, loading, error } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(fetchDoctorAppointments(DOCTOR_ID));
  }, [dispatch]);

  // Filter Logic
  const todayStr = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const now = new Date();
  now.setHours(0, 0, 0, 0);

  const parseDate = (dateStr) => {
    const d = new Date(dateStr);
    d.setHours(0, 0, 0, 0);
    return d;
  };

  const today = allAppointments.filter(app =>
    app.status?.toLowerCase() === 'today' ||
    app.date === todayStr ||
    parseDate(app.date).getTime() === now.getTime()
  );

  const upcoming = allAppointments.filter(app =>
    (app.status?.toLowerCase() === 'upcoming' || app.status?.toLowerCase() === 'scheduled') &&
    app.date !== todayStr &&
    parseDate(app.date).getTime() > now.getTime()
  );

  const online = allAppointments.filter(app =>
    (app.mode?.toLowerCase() === 'online' || app.mode?.toLowerCase() === 'video') &&
    ['upcoming', 'today', 'scheduled'].includes(app.status?.toLowerCase())
  );

  const past = allAppointments.filter(app =>
    ['completed', 'cancelled', 'past'].includes(app.status?.toLowerCase()) ||
    parseDate(app.date).getTime() < now.getTime()
  );

  const appointmentData = {
    0: today,
    1: upcoming,
    2: online,
    3: past
  };

  const currentAppointments = appointmentData[activeTab] || [];

  if (loading.appointments) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center justify-between mb-8">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <View className="flex-row items-center">
                <Text className="text-[#0A6659] text-xl font-black">{tabs[activeTab]}</Text>
                <Text className="text-[#2D3748] text-xl font-bold ml-1.5">Appointments</Text>
              </View>
              <Text className="text-[#718096] text-xs font-semibold">{currentAppointments.length} sessions found</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => onNavigate('new-appointment')}
            className="w-11 h-11 bg-[#0A6659] rounded-2xl items-center justify-center shadow-lg shadow-[#0A6659]/30"
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        </View>

        <View className="flex-row gap-2">
          {tabs.map((tab, index) => {
            const isActive = index === activeTab;
            return (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveTab(index)}
                activeOpacity={0.8}
                className={`flex-1 py-3.5 rounded-2xl overflow-hidden border ${isActive ? 'bg-[#0A6659] border-[#0A6659] shadow-lg shadow-[#0A6659]/30' : 'bg-white border-gray-100'}`}
              >
                <Text className={`text-center text-[10px] font-black uppercase tracking-tight ${isActive ? 'text-white' : 'text-[#A0AEC0]'}`}>
                  {tab}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 24, paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Date Context */}
        <View className="bg-white rounded-32 p-5 shadow-sm flex-row items-center justify-between mb-8 border border-gray-50">
          <View className="flex-row items-center">
            <LinearGradient
              colors={['#0A6659', '#0D8B7A']}
              className="w-12 h-12 rounded-2xl items-center justify-center mr-4 shadow-lg shadow-[#0A6659]/10"
            >
              <Calendar size={22} color="white" />
            </LinearGradient>
            <View>
              <Text className="text-[#2D3748] font-bold text-base">{tabs[activeTab]}</Text>
              <Text className="text-[#718096] text-xs font-medium">{new Date().toDateString()}</Text>
            </View>
          </View>
          <View className="bg-gray-50 p-2 rounded-xl">
            <ChevronRight size={20} color="#A0AEC0" />
          </View>
        </View>

        {/* Dynamic Appointment List */}
        <View className="space-y-4">
          {currentAppointments.map((app) => (
            <View key={app.id} className="bg-white rounded-32 p-6 shadow-sm mb-5 border border-gray-50 overflow-hidden">
              <View className="flex-row items-start justify-between mb-5">
                <TouchableOpacity
                  onPress={() => navigateToHistory && navigateToHistory(app.patientId)}
                  className="flex-row items-center flex-1"
                >
                  <View className="relative">
                    <Image source={{ uri: app.patientImage || 'https://via.placeholder.com/100' }} className="w-16 h-16 rounded-2xl shadow-sm border border-gray-100" />
                    <View className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-lg items-center justify-center border-2 border-white shadow-sm ${app.mode === 'video' ? 'bg-indigo-500' : 'bg-emerald-500'}`}>
                      {app.mode === 'video' ? <Video size={14} color="white" /> : <MapPin size={12} color="white" />}
                    </View>
                  </View>
                  <View className="ml-4 flex-1">
                    <Text className="text-[#2D3748] font-bold text-[17px]">{app.patientName}</Text>
                    <View className="flex-row items-center mt-0.5">
                      <Text className="text-[#718096] text-xs font-medium mr-2">{app.type}</Text>
                      <View className="bg-gray-100 px-2 py-0.5 rounded-md">
                        <Text className="text-[#A0AEC0] text-[9px] font-bold uppercase">{app.status}</Text>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity className="w-11 h-11 bg-gray-50 rounded-2xl items-center justify-center border border-gray-100 shadow-sm">
                  <Phone size={20} color="#4A5568" />
                </TouchableOpacity>
              </View>

              <View className="flex-row items-center justify-between pt-4 border-t border-gray-50">
                <View className="flex-row items-center">
                  <Clock size={18} color="#0A6659" />
                  <Text className="text-[#2D3748] text-[13px] font-extrabold ml-3">{app.time}</Text>
                </View>
                <View className="flex-row items-center bg-[#FAF8F3] px-4 py-2 rounded-xl border border-gray-100">
                  <CheckCircle2 size={14} color="#0A6659" className="mr-2" />
                  <Text className="text-[#2D3748] text-[11px] font-bold ml-1.5">{app.duration || '30 min'}</Text>
                </View>
              </View>
            </View>
          ))}
        </View>

        {currentAppointments.length === 0 && (
          <View className="items-center py-20">
            <View className="w-20 h-20 bg-gray-50 rounded-full items-center justify-center mb-4">
              <Calendar size={40} color="#CBD5E0" />
            </View>
            <Text className="text-[#A0AEC0] font-bold">No appointments found</Text>
          </View>
        )}
      </ScrollView>

      {/* Floating Plus Button */}
      <TouchableOpacity
        onPress={() => onNavigate('new-appointment')}
        className="absolute bottom-32 right-8 overflow-hidden rounded-24 shadow-2xl shadow-[#0A6659]/40"
      >
        <LinearGradient
          colors={['#0A6659', '#0D8B7A', '#00D9FF']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="w-16 h-16 items-center justify-center overflow-hidden"
        >
          <Plus size={28} color="white" />
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}
