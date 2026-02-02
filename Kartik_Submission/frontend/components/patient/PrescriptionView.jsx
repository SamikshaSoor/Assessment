import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Image, Modal, StyleSheet } from 'react-native';
import { ArrowLeft, FileText, Download, Phone, Mail, Share2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function PrescriptionView({ onNavigate }) {
  const [showShareOptions, setShowShareOptions] = useState(false);

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('prescriptions')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">Prescription Details</Text>
              <Text className="text-[#718096] text-xs">January 7, 2026</Text>
            </View>
          </View>
          <LinearGradient
            colors={['#0A6659', '#0D8B7A']}
            className="w-11 h-11 rounded-full items-center justify-center"
          >
            <FileText size={20} color="white" />
          </LinearGradient>
        </View>
      </View>

      {/* Action Buttons */}
      <View className="px-5 pt-6 pb-4 flex-row space-x-3">
        <TouchableOpacity
          onPress={() => setShowShareOptions(true)}
          className="flex-1 overflow-hidden rounded-24 shadow-lg shadow-[#0A6659]/30"
        >
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-4 flex-row items-center justify-center overflow-hidden"
          >
            <Share2 size={18} color="white" />
            <Text className="text-white font-bold ml-2">Share</Text>
          </LinearGradient>
        </TouchableOpacity>
        <TouchableOpacity
          className="flex-1 bg-white border-2 border-gray-100 py-4 rounded-24 shadow-sm flex-row items-center justify-center overflow-hidden"
        >
          <Download size={18} color="#2D3748" />
          <Text className="text-[#2D3748] font-bold ml-2">Download</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1 px-5 pt-4" contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="bg-white rounded-24 shadow-lg overflow-hidden border-2 border-gray-50">
          {/* Letterhead */}
          <View className="border-b-4 border-[#0A6659] p-6">
            <View className="flex-row justify-between mb-4">
              <View className="flex-1">
                <Text className="text-[#0A6659] text-2xl font-bold">Dr. Rajesh Mehta</Text>
                <Text className="text-[#718096] text-xs mt-1">MBBS, MD (General Medicine)</Text>
                <Text className="text-[#718096] text-xs font-medium">Reg. No: MH-2023-12345</Text>
              </View>
              <LinearGradient colors={['#0A6659', '#0D8B7A']} className="w-16 h-16 rounded-2xl items-center justify-center">
                 <FileText size={32} color="white" />
              </LinearGradient>
            </View>
            <Text className="text-[#718096] text-[10px] leading-4">
              Mehta Clinic, Shop No. 12, Ground Floor, Green Park, Mumbai - 400001
            </Text>
          </View>

          {/* Patient Info */}
          <LinearGradient colors={['#F0FDF4', '#ECFEFF']} className="p-6">
            <Text className="text-[#0A6659] font-bold mb-4">Patient Information</Text>
            <View className="flex-row flex-wrap justify-between">
                {[
                    { l: 'Name', v: 'Arjun Sharma' },
                    { l: 'Age/Gender', v: '28 yrs / Male' },
                    { l: 'Date', v: 'Jan 7, 2026' },
                    { l: 'Patient ID', v: '#P67890' }
                ].map((item, i) => (
                    <View key={i} className="w-[48%] mb-3">
                        <Text className="text-[#718096] text-[10px] uppercase font-bold">{item.l}</Text>
                        <Text className="text-[#2D3748] font-bold text-sm">{item.v}</Text>
                    </View>
                ))}
            </View>
          </LinearGradient>

          {/* Rx Section */}
          <View className="p-6">
            <View className="flex-row items-center mb-6">
                <View className="w-1.5 h-6 bg-[#0A6659] rounded-full mr-3" />
                <Text className="text-[#0A6659] font-bold text-2xl italic">Rx</Text>
            </View>

            {[
                { n: 'Paracetamol 500mg', c: 'Tablet', d: '1-0-1', t: 'After meals', dur: '5 days', bg: '#F0FDF4', border: '#DCFCE7' },
                { n: 'Cetirizine 10mg', c: 'Tablet', d: '0-0-1', t: 'Before bed', dur: '3 days', bg: '#EFF6FF', border: '#DBEAFE' }
            ].map((med, i) => (
                <View key={i} style={{ backgroundColor: med.bg, borderColor: med.border }} className="rounded-2xl p-4 mb-4 border">
                    <Text className="text-[#2D3748] font-bold text-sm">{i+1}. {med.n}</Text>
                    <Text className="text-[#718096] text-xs mb-3">{med.c}</Text>
                    <View className="flex-row justify-between">
                         <View>
                            <Text className="text-[#718096] text-[10px] uppercase font-bold">Dosage</Text>
                            <Text className="text-[#2D3748] font-bold text-xs">{med.d}</Text>
                         </View>
                         <View>
                            <Text className="text-[#718096] text-[10px] uppercase font-bold">Timing</Text>
                            <Text className="text-[#2D3748] font-bold text-xs">{med.t}</Text>
                         </View>
                         <View>
                            <Text className="text-[#718096] text-[10px] uppercase font-bold">Duration</Text>
                            <Text className="text-[#2D3748] font-bold text-xs">{med.dur}</Text>
                         </View>
                    </View>
                </View>
            ))}
          </View>

          {/* Footer Card */}
          <View className="bg-gray-50 p-6 items-center">
             <Text className="text-[#A0AEC0] text-[10px] mb-3 uppercase font-bold tracking-widest text-center">Prescription Reference</Text>
             <LinearGradient colors={['#0A6659', '#0D8B7A']} className="px-8 py-3 rounded-full">
                <Text className="text-white font-mono font-bold text-lg">RX2026-001</Text>
             </LinearGradient>
             <Text className="text-[#CBD5E0] text-[10px] mt-4 text-center">
                This is a computer-generated prescription and does not require a physical signature.
             </Text>
          </View>
        </View>
      </ScrollView>

      {/* Share Modal */}
      <Modal visible={showShareOptions} transparent animationType="slide">
        <TouchableOpacity 
            style={{flex: 1, backgroundColor: 'rgba(0,0,0,0.5)'}} 
            activeOpacity={1} 
            onPress={() => setShowShareOptions(false)}
        >
            <View className="mt-auto bg-white rounded-t-40 p-6 pb-12 overflow-hidden">
                <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
                <Text className="text-xl font-bold text-[#2D3748] mb-1">Share Prescription</Text>
                
                <TouchableOpacity className="bg-green-500 rounded-[24px] p-5 flex-row items-center mb-4 mt-4">
                    <View className="w-12 h-12 bg-white/20 rounded-xl items-center justify-center mr-4">
                        <Phone size={24} color="white" />
                    </View>
                    <View>
                        <Text className="text-white font-bold text-lg">Send via WhatsApp</Text>
                        <Text className="text-white/80 text-xs">Direct to patient's mobile</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className="bg-blue-500 rounded-[24px] p-5 flex-row items-center mb-4">
                    <View className="w-12 h-12 bg-white/20 rounded-xl items-center justify-center mr-4">
                        <Mail size={24} color="white" />
                    </View>
                    <View>
                        <Text className="text-white font-bold text-lg">Send via Email</Text>
                        <Text className="text-white/80 text-xs">Direct to patient's inbox</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity 
                    onPress={() => setShowShareOptions(false)}
                    className="bg-gray-100 py-4 rounded-2xl items-center mt-4"
                >
                    <Text className="text-[#2D3748] font-bold">Cancel</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}
