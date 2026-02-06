import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, Modal, ActivityIndicator } from 'react-native';
import { ArrowLeft, Plus, Calendar, Clock, Star, Video, MapPin } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientAppointments, setRescheduleAppointment } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function PatientAppointments({ onNavigate }) {
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const dispatch = useDispatch();
  const { appointments: allAppointments, loading, error } = useSelector((state) => state.patient);

  useEffect(() => {
    dispatch(fetchPatientAppointments(PATIENT_ID));
  }, [dispatch]);

  const upcoming = allAppointments.filter(app =>
    ['upcoming', 'today', 'scheduled', 'confirmed'].includes(app.status?.toLowerCase())
  );

  const past = allAppointments.filter(app =>
    ['completed', 'cancelled', 'past'].includes(app.status?.toLowerCase())
  );

  const appointments = activeTab === 'Upcoming' ? upcoming : past;

  const openDetails = (app) => {
    setSelectedAppointment(app);
    setShowDetails(true);
  };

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
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center justify-between mb-6">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">My Appointments</Text>
              <Text className="text-[#718096] text-xs">
                {activeTab === 'Upcoming' ? `${upcoming.length} upcoming` : `${past.length} completed`}
              </Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => onNavigate('book-appointment')}
            className="w-11 h-11 bg-[#0A6659] rounded-xl items-center justify-center shadow-lg overflow-hidden"
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Tabs */}
        <View className="flex-row bg-[#F7F9FC] p-1.5 rounded-24 border border-gray-100 shadow-inner">
          {['Upcoming', 'Past'].map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => setActiveTab(tab)}
                activeOpacity={0.8}
                className="flex-1 rounded-20 overflow-hidden"
              >
                {isActive ? (
                  <LinearGradient
                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="py-3.5 items-center shadow-lg shadow-[#0A6659]/30"
                  >
                    <Text className="text-white font-bold text-sm">{tab}</Text>
                  </LinearGradient>
                ) : (
                  <View className="py-3.5 items-center">
                    <Text className="text-[#718096] font-bold text-sm">{tab}</Text>
                  </View>
                )}
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-6" contentContainerStyle={{ paddingBottom: 120 }}>
        {appointments.map((app) => (
          <TouchableOpacity
            key={app.id}
            onPress={() => openDetails(app)}
            className="bg-white rounded-24 p-5 shadow-sm mb-4 border border-[#0A665910] overflow-hidden"
          >
            <View className="flex-row items-start mb-4">
              <View className="relative">
                <Image
                  source={{ uri: app.doctorImage || 'https://via.placeholder.com/100' }}
                  className="w-16 h-16 rounded-20 overflow-hidden"
                />
                {app.type === 'video' && (
                  <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#0A6659] rounded-lg items-center justify-center shadow-lg overflow-hidden">
                    <Video size={12} color="white" />
                  </View>
                )}
              </View>
              <View className="flex-1 ml-4">
                <Text className="text-[#2D3748] font-bold text-base">{app.doctorName}</Text>
                <Text className="text-[#718096] text-xs font-medium">{app.specialty || 'General'}</Text>
                <View className="flex-row items-center mt-1">
                  <Star size={12} color="#EAB308" fill="#EAB308" />
                  <Text className="text-[#718096] text-xs ml-1 font-bold">{app.rating || '4.9'}</Text>
                </View>
              </View>
              <View className="bg-green-50 px-2 py-0.5 rounded-lg">
                <Text className="text-green-600 text-[10px] font-bold uppercase">{app.status}</Text>
              </View>
            </View>

            <View className="bg-gray-50 rounded-2xl p-4 mb-4">
              <View className="flex-row items-center">
                <Calendar size={14} color="#718096" />
                <Text className="text-[#2D3748] text-xs font-bold ml-2">{app.date}</Text>
                <Text className="text-[#A0AEC0] mx-2">•</Text>
                <Clock size={14} color="#718096" />
                <Text className="text-[#2D3748] text-xs font-bold ml-2">{app.time}</Text>
              </View>
            </View>

            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-[#718096] text-xs font-medium">Consultation Fee</Text>
              <Text className="text-[#2D3748] font-bold">₹{app.fee || 800}</Text>
            </View>

            <View className="space-y-3 gap-3">
              {activeTab === 'Upcoming' ? (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      dispatch(setRescheduleAppointment(app));
                      onNavigate('reschedule-appointment');
                    }}
                    className="w-full bg-gray-50 border border-gray-200 py-3.5 rounded-24 items-center shadow-sm overflow-hidden"
                  >
                    <Text className="text-[#1A1A1A] font-bold text-sm">Reschedule</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => openDetails(app)}
                    className="w-full overflow-hidden rounded-24"
                  >
                    <LinearGradient
                      colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                      className="py-3.5 items-center"
                    >
                      <Text className="text-white font-bold text-sm">View Details</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                </>
              ) : (
                <>
                  <TouchableOpacity
                    onPress={() => onNavigate('book-appointment')}
                    className="w-full overflow-hidden rounded-24"
                  >
                    <LinearGradient
                      colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                      className="py-3.5 items-center"
                    >
                      <Text className="text-white font-bold text-sm">Book Again</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => openDetails(app)}
                    className="w-full bg-gray-50 border border-gray-200 py-3.5 rounded-24 items-center shadow-sm overflow-hidden"
                  >
                    <Text className="text-[#1A1A1A] font-bold text-sm">View Details</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    className="w-full bg-gray-50 border border-gray-200 py-3.5 rounded-24 items-center shadow-sm overflow-hidden"
                  >
                    <Text className="text-[#1A1A1A] font-bold text-sm">Rate & Review</Text>
                  </TouchableOpacity>
                </>
              )}
            </View>
          </TouchableOpacity>
        ))}

        {appointments.length === 0 && (
          <View className="items-center justify-center pt-20">
            <View className="w-20 h-20 bg-gray-50 rounded-full items-center justify-center mb-4">
              <Calendar size={40} color="#CBD5E0" />
            </View>
            <Text className="text-[#2D3748] font-bold text-lg">No Appointments</Text>
            <Text className="text-[#718096] text-xs mt-1">You don't have any appointments yet.</Text>
          </View>
        )}
      </ScrollView>

      {/* Details Modal */}
      <Modal visible={showDetails} transparent animationType="slide">
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}
          activeOpacity={1}
          onPress={() => setShowDetails(false)}
        >
          <View className="mt-auto bg-white rounded-t-40 p-6 pb-12 overflow-hidden">
            <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
            {selectedAppointment && (
              <View>
                <Text className="text-xl font-bold text-[#2D3748] mb-6">Appointment Details</Text>
                <View className="flex-row items-center mb-8">
                  <Image source={{ uri: selectedAppointment.doctorImage || 'https://via.placeholder.com/100' }} className="w-20 h-20 rounded-2xl" />
                  <View className="ml-4 flex-1">
                    <Text className="text-[#2D3748] font-bold text-lg">{selectedAppointment.doctorName}</Text>
                    <Text className="text-[#718096] text-sm">{selectedAppointment.specialty || 'General Medicine'}</Text>
                  </View>
                </View>

                <View className="space-y-4">
                  <View className="bg-gray-50 p-4 rounded-2xl flex-row items-center mb-3">
                    <Calendar size={20} color="#0A6659" />
                    <Text className="text-[#2D3748] font-bold ml-3">{selectedAppointment.date} • {selectedAppointment.time}</Text>
                  </View>
                  <View className="bg-gray-50 p-4 rounded-2xl flex-row items-center mb-6">
                    <MapPin size={20} color="#0A6659" />
                    <Text className="text-[#2D3748] font-bold ml-3">Mehta Clinic, Mumbai</Text>
                  </View>
                </View>

                <TouchableOpacity
                  onPress={() => setShowDetails(false)}
                  className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] py-4 rounded-[18px] items-center mt-4"
                >
                  <Text className="text-white font-bold">Close</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
