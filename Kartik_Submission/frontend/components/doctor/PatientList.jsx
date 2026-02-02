import React, { useState, useEffect } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView, TextInput, StyleSheet, Modal, ActivityIndicator } from 'react-native';
import { ArrowLeft, Search, Filter, ChevronRight, Check, MessageCircle, X, CheckSquare, Calendar, UserPlus, Clock, Users } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorPatients } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function PatientList({ onNavigate }) {
  const [selectionMode, setSelectionMode] = useState(false);
  const [selectedPatients, setSelectedPatients] = useState([]);
  const [activeFilter, setActiveFilter] = useState(0);
  const [showTemplates, setShowTemplates] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filterChips = ['All Patients', 'Today', 'Follow-up', 'New'];

  const dispatch = useDispatch();
  const { patientsList, loading } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(fetchDoctorPatients(DOCTOR_ID));
  }, [dispatch]);

  const getFilteredPatients = () => {
    let filtered = patientsList || [];

    // Filter by Category
    if (activeFilter === 1) filtered = filtered.filter(p => p.category === 'today');
    else if (activeFilter === 2) filtered = filtered.filter(p => p.category === 'followup');
    else if (activeFilter === 3) filtered = filtered.filter(p => p.category === 'new');

    // Filter by Search Query
    if (searchQuery) {
      filtered = filtered.filter(p =>
        (p.name || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.id || '').toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    return filtered;
  };

  const filteredPatients = getFilteredPatients();

  if (loading.patients) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  const handlePatientPress = (patientId) => {
    if (selectionMode) {
      toggleSelection(patientId);
    } else {
      onNavigate('history');
    }
  };

  const handlePatientLongPress = (patientId) => {
    if (!selectionMode) {
      setSelectionMode(true);
      setSelectedPatients([patientId]);
    }
  };

  const toggleSelection = (patientId) => {
    if (selectedPatients.includes(patientId)) {
      const newSelection = selectedPatients.filter(id => id !== patientId);
      setSelectedPatients(newSelection);
      if (newSelection.length === 0) setSelectionMode(false);
    } else {
      setSelectedPatients([...selectedPatients, patientId]);
    }
  };

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center justify-between mb-8">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => selectionMode ? setSelectionMode(false) : onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">{selectionMode ? 'Select Patients' : 'Patient List'}</Text>
              <Text className="text-[#718096] text-xs font-medium">
                {selectionMode ? `${selectedPatients.length} selected` : `${filteredPatients.length} ${filterChips[activeFilter]} found`}
              </Text>
            </View>
          </View>

          {selectionMode ? (
            <TouchableOpacity
              onPress={() => setShowTemplates(true)}
              className="w-11 h-11 bg-[#25D366] rounded-full items-center justify-center shadow-lg"
            >
              <MessageCircle size={20} color="white" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={() => onNavigate('add-patient')}
              className="w-11 h-11 bg-[#0A6659] rounded-2xl items-center justify-center shadow-lg shadow-[#0A6659]/30"
            >
              <UserPlus size={20} color="white" />
            </TouchableOpacity>
          )}
        </View>

        {/* Search Bar */}
        <View className="relative">
          <View className="absolute left-4 top-1/2 -mt-2.5 z-10">
            <Search size={20} color="#A0AEC0" />
          </View>
          <TextInput
            placeholder="Search by name or ID"
            placeholderTextColor="#A0AEC0"
            value={searchQuery}
            onChangeText={setSearchQuery}
            className="w-full bg-gray-50 rounded-[20px] pl-12 pr-4 py-4 text-[#2D3748] font-bold shadow-sm"
          />
        </View>
      </View>

      {/* Filter Chips */}
      <View className="px-5 py-4">
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
          {filterChips.map((chip, index) => {
            const isActive = index === activeFilter;
            return (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveFilter(index)}
                className={`px-6 py-3 rounded-20 mr-3 shadow-md ${isActive ? 'bg-[#0A6659] shadow-[#0A6659]/30' : 'bg-white shadow-black/5 border border-gray-50'}`}
              >
                <Text className={`text-sm font-bold ${isActive ? 'text-white' : 'text-[#718096]'}`}>
                  {chip}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => {
            const isSelected = selectedPatients.includes(patient.id);
            return (
              <TouchableOpacity
                key={patient.id}
                onPress={() => handlePatientPress(patient.id)}
                onLongPress={() => handlePatientLongPress(patient.id)}
                activeOpacity={0.9}
                className={`bg-white rounded-32 p-5 shadow-sm mb-4 flex-row items-center border-2 overflow-hidden ${isSelected ? 'border-[#0A6659]' : 'border-transparent'}`}
              >
                <View className="relative">
                  <Image
                    source={{ uri: patient.image }}
                    className="w-16 h-16 rounded-2xl shadow-sm border border-gray-100"
                  />
                  {selectionMode && (
                    <View className="absolute -top-1 -right-1">
                      {isSelected ? (
                        <LinearGradient
                          colors={['#0A6659', '#00D9FF']}
                          className="w-6 h-6 rounded-full items-center justify-center border-2 border-white"
                        >
                          <Check size={14} color="white" />
                        </LinearGradient>
                      ) : (
                        <View className="w-6 h-6 bg-white rounded-full border-2 border-gray-200" />
                      )}
                    </View>
                  )}
                  <View className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${patient.status === 'new' ? 'bg-blue-400' : 'bg-green-400'}`} />
                </View>
                <View className="flex-1 ml-4">
                  <View className="flex-row items-center justify-between mb-1">
                    <Text className="text-[#2D3748] font-bold text-base">{patient.name}</Text>
                    <Text className="text-[#A0AEC0] text-[10px] font-black uppercase tracking-wider">{patient.id}</Text>
                  </View>
                  <Text className="text-[#718096] text-[13px] font-medium">
                    {patient.age} years • {patient.condition}
                  </Text>
                  <View className="flex-row items-center mt-2 bg-gray-50 self-start px-2 py-1 rounded-lg">
                    <Clock size={12} color="#A0AEC0" />
                    <Text className="text-[#A0AEC0] text-[10px] font-bold ml-1.5 uppercase tracking-wide">Last Visit: {patient.lastVisit}</Text>
                  </View>
                </View>
                {!selectionMode && <ChevronRight size={20} color="#CBD5E0" />}
              </TouchableOpacity>
            );
          })
        ) : (
          <View className="items-center py-20">
            <View className="w-20 h-20 bg-gray-50 rounded-full items-center justify-center mb-4">
              <Users size={40} color="#CBD5E0" />
            </View>
            <Text className="text-[#A0AEC0] font-bold">No patients found</Text>
          </View>
        )}
      </ScrollView>

      {/* WhatsApp Templates Modal */}
      <Modal visible={showTemplates} transparent animationType="slide">
        <TouchableOpacity
          style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.6)' }}
          activeOpacity={1}
          onPress={() => setShowTemplates(false)}
        >
          <View className="mt-auto bg-white rounded-t-[40px] p-8 pb-12 shadow-2xl overflow-hidden">
            <View className="w-12 h-1.5 bg-gray-100 rounded-full self-center mb-8" />
            <Text className="text-2xl font-black text-[#2D3748] mb-2">WhatsApp Templates</Text>
            <Text className="text-[#718096] font-medium mb-8">Ready to send to {selectedPatients.length} selected patients</Text>

            <TouchableOpacity className="bg-emerald-50 border border-emerald-100 p-6 rounded-[32px] mb-4">
              <View className="flex-row items-center mb-2">
                <MessageCircle size={18} color="#0A6659" />
                <Text className="text-[#0A6659] font-black ml-2 uppercase text-xs tracking-widest">Appointment Reminder</Text>
              </View>
              <Text className="text-[#718096] text-sm leading-5 font-medium">"Hello, this is a reminder for your medical appointment scheduled for tomorrow..."</Text>
            </TouchableOpacity>

            <TouchableOpacity className="bg-indigo-50 border border-indigo-100 p-6 rounded-[32px] mb-8">
              <View className="flex-row items-center mb-2">
                <MessageCircle size={18} color="#4F46E5" />
                <Text className="text-[#4F46E5] font-black ml-2 uppercase text-xs tracking-widest">Follow-up Check</Text>
              </View>
              <Text className="text-[#718096] text-sm leading-5 font-medium">"Hi, just checking in on your recovery. Please let us know if you have any questions..."</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowTemplates(false)}
              className="bg-gray-50 py-5 rounded-28 items-center"
            >
              <Text className="text-[#2D3748] font-bold text-lg">Close</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
