import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Modal, TextInput, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { ArrowLeft, Plus, Activity, Heart, Thermometer, TrendingUp, TrendingDown, X } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientVitals, addPatientVital } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function Vitals({ onNavigate }) {
  const dispatch = useDispatch();
  const { vitals: realVitals, loading } = useSelector((state) => state.patient);
  const [showAddModal, setShowAddModal] = useState(false);
  const [newVital, setNewVital] = useState({
    label: 'Blood Pressure',
    value: '',
    unit: 'mmHg',
    status: 'normal',
    trend: 'stable'
  });

  useEffect(() => {
    dispatch(fetchPatientVitals(PATIENT_ID));
  }, [dispatch]);

  const handleAddVital = async () => {
    if (!newVital.value) {
      Alert.alert('Error', 'Please enter a value');
      return;
    }

    try {
      const data = {
        ...newVital,
        history: [newVital.value, (parseFloat(newVital.value) - 2).toString(), (parseFloat(newVital.value) + 1).toString()]
      };
      await dispatch(addPatientVital({ patientId: PATIENT_ID, data })).unwrap();
      Alert.alert('Success', 'Vital added successfully!');
      setShowAddModal(false);
      setNewVital({ label: 'Blood Pressure', value: '', unit: 'mmHg', status: 'normal', trend: 'stable' });
    } catch (error) {
      Alert.alert('Error', 'Failed to add vital: ' + error.message);
    }
  };

  const getIcon = (label) => {
    if (label.includes('Pressure')) return Heart;
    if (label.includes('Heart')) return Activity;
    if (label.includes('Temp')) return Thermometer;
    return Activity;
  };

  const getColors = (label) => {
    if (label.includes('Pressure')) return ['#F87171', '#DC2626'];
    if (label.includes('Heart')) return ['#0A6659', '#085448'];
    if (label.includes('Temp')) return ['#FB923C', '#EA580C'];
    return ['#3B82F6', '#1E40AF'];
  };

  if (loading.vitals) {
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
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">Health Vitals</Text>
              <Text className="text-[#718096] text-xs">Track your health</Text>
            </View>
          </View>
          <TouchableOpacity
            onPress={() => setShowAddModal(true)}
            className="w-11 h-11 bg-[#0A6659] rounded-full items-center justify-center shadow-lg"
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Overall Status Card */}
        <LinearGradient
          colors={['#10B981', '#059669']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="rounded-24 p-6 shadow-lg shadow-[#10B981]/20 mb-6 overflow-hidden"
        >
          <View className="flex-row items-center mb-4">
            <View className="w-12 h-12 bg-white/20 rounded-2xl items-center justify-center border border-white/30 mr-4">
              <Activity size={24} color="white" />
            </View>
            <View>
              <Text className="text-white font-bold text-lg">Overall Status</Text>
              <Text className="text-white/80 text-sm">Vitals summary from your records</Text>
            </View>
          </View>
          <View className="flex-row items-center">
            <View className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden mr-3">
              <View className="h-full w-[100%] bg-white rounded-full" />
            </View>
            <Text className="text-white font-bold">100%</Text>
          </View>
        </LinearGradient>

        <Text className="text-[#2D3748] font-bold text-lg mb-4">Your Vitals</Text>

        <View className="space-y-4">
          {realVitals.length === 0 ? (
            <Text className="text-[#718096] text-center italic mt-4">No vitals recorded yet.</Text>
          ) : (
            realVitals.map((vital, index) => {
              const Icon = getIcon(vital.label);
              const colors = getColors(vital.label);
              return (
                <View key={vital._id || index} className="bg-white rounded-24 p-5 shadow-sm mb-4 overflow-hidden">
                  <View className="flex-row items-center justify-between mb-4">
                    <View className="flex-row items-center">
                      <LinearGradient
                        colors={colors}
                        className="w-14 h-14 rounded-2xl items-center justify-center mr-4"
                      >
                        <Icon size={24} color="white" />
                      </LinearGradient>
                      <View>
                        <Text className="text-[#2D3748] font-bold">{vital.label}</Text>
                        <View className="flex-row items-baseline">
                          <Text className="text-[#2D3748] text-lg font-bold">{vital.value}</Text>
                          <Text className="text-[#718096] text-xs ml-1">{vital.unit}</Text>
                        </View>
                      </View>
                    </View>
                    <View className="items-end">
                      <View className={`px-3 py-1 rounded-xl mb-1 ${vital.status === 'high' ? 'bg-red-50' : 'bg-green-50'}`}>
                        <Text className={`text-[10px] font-bold uppercase ${vital.status === 'high' ? 'text-red-600' : 'text-green-600'}`}>{vital.status}</Text>
                      </View>
                      <View className="flex-row items-center">
                        {vital.trend === 'up' && <TrendingUp size={12} color={vital.status === 'high' ? "#DC2626" : "#059669"} />}
                        {vital.trend === 'down' && <TrendingDown size={12} color="#2563EB" />}
                        <Text className="text-[#718096] text-[10px] uppercase font-bold ml-1">{vital.trend}</Text>
                      </View>
                    </View>
                  </View>

                  {/* History Bar Chart */}
                  {vital.history && Array.isArray(vital.history) && vital.history.length > 0 && (
                    <View className="bg-gray-50 rounded-2xl p-4">
                      <Text className="text-[#718096] text-[10px] uppercase font-bold mb-3">Previous Readings</Text>
                      <View className="flex-row justify-between items-end h-16 px-2">
                        {vital.history.map((reading, idx) => (
                          <View key={idx} className="items-center flex-1">
                            <LinearGradient
                              colors={colors}
                              className="w-8 rounded-t-lg"
                              style={{ height: 20 + idx * 10 }}
                            />
                            <Text className="text-[#718096] text-[10px] mt-1">{reading}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  )}
                </View>
              );
            })
          )}
        </View>
      </ScrollView>

      {/* Add Vital Modal */}
      <Modal visible={showAddModal} transparent animationType="slide">
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }}
          activeOpacity={1}
          onPress={() => setShowAddModal(false)}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="mt-auto"
          >
            <View className="bg-white rounded-t-40 p-6 pb-12">
              <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
              <View className="flex-row items-center justify-between mb-8">
                <Text className="text-xl font-bold text-[#2D3748]">Add New Vital</Text>
                <TouchableOpacity onPress={() => setShowAddModal(false)}>
                  <X size={20} color="#4A5568" />
                </TouchableOpacity>
              </View>

              <View className="space-y-4">
                <View>
                  <Text className="text-[#718096] text-xs font-bold mb-2 ml-1 uppercase">Vital Type</Text>
                  <View className="flex-row flex-wrap gap-2">
                    {['Blood Pressure', 'Heart Rate', 'Blood Sugar', 'Temperature'].map(label => (
                      <TouchableOpacity
                        key={label}
                        onPress={() => {
                          const unitMap = {
                            'Blood Pressure': 'mmHg',
                            'Heart Rate': 'bpm',
                            'Blood Sugar': 'mg/dL',
                            'Temperature': '°F'
                          };
                          setNewVital(prev => ({ ...prev, label, unit: unitMap[label] }));
                        }}
                        className={`px-4 py-2 rounded-xl ${newVital.label === label ? 'bg-[#0A6659]' : 'bg-gray-100'}`}
                      >
                        <Text className={`text-xs font-bold ${newVital.label === label ? 'text-white' : 'text-[#718096]'}`}>{label}</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                </View>

                <View className="mt-4">
                  <Text className="text-[#718096] text-xs font-bold mb-2 ml-1 uppercase">Value ({newVital.unit})</Text>
                  <TextInput
                    value={newVital.value}
                    onChangeText={(val) => setNewVital(prev => ({ ...prev, value: val }))}
                    placeholder="Enter value..."
                    keyboardType="numeric"
                    className="bg-gray-50 p-4 rounded-xl text-[#2D3748] font-bold"
                  />
                </View>

                <TouchableOpacity
                  onPress={handleAddVital}
                  className="mt-6 overflow-hidden rounded-24"
                >
                  <LinearGradient
                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    className="py-4 items-center"
                  >
                    <Text className="text-white font-bold">Save Vital</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </View>
            </View>
          </KeyboardAvoidingView>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
