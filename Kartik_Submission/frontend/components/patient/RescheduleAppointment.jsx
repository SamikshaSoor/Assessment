import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image } from 'react-native';
import { ArrowLeft, Calendar, Clock, Star, Video, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function RescheduleAppointment({ onNavigate }) {
  const [selectedDate, setSelectedDate] = useState('2025-12-20');
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [reason, setReason] = useState('');

  const appointment = {
    id: 1,
    doctorName: 'Dr. Rajesh Mehta',
    doctorImage: 'https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop',
    specialty: 'General Medicine',
    date: 'Dec 15, 2025',
    time: '10:00 AM',
    rating: 4.9,
    type: 'in-person'
  };

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('appointments')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Reschedule Visit</Text>
            <Text className="text-[#718096] text-xs">Select a new date and time</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Doctor Info */}
        <View className="bg-white rounded-28 p-5 shadow-sm mb-6 border-2 border-gray-50 overflow-hidden">
            <Text className="text-[#718096] text-[10px] font-bold uppercase mb-4 tracking-wider">Appointment With</Text>
            <View className="flex-row items-center">
                <Image source={{ uri: appointment.doctorImage }} className="w-16 h-16 rounded-xl overflow-hidden" />
                <View className="ml-4 flex-1">
                    <Text className="text-[#2D3748] font-bold text-lg">{appointment.doctorName}</Text>
                    <Text className="text-[#718096] text-sm">{appointment.specialty}</Text>
                    <View className="flex-row items-center mt-1">
                        <Star size={12} fill="#EAB308" color="#EAB308" />
                        <Text className="text-[#2D3748] text-xs font-bold ml-1">{appointment.rating}</Text>
                    </View>
                </View>
            </View>
        </View>

        {/* Current Info */}
        <View className="bg-amber-50 border border-amber-200 rounded-24 p-5 mb-6 overflow-hidden">
            <Text className="text-amber-800 font-bold text-xs mb-3">Current Appointment</Text>
            <View className="flex-row justify-between">
                <View className="flex-row items-center">
                    <Calendar size={16} color="#B45309" />
                    <Text className="text-[#2D3748] font-medium ml-2">{appointment.date}</Text>
                </View>
                <View className="flex-row items-center">
                    <Clock size={16} color="#B45309" />
                    <Text className="text-[#2D3748] font-medium ml-2">{appointment.time}</Text>
                </View>
            </View>
        </View>

        {/* Date Selection */}
        <View className="mb-6">
            <Text className="text-[#2D3748] font-bold mb-3 ml-1">New Date</Text>
            <View className="bg-white border-2 border-gray-100 rounded-xl p-4 flex-row items-center shadow-sm overflow-hidden">
                <Calendar size={18} color="#718096" />
                <Text className="text-[#2D3748] font-medium ml-3">Dec 20, 2025</Text>
            </View>
        </View>

        {/* Time Selection */}
        <View className="mb-6">
            <Text className="text-[#2D3748] font-bold mb-3 ml-1">New Time</Text>
            <View className="bg-white border-2 border-gray-100 rounded-xl p-4 flex-row items-center shadow-sm overflow-hidden">
                <Clock size={18} color="#718096" />
                <Text className="text-[#2D3748] font-medium ml-3">11:00 AM</Text>
            </View>
        </View>

        {/* Reason */}
        <View className="mb-8">
            <Text className="text-[#2D3748] font-bold mb-3 ml-1">Reason for change</Text>
            <TextInput
                multiline
                numberOfLines={4}
                placeholder="Optional reason..."
                className="bg-white border-2 border-gray-100 rounded-24 p-5 text-[#2D3748] shadow-sm text-start overflow-hidden"
                value={reason}
                onChangeText={setReason}
            />
        </View>

        {/* Action */}
        <TouchableOpacity 
            onPress={() => onNavigate('appointments')}
            className="overflow-hidden rounded-24 shadow-lg shadow-[#0A6659]/30"
        >
            <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                className="py-5 items-center justify-center"
            >
                <Text className="text-white font-bold text-lg">Confirm Reschedule</Text>
            </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
