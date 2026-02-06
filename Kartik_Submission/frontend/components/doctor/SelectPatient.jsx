import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Search, Plus, Calendar, Clock, FileText, MapPin, Video, X } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorPatients, bookAppointmentByDoctor } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function SelectPatient({ onNavigate }) {
  const dispatch = useDispatch();
  const { patientsList, loading } = useSelector((state) => state.doctor);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [selectedDuration, setSelectedDuration] = useState(1);
  const [selectedMode, setSelectedMode] = useState('in-person');
  const [bookingLoading, setBookingLoading] = useState(false);

  const durations = ['15 min', '30 min', '45 min', '60 min'];

  useEffect(() => {
    dispatch(fetchDoctorPatients(DOCTOR_ID));
  }, [dispatch]);

  const filteredPatients = patientsList.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleScheduleAppointment = async () => {
    if (!selectedPatient) return;

    setBookingLoading(true);
    try {
      await dispatch(bookAppointmentByDoctor({
        patientId: selectedPatient.id,
        doctorId: DOCTOR_ID,
        date: 'Feb 15, 2026', // Mock date for now
        time: '11:00 AM', // Mock time for now
        type: 'General Checkup',
        mode: selectedMode,
        duration: durations[selectedDuration]
      })).unwrap();

      Alert.alert('Success', 'Appointment scheduled successfully!');
      onNavigate('appointments');
    } catch (error) {
      Alert.alert('Error', 'Failed to schedule appointment: ' + error.message);
    } finally {
      setBookingLoading(false);
    }
  };

  if (selectedPatient) {
    return (
      <View className="flex-1 bg-[#FAF8F3]">
        <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => setSelectedPatient(null)}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">New Appointment</Text>
              <Text className="text-[#718096] text-xs">Schedule appointment</Text>
            </View>
          </View>
        </View>

        <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
          {/* Selected Patient */}
          <View className="bg-white border-2 border-[#0A6659] rounded-24 p-4 flex-row items-center justify-between mb-6 shadow-sm overflow-hidden">
            <View className="flex-row items-center">
              <Image
                source={{ uri: selectedPatient.image || (selectedPatient.gender === 'Female' ? 'https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg' : 'https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg') }}
                className="w-12 h-12 rounded-xl overflow-hidden"
              />
              <View className="ml-4">
                <Text className="text-[#2D3748] font-bold">{selectedPatient.name}</Text>
                <Text className="text-[#718096] text-xs">#{selectedPatient.id}</Text>
              </View>
            </View>
            <TouchableOpacity onPress={() => setSelectedPatient(null)} className="w-8 h-8 bg-gray-100 rounded-full items-center justify-center">
              <X size={16} color="#4A5568" />
            </TouchableOpacity>
          </View>

          {/* Date & Time */}
          <View className="flex-row space-x-3 mb-6">
            <View className="flex-1 mr-2">
              <Text className="text-[#2D3748] font-bold mb-2 ml-1">Date</Text>
              <View className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex-row items-center">
                <Calendar size={18} color="#718096" />
                <Text className="text-[#2D3748] ml-2 font-medium">Feb 15, 2026</Text>
              </View>
            </View>
            <View className="flex-1">
              <Text className="text-[#2D3748] font-bold mb-2 ml-1">Time</Text>
              <View className="bg-white border-2 border-gray-100 rounded-2xl p-4 flex-row items-center">
                <Clock size={18} color="#718096" />
                <Text className="text-[#2D3748] ml-2 font-medium">11:00 AM</Text>
              </View>
            </View>
          </View>

          {/* Duration */}
          <View className="mb-6">
            <Text className="text-[#2D3748] font-bold mb-3 ml-1">Duration</Text>
            <View className="flex-row justify-between">
              {durations.map((d, i) => (
                <TouchableOpacity
                  key={i}
                  onPress={() => setSelectedDuration(i)}
                  className={`flex-1 py-3 rounded-xl mr-2 last:mr-0 ${selectedDuration === i ? 'bg-[#0A6659]' : 'bg-gray-100'
                    }`}
                >
                  <Text className={`text-center text-xs font-bold ${selectedDuration === i ? 'text-white' : 'text-[#718096]'
                    }`}>{d}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Mode */}
          <View className="mb-6">
            <Text className="text-[#2D3748] font-bold mb-3 ml-1">Mode</Text>
            <View className="flex-row space-x-3">
              <TouchableOpacity
                onPress={() => setSelectedMode('in-person')}
                className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border-2 ${selectedMode === 'in-person' ? 'bg-emerald-50 border-[#0A6659]' : 'bg-white border-gray-100'
                  } mr-3`}
              >
                <MapPin size={18} color={selectedMode === 'in-person' ? '#0A6659' : '#718096'} />
                <Text className={`font-bold ml-2 ${selectedMode === 'in-person' ? 'text-[#0A6659]' : 'text-[#718096]'}`}>In-Person</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setSelectedMode('video')}
                className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border-2 ${selectedMode === 'video' ? 'bg-blue-50 border-blue-500' : 'bg-white border-gray-100'
                  }`}
              >
                <Video size={18} color={selectedMode === 'video' ? '#3B82F6' : '#718096'} />
                <Text className={`font-bold ml-2 ${selectedMode === 'video' ? 'text-[#3B82F6]' : 'text-[#718096]'}`}>Video Call</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Schedule Button */}
          <TouchableOpacity
            onPress={handleScheduleAppointment}
            disabled={bookingLoading}
            className="overflow-hidden rounded-24 shadow-lg shadow-[#0A6659]/30"
          >
            <LinearGradient
              colors={['#0A6659', '#0D8B7A', '#00D9FF']}
              className="py-5 items-center justify-center"
            >
              {bookingLoading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white font-bold text-lg">Schedule Appointment</Text>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('appointments')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">New Appointment</Text>
            <Text className="text-[#718096] text-xs">Select a patient to continue</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Search */}
        <View className="bg-white rounded-20 px-4 py-4 flex-row items-center border-2 border-gray-100 mb-6 shadow-sm overflow-hidden">
          <Search size={20} color="#A0AEC0" />
          <TextInput
            placeholder="Search name or mobile..."
            className="flex-1 ml-3 text-[#2D3748] font-medium"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>

        {/* Add New */}
        <TouchableOpacity
          onPress={() => onNavigate('add-patient')}
          className="overflow-hidden rounded-xl shadow-lg shadow-[#0A6659]/20 mb-8"
        >
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            className="py-4 flex-row items-center justify-center overflow-hidden"
          >
            <Plus size={20} color="white" />
            <Text className="text-white font-bold ml-2">Add New Patient</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Patient List */}
        <View className="space-y-4">
          {loading.patients ? (
            <ActivityIndicator size="large" color="#0A6659" />
          ) : (
            filteredPatients.map((p) => (
              <TouchableOpacity
                key={p.id}
                onPress={() => setSelectedPatient(p)}
                className="bg-white rounded-24 p-4 flex-row items-center border-2 border-transparent hover:border-[#0A6659] shadow-sm mb-4 overflow-hidden"
              >
                <Image
                  source={{ uri: p.image || (p.gender === 'Female' ? 'https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg' : 'https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg') }}
                  className="w-14 h-14 rounded-xl overflow-hidden"
                />
                <View className="ml-4 flex-1">
                  <View className="flex-row items-center">
                    <Text className="text-[#2D3748] font-bold text-lg">{p.name}</Text>
                    <Text className="text-[#A0AEC0] text-xs ml-2">#{p.id.slice(-4)}</Text>
                  </View>
                  <Text className="text-[#718096] text-sm">{p.age} yrs • {p.condition}</Text>
                </View>
                <X size={20} color="#CBD5E0" style={{ transform: [{ rotate: '45deg' }] }} />
              </TouchableOpacity>
            ))
          )}
          {!loading.patients && filteredPatients.length === 0 && (
            <Text className="text-[#718096] text-center italic py-20">No patients found.</Text>
          )}
        </View>
      </ScrollView>
    </View>
  );
}
