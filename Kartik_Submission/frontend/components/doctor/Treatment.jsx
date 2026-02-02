import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, StyleSheet } from 'react-native';
import { ArrowLeft, Mic, Sparkles, Plus, Calendar, Pill, X, Clock, Printer, FileText } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function Treatment({ onNavigate }) {
  const [medicines, setMedicines] = useState([
    {
      id: 1,
      name: 'Paracetamol 500mg',
      dosage: '500mg',
      frequency: '1-0-1 after meals',
      duration: '5 days',
      color: '#10B981'
    },
    {
      id: 2,
      name: 'Cetirizine 10mg',
      dosage: '10mg',
      frequency: '0-0-1 before bed',
      duration: '3 days',
      color: '#3B82F6'
    }
  ]);

  const [showAddMedicine, setShowAddMedicine] = useState(false);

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
              <Text className="text-[#2D3748] text-xl font-bold">Treatment Plan</Text>
              <Text className="text-[#718096] text-xs">Rajesh Kumar • 45 yrs</Text>
            </View>
          </View>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop" }}
            className="w-11 h-11 rounded-full"
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* AI Summary */}
        <View className="bg-emerald-50 rounded-24 p-5 border-2 border-emerald-100 mb-6 overflow-hidden">
          <View className="flex-row items-center mb-3">
            <LinearGradient
              colors={['#0A6659', '#085448']}
              className="w-10 h-10 rounded-xl items-center justify-center mr-3"
            >
              <Sparkles size={20} color="white" />
            </LinearGradient>
            <View>
              <Text className="text-[#2D3748] font-bold">AI Summary</Text>
              <Text className="text-[#718096] text-[10px]">Based on patient history</Text>
            </View>
          </View>
          <Text className="text-[#4A5568] text-sm leading-5">
            Patient shows symptoms of viral fever. Blood pressure and vitals are normal. Recommend rest, hydration, and symptomatic treatment.
          </Text>
        </View>

        {/* Input Sections */}
        <View className="space-y-4 mb-6">
          <View>
            <Text className="text-[#2D3748] font-bold mb-2 ml-1">Vitals</Text>
            <TextInput
              placeholder="Enter BP, Temp, Pulse..."
              multiline
              className="bg-white rounded-20 p-4 min-h-[80px] text-[#2D3748] shadow-sm overflow-hidden"
            />
          </View>

          <View>
            <Text className="text-[#2D3748] font-bold mb-2 ml-1">Observation</Text>
            <View className="bg-white rounded-20 shadow-sm overflow-hidden">
              <TextInput
                placeholder="Findings & observations..."
                multiline
                className="p-4 min-h-[100px] text-[#2D3748]"
              />
              <View className="flex-row justify-end p-3 space-x-2">
                <TouchableOpacity className="w-10 h-10 bg-emerald-50 rounded-xl items-center justify-center">
                  <Mic size={18} color="#0A6659" />
                </TouchableOpacity>
                <TouchableOpacity className="w-10 h-10 bg-blue-50 rounded-xl items-center justify-center">
                  <Sparkles size={18} color="#2563EB" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View>
            <Text className="text-[#2D3748] font-bold mb-2 ml-1">Advice</Text>
            <View className="bg-white rounded-20 shadow-sm overflow-hidden">
                <TextInput
                placeholder="Medical advice & guidance..."
                multiline
                className="p-4 min-h-[80px] text-[#2D3748]"
                />
            </View>
          </View>
        </View>

        {/* Prescription */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-[#2D3748] font-bold text-lg">Prescription</Text>
            <TouchableOpacity 
              onPress={() => setShowAddMedicine(true)}
              className="bg-[#0A6659] px-4 py-2 rounded-xl flex-row items-center"
            >
              <Plus size={16} color="white" />
              <Text className="text-white font-bold text-xs ml-1">Add Medicine</Text>
            </TouchableOpacity>
          </View>

          <View className="space-y-3">
            {medicines.map((med) => (
              <View key={med.id} className="bg-white rounded-20 p-4 shadow-sm mb-3 overflow-hidden">
                <View className="flex-row items-center justify-between mb-2">
                  <View className="flex-row items-center">
                    <View className="w-10 h-10 rounded-xl bg-emerald-50 items-center justify-center mr-3">
                      <Pill size={18} color={med.color} />
                    </View>
                    <View>
                      <Text className="text-[#2D3748] font-bold text-sm">{med.name}</Text>
                      <Text className="text-[#718096] text-[10px]">{med.frequency}</Text>
                    </View>
                  </View>
                   <TouchableOpacity>
                    <Text className="text-red-400 text-[10px] font-bold">Remove</Text>
                   </TouchableOpacity>
                </View>
                <View style={{ backgroundColor: med.color + '10' }} className="rounded-xl px-3 py-1.5 flex-row items-center">
                    <Clock size={12} color={med.color} />
                    <Text style={{ color: med.color }} className="text-[10px] font-bold ml-1">Duration: {med.duration}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Next Visit */}
        <View className="mb-8">
            <Text className="text-[#2D3748] font-bold mb-2 ml-1">Next Visit</Text>
            <View className="bg-white rounded-20 p-4 shadow-sm flex-row items-center justify-between overflow-hidden">
                <View className="flex-row items-center">
                    <View className="w-11 h-11 bg-emerald-50 rounded-xl items-center justify-center mr-3">
                        <Calendar size={20} color="#0A6659" />
                    </View>
                    <View>
                        <Text className="text-[#2D3748] font-bold text-sm">Schedule Follow-up</Text>
                        <Text className="text-[#718096] text-xs">Dec 15, 2025 • 10:00 AM</Text>
                    </View>
                </View>
                <TouchableOpacity className="bg-emerald-50 px-4 py-2 rounded-xl">
                    <Text className="text-[#0A6659] font-bold text-xs">Change</Text>
                </TouchableOpacity>
            </View>
        </View>

        {/* Action Button */}
        <TouchableOpacity 
            onPress={() => onNavigate('prescription')}
            className="overflow-hidden rounded-24 shadow-lg shadow-[#0A6659]/30"
        >
            <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                className="flex-row items-center justify-center py-5"
            >
                <Printer size={20} color="white" />
                <Text className="text-white font-bold text-lg ml-2">Save & Print</Text>
            </LinearGradient>
        </TouchableOpacity>
      </ScrollView>

      {/* Basic Medicine Modal Placeholder */}
      {showAddMedicine && (
          <TouchableOpacity 
            activeOpacity={1}
            onPress={() => setShowAddMedicine(false)}
            className="absolute inset-0 bg-black/40 z-50 flex-end"
          >
            <View className="bg-white rounded-t-32 w-full p-6 mt-auto overflow-hidden">
                <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
                <View className="flex-row items-center justify-between mb-6">
                    <Text className="text-[#2D3748] text-xl font-bold">Add Medicine</Text>
                    <TouchableOpacity onPress={() => setShowAddMedicine(false)}>
                        <X size={20} color="#4A5568" />
                    </TouchableOpacity>
                </View>
                
                <View className="space-y-4">
                    <TextInput placeholder="Medicine Name" className="bg-gray-50 p-4 rounded-xl text-[#2D3748] mb-3" />
                    <TextInput placeholder="Dosage (e.g. 500mg)" className="bg-gray-50 p-4 rounded-xl text-[#2D3748] mb-3" />
                    <TextInput placeholder="Duration (days)" className="bg-gray-50 p-4 rounded-xl text-[#2D3748] mb-6" />
                    
                    <View className="flex-row space-x-3 mt-4">
                        <TouchableOpacity 
                            onPress={() => setShowAddMedicine(false)}
                            className="flex-1 bg-gray-100 py-4 rounded-2xl items-center mr-2"
                        >
                            <Text className="text-[#4A5568] font-bold">Cancel</Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-1 overflow-hidden rounded-2xl">
                            <LinearGradient
                                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                                className="py-4 items-center"
                            >
                                <Text className="text-white font-bold">Add</Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
          </TouchableOpacity>
      )}
    </View>
  );
}
