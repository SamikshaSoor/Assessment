import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Calendar, Clock, Star, Video, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { rescheduleAppointment, fetchPatientDashboard, setRescheduleAppointment } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function RescheduleAppointment({ onNavigate }) {
  const [selectedTime, setSelectedTime] = useState('11:00 AM');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const dispatch = useDispatch();
  const { dashboard, loading, selectedAppointment } = useSelector((state) => state.patient);

  useEffect(() => {
    if (!dashboard && !selectedAppointment) {
      dispatch(fetchPatientDashboard(PATIENT_ID));
    }
  }, [dispatch, dashboard, selectedAppointment]);

  const appointment = selectedAppointment || dashboard?.upcomingAppointment;

  const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'];

  const handleReschedule = async () => {
    const appointmentId = appointment?.id || appointment?._id;

    if (!appointmentId) {
      Alert.alert('Error', 'No appointment found to reschedule.');
      return;
    }

    try {
      setSubmitting(true);
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      const formattedDate = nextWeek.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

      await dispatch(rescheduleAppointment({
        appointmentId,
        data: {
          date: formattedDate,
          time: selectedTime,
          reason
        }
      })).unwrap();

      setSubmitting(false);
      dispatch(setRescheduleAppointment(null));
      Alert.alert('Success', 'Appointment rescheduled successfully!', [
        { text: 'OK', onPress: () => onNavigate('dashboard') }
      ]);
    } catch (error) {
      setSubmitting(false);
      Alert.alert('Error', error.message || 'Failed to reschedule');
    }
  };

  if (loading.dashboard || !appointment) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
        <Text className="mt-4 text-gray-500">Loading appointment...</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('dashboard')}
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
            <Image source={{ uri: appointment.doctorImage || 'https://via.placeholder.com/100' }} className="w-16 h-16 rounded-xl overflow-hidden" />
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
            <Text className="text-[#2D3748] font-medium ml-3">
              {new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
            </Text>
          </View>
        </View>

        {/* Time Selection */}
        <View className="mb-6">
          <Text className="text-[#2D3748] font-bold mb-3 ml-1">Select New Time</Text>
          <View className="flex-row flex-wrap gap-2">
            {timeSlots.map((time) => (
              <TouchableOpacity
                key={time}
                onPress={() => setSelectedTime(time)}
                className={`px-4 py-2 rounded-xl border ${selectedTime === time ? 'bg-[#0A6659] border-[#0A6659]' : 'bg-white border-gray-200'}`}
              >
                <Text className={`font-bold text-xs ${selectedTime === time ? 'text-white' : 'text-[#718096]'}`}>{time}</Text>
              </TouchableOpacity>
            ))}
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
          onPress={handleReschedule}
          disabled={submitting}
          className="overflow-hidden rounded-24 shadow-lg shadow-[#0A6659]/30"
        >
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            className="py-5 items-center justify-center"
          >
            {submitting ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-bold text-lg">Confirm Reschedule</Text>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}
