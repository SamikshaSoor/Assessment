import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, FileText, Calendar, Pill, ChevronRight, Plus, Upload } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientPrescriptions } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function Prescriptions({ onNavigate }) {
  const [showImportOptions, setShowImportOptions] = useState(false);
  const dispatch = useDispatch();
  const { prescriptions, loading } = useSelector((state) => state.patient);

  useEffect(() => {
    dispatch(fetchPatientPrescriptions(PATIENT_ID));
  }, [dispatch]);

  if (loading.prescriptions) {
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
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">My Prescriptions</Text>
            <Text className="text-[#718096] text-xs">View your medical records</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="flex-row items-center justify-between mb-4">
          <Text className="text-[#2D3748] font-bold text-lg">Recent Records</Text>
          <TouchableOpacity
            onPress={() => setShowImportOptions(true)}
            className="overflow-hidden rounded-full"
          >
            <LinearGradient
              colors={['#0A6659', '#0D8B7A', '#00D9FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="flex-row items-center px-4 py-2"
            >
              <Plus size={16} color="white" />
              <Text className="text-white text-xs font-bold ml-1">Import</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        <View className="space-y-3">
          {prescriptions.length === 0 ? (
            <View className="py-10 items-center">
              <Text className="text-[#A0AEC0] font-bold">No prescriptions found</Text>
            </View>
          ) : (
            prescriptions.map((prescription) => (
              <TouchableOpacity
                key={prescription._id || prescription.id}
                onPress={() => onNavigate('prescription-view')}
                className="bg-white rounded-24 p-5 shadow-sm mb-3 overflow-hidden"
              >
                <View className="flex-row items-start justify-between mb-4">
                  <View className="flex-row items-center">
                    <LinearGradient
                      colors={prescription.status === 'active' ? ['#0A6659', '#0D8B7A'] : ['#F3F4F6', '#E5E7EB']}
                      className="w-12 h-12 rounded-xl items-center justify-center"
                    >
                      <FileText size={20} color={prescription.status === 'active' ? 'white' : '#718096'} />
                    </LinearGradient>
                    <View className="ml-3">
                      <Text className="text-[#2D3748] font-bold">{prescription.diagnosis || 'General Checkup'}</Text>
                      <Text className="text-[#718096] text-sm">{prescription.doctorName || 'Dr. Mehta'}</Text>
                    </View>
                  </View>
                  <ChevronRight size={20} color="#CBD5E0" />
                </View>

                <View className="flex-row items-center justify-between pt-3 border-t border-gray-50">
                  <View className="flex-row items-center">
                    <Calendar size={14} color="#718096" />
                    <Text className="text-[#718096] text-xs ml-1 mr-4">{new Date(prescription.date).toDateString()}</Text>
                    <Pill size={14} color="#718096" />
                    <Text className="text-[#718096] text-xs ml-1">{prescription.medicines?.length || 0} meds</Text>
                  </View>
                  <View className={`px-3 py-1 rounded-full ${prescription.status === 'active' ? 'bg-green-50' : 'bg-gray-100'}`}>
                    <Text className={`text-[10px] font-bold ${prescription.status === 'active' ? 'text-green-600' : 'text-[#718096]'}`}>
                      {(prescription.status || 'Completed').toUpperCase()}
                    </Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Import Modal Placeholder */}
      {showImportOptions && (
        <TouchableOpacity
          activeOpacity={1}
          onPress={() => setShowImportOptions(false)}
          className="absolute inset-0 bg-black/40 z-50 flex-end"
        >
          <View className="bg-white rounded-t-32 w-full p-6 mt-auto overflow-hidden">
            <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
            <Text className="text-[#2D3748] text-xl font-bold mb-1">Import Prescription</Text>
            <Text className="text-[#718096] text-sm mb-6">Choose how you received your record</Text>

            <TouchableOpacity className="mb-4">
              <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                className="flex-row items-center p-5 rounded-24 shadow-lg overflow-hidden"
              >
                <View className="w-12 h-12 bg-white/20 rounded-xl items-center justify-center mr-4 overflow-hidden">
                  <Upload size={24} color="white" />
                </View>
                <View>
                  <Text className="text-white font-bold text-lg">Upload PDF</Text>
                  <Text className="text-white/80 text-sm">From WhatsApp or Email</Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowImportOptions(false)}
              className="w-full bg-gray-100 py-4 rounded-24 items-center overflow-hidden"
            >
              <Text className="text-[#4A5568] font-bold">Cancel</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}
    </View>
  );
}


