import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Alert, Linking } from 'react-native';
import { ArrowLeft, FileText, Download, Eye, Calendar, Heart, Droplet, Pill } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientRecords, fetchPatientVitals, uploadPatientDocument } from '../../store/slices/patientSlice';
import * as DocumentPicker from 'expo-document-picker';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function MyHealthRecords({ onNavigate }) {
  const dispatch = useDispatch();
  const { records, vitals, loading } = useSelector((state) => state.patient);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    dispatch(fetchPatientRecords(PATIENT_ID));
    dispatch(fetchPatientVitals(PATIENT_ID));
  }, [dispatch]);

  const handleUpload = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setUploading(true);
        const file = result.assets[0];

        const data = {
          name: file.name,
          type: file.mimeType?.includes('pdf') ? 'Prescription' : 'Lab Report',
          size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
          date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
          fileUrl: file.uri,
          extension: file.name.split('.').pop().toUpperCase()
        };

        await dispatch(uploadPatientDocument({ patientId: PATIENT_ID, data })).unwrap();
        Alert.alert('Success', 'Document uploaded successfully!');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to upload document: ' + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleView = (url) => {
    if (url) {
      Linking.openURL(url).catch(err => Alert.alert('Error', 'Cannot open URL'));
    } else {
      Alert.alert('Info', 'Document preview not available');
    }
  };

  if (loading.records || loading.vitals || uploading) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
        {uploading && <Text className="mt-4 text-[#0A6659] font-bold">Uploading document...</Text>}
      </View>
    );
  }

  // Helper to map vitals to UI format
  const getVitalValue = (label) => {
    const vital = vitals.find(v => v.label.toLowerCase().includes(label.toLowerCase()));
    return vital ? `${vital.value}` : '--';
  };

  const displayVitals = [
    { label: 'Blood Pressure', value: getVitalValue('Pressure'), unit: 'mmHg', color: ['#EF4444', '#DC2626'] },
    { label: 'Heart Rate', value: getVitalValue('Heart'), unit: 'bpm', color: ['#EC4899', '#DB2777'] },
    { label: 'Blood Sugar', value: getVitalValue('Sugar'), unit: 'mg/dL', color: ['#3B82F6', '#2563EB'] },
    { label: 'Temperature', value: getVitalValue('Temp'), unit: '°F', color: ['#F97316', '#EA580C'] }
  ];

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Header */}
        <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('profile')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">My Health Records</Text>
              <Text className="text-[#718096] text-xs">All your medical documents</Text>
            </View>
          </View>
        </View>

        {/* Latest Vitals */}
        <View className="px-5 pt-6">
          <Text className="text-[#2D3748] font-bold text-lg mb-4">Latest Vitals</Text>
          <View className="flex-row flex-wrap justify-between">
            {displayVitals.map((vital, index) => (
              <View key={index} className="w-[48%] bg-white rounded-20 p-4 shadow-sm mb-4 overflow-hidden">
                <LinearGradient
                  colors={vital.color}
                  className="w-10 h-10 rounded-xl items-center justify-center mb-3 overflow-hidden"
                >
                  <Heart size={18} color="white" />
                </LinearGradient>
                <Text className="text-[#718096] text-[10px] uppercase font-bold mb-1">{vital.label}</Text>
                <View className="flex-row items-baseline">
                  <Text className="text-[#2D3748] font-bold text-base">{vital.value}</Text>
                  <Text className="text-[#A0AEC0] text-[10px] ml-1">{vital.unit}</Text>
                </View>
              </View>
            ))}
          </View>

          {/* Medical Records */}
          <Text className="text-[#2D3748] font-bold text-lg mt-4 mb-4">Medical Documents</Text>
          <View className="space-y-4">
            {records.length === 0 ? (
              <Text className="text-[#718096] text-center italic mt-2">No documents found.</Text>
            ) : (
              records.map((record) => (
                <View key={record._id || record.id} className="bg-white rounded-24 p-5 shadow-sm mb-4 overflow-hidden">
                  <View className="flex-row items-start mb-4">
                    <LinearGradient
                      colors={record.type === 'Lab Report' ? ['#EF4444', '#DB2777'] : ['#3B82F6', '#9333EA']}
                      className="w-12 h-12 rounded-16 items-center justify-center mr-4 overflow-hidden"
                    >
                      {record.type === 'Lab Report' ? <Droplet size={22} color="white" /> : <Pill size={22} color="white" />}
                    </LinearGradient>
                    <View className="flex-1">
                      <Text className="text-[#2D3748] font-bold text-sm mb-1">{record.title}</Text>
                      <Text className="text-[#718096] text-xs mb-1">{record.doctorName || 'Dr. Mehta'}</Text>
                      <View className="flex-row items-center">
                        <Calendar size={12} color="#A0AEC0" />
                        <Text className="text-[#A0AEC0] text-[10px] ml-1">{new Date(record.date || Date.now()).toDateString()}</Text>
                        <Text className="text-[#A0AEC0] text-[10px] mx-2">•</Text>
                        <Text className="text-[#A0AEC0] text-[10px]">{record.fileSize || '1MB'}</Text>
                      </View>
                    </View>
                  </View>

                  {/* Action Buttons */}
                  <View className="flex-row pt-4 border-t border-gray-50 space-x-3">
                    <TouchableOpacity
                      onPress={() => handleView(record.fileUrl)}
                      className="flex-1 bg-gray-50 py-3 rounded-xl flex-row items-center justify-center"
                    >
                      <Eye size={16} color="#4A5568" />
                      <Text className="text-[#4A5568] font-bold text-xs ml-2">View</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                      onPress={() => handleView(record.fileUrl)}
                      className="flex-1 overflow-hidden rounded-xl"
                    >
                      <LinearGradient
                        colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        className="py-3 flex-row items-center justify-center"
                      >
                        <Download size={16} color="white" />
                        <Text className="text-white font-bold text-xs ml-2">Download</Text>
                      </LinearGradient>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>

          {/* Upload New Document */}
          <TouchableOpacity
            onPress={handleUpload}
            className="w-full mt-6 bg-white border-2 border-dashed border-gray-200 rounded-24 p-6 items-center overflow-hidden"
          >
            <LinearGradient
              colors={['#0A6659', '#00D9FF']}
              className="w-14 h-14 rounded-2xl items-center justify-center mb-3 shadow-lg shadow-[#0A6659]/30 overflow-hidden"
            >
              <FileText size={24} color="white" />
            </LinearGradient>
            <Text className="text-[#2D3748] font-bold">Upload New Document</Text>
            <Text className="text-[#718096] text-xs mt-1">Add medical reports, prescriptions, etc.</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
