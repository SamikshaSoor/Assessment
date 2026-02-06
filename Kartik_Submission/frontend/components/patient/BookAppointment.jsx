import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Search, Calendar, Clock, MapPin, Star, Video, User } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { bookAppointment } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';
const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function BookAppointment({ onNavigate }) {
  const [consultationType, setConsultationType] = useState('in-person');
  const [selectedTime, setSelectedTime] = useState('');
  const [doctorInfo, setDoctorInfo] = useState(null);
  const [isDoctorAvailable, setIsDoctorAvailable] = useState(true);

  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.patient);

  useEffect(() => {
    const fetchDoctor = async () => {
      try {
        const response = await fetch(`${process.env.EXPO_PUBLIC_BASE_URL}/doctor/profile/${DOCTOR_ID}`);
        if (response.ok) {
          const data = await response.json();
          setDoctorInfo(data);
          setIsDoctorAvailable(doctorInfo?.isAvailable ?? true);
        }
      } catch (error) {
        console.error('Failed to fetch doctor info:', error);
      }
    };
    fetchDoctor();
  }, []);

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  const handleBooking = async () => {
    if (!selectedTime) {
      Alert.alert('Select Time', 'Please select a time slot for your appointment.');
      return;
    }

    try {
      await dispatch(bookAppointment({
        patientId: PATIENT_ID,
        doctorId: DOCTOR_ID,
        date: 'Feb 15, 2026', // Updated to a more recent date
        time: selectedTime,
        type: consultationType === 'in-person' ? 'Regular Checkup' : 'Online Consultation',
        mode: consultationType
      })).unwrap();

      Alert.alert('Success', 'Appointment booked successfully!', [
        { text: 'OK', onPress: () => onNavigate('dashboard') }
      ]);
    } catch (err) {
      // ... existing error catch remains same
      Alert.alert('Error', err.message || 'Failed to book appointment');
    }
  };

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity
            onPress={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Book Appointment</Text>
            <Text className="text-[#718096] text-xs">Find and book your doctor</Text>
          </View>
        </View>

        {/* Search */}
        <View className="relative mb-6">
          <View className="absolute left-4 top-1/2 -mt-2.5 z-10">
            <Search size={20} color="#A0AEC0" />
          </View>
          <TextInput
            placeholder="Search doctors or specialization..."
            className="w-full bg-gray-50 rounded-2xl pl-12 pr-4 py-3.5 text-[#2D3748] shadow-sm"
          />
        </View>

        {/* Consultation Type Toggle */}
        <View className="flex-row space-x-3">
          <TouchableOpacity
            onPress={() => setConsultationType('in-person')}
            className="flex-1"
          >
            <LinearGradient
              colors={consultationType === 'in-person' ? ['#0A6659', '#0D8B7A', '#00D9FF'] : ['#F9FAFB', '#F9FAFB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-3 rounded-xl flex-row items-center justify-center overflow-hidden"
            >
              <User size={18} color={consultationType === 'in-person' ? 'white' : '#718096'} />
              <Text className={`font-bold ml-2 ${consultationType === 'in-person' ? 'text-white' : 'text-[#718096]'}`}>In-Person</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => setConsultationType('online')}
            className="flex-1"
          >
            <LinearGradient
              colors={consultationType === 'online' ? ['#0A6659', '#0D8B7A', '#00D9FF'] : ['#F9FAFB', '#F9FAFB']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-3 rounded-xl flex-row items-center justify-center overflow-hidden"
            >
              <Video size={18} color={consultationType === 'online' ? 'white' : '#718096'} />
              <Text className={`font-bold ml-2 ${consultationType === 'online' ? 'text-white' : 'text-[#718096]'}`}>Online</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-6" contentContainerStyle={{ paddingBottom: 120 }}>
        {/* Unavailability Banner */}
        {!isDoctorAvailable && (
          <View className="bg-orange-50 border-2 border-orange-100 rounded-24 p-5 mb-6 overflow-hidden">
            <View className="flex-row items-start mr-3">
              <View className="w-10 h-10 bg-orange-100 rounded-full items-center justify-center mr-3">
                <Calendar size={20} color="#EA580C" />
              </View>
              <View className="flex-1">
                <Text className="text-orange-900 font-bold">Doctor Currently Unavailable</Text>
                <Text className="text-orange-700 text-xs mt-1">Dr. Amit Verma is not accepting appointments today.</Text>
              </View>
            </View>
          </View>
        )}

        <Text className="text-[#2D3748] font-bold text-lg mb-4">Your Doctor</Text>
        <View className="bg-white rounded-24 p-5 shadow-lg border-2 border-[#0A665910] mb-6 overflow-hidden">
          <View className="flex-row items-center">
            <Image
              source={{ uri: doctorInfo?.image || 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop' }}
              className="w-16 h-16 rounded-2xl"
            />
            <View className="flex-1 ml-4">
              <Text className="text-[#2D3748] font-bold text-base">{doctorInfo?.name || 'Dr. Amit Verma'}</Text>
              <Text className="text-[#718096] text-xs">{doctorInfo?.specialization || 'General Medicine'}</Text>
              <View className="flex-row items-center mt-1">
                <Star size={12} color="#EAB308" fill="#EAB308" />
                <Text className="text-[#718096] text-xs ml-1">{doctorInfo?.rating || '4.9'} ({doctorInfo?.reviews || '250'}+)</Text>
                <Text className="text-[#CBD5E0] mx-2">•</Text>
                <Text className="text-[#718096] text-xs">{doctorInfo?.experience || '15 yrs'}</Text>
              </View>
            </View>
            <View className="items-end">
              <Text className="text-[#0A6659] font-bold text-base">₹800</Text>
              <View className={`${doctorInfo?.isAvailable !== false ? 'bg-green-50' : 'bg-red-50'} px-2 py-0.5 rounded-lg mt-1`}>
                <Text className={`${doctorInfo?.isAvailable !== false ? 'text-green-600' : 'text-red-600'} text-[10px] font-bold italic`}>{doctorInfo?.isAvailable !== false ? 'Available' : 'Busy'}</Text>
              </View>
            </View>
          </View>
        </View>

        <Text className="text-[#2D3748] font-bold text-lg mb-4">Select Date</Text>
        <View className="bg-white rounded-xl p-4 shadow-sm mb-6 flex-row items-center justify-between overflow-hidden">
          <View className="flex-row items-center">
            <Calendar size={20} color="#0A6659" />
            <Text className="text-[#2D3748] font-bold ml-2">December 15, 2026</Text>
          </View>
          <TouchableOpacity><Text className="text-[#0A6659] font-bold text-xs">Change</Text></TouchableOpacity>
        </View>

        <Text className="text-[#2D3748] font-bold text-lg mb-4">Select Time</Text>
        <View className="flex-row flex-wrap justify-between">
          {timeSlots.map((time, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => setSelectedTime(time)}
              style={{ width: '31%' }}
              className={`rounded-xl py-3 items-center mb-3 shadow-sm ${selectedTime === time ? 'bg-[#0A6659]' : 'bg-white'}`}
            >
              <Text className={`text-[10px] font-bold ${selectedTime === time ? 'text-white' : 'text-[#718096]'}`}>{time}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          onPress={handleBooking}
          activeOpacity={0.9}
          className="mt-6 mb-10"
          disabled={loading.booking}
        >
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-5 rounded-24 items-center flex-row justify-center shadow-xl shadow-[#0A6659]/30 overflow-hidden"
          >
            {loading.booking ? (
              <ActivityIndicator size="small" color="white" />
            ) : (
              <>
                <Calendar size={20} color="white" />
                <Text className="text-white font-bold text-lg ml-2">Confirm Booking</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Demo helper */}
      <TouchableOpacity
        onPress={() => setIsDoctorAvailable(!isDoctorAvailable)}
        className="absolute bottom-24 right-5 bg-gray-100 p-2 rounded-lg"
      >
        <Text className="text-[10px] text-gray-400">Toggle Avl</Text>
      </TouchableOpacity>
    </View>
  );
}
