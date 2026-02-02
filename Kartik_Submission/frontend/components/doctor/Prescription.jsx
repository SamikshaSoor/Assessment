import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Modal, StyleSheet } from 'react-native';
import { ArrowLeft, FileText, Share2, Download, Phone, Mail } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function Prescription({ onNavigate }) {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const prescriptionCode = "RX2026-001";

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('treatment')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">Prescription</Text>
              <Text className="text-[#718096] text-xs">Ready to share</Text>
            </View>
          </View>
          <View className="w-11 h-11 bg-[#0A6659] rounded-full items-center justify-center">
            <FileText size={20} color="white" />
          </View>
        </View>
      </View>

      <View className="px-5 pt-10 pb-4 flex-row space-x-3">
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
                <Text className="text-white font-bold ml-2">Share PDF</Text>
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
        <View className="bg-white rounded-32 shadow-lg overflow-hidden border-2 border-gray-50">
          {/* Header */}
          <View className="border-b-4 border-[#0A6659] p-6">
            <View className="flex-row justify-between mb-4">
              <View className="flex-1">
                <Text className="text-[#0A6659] text-2xl font-bold">Dr. Rajesh Mehta</Text>
                <Text className="text-[#718096] text-xs mt-1">MBBS, MD (General Medicine)</Text>
                <Text className="text-[#718096] text-xs">Reg. No: MH-2023-12345</Text>
              </View>
              <View className="w-16 h-16 bg-emerald-50 rounded-2xl items-center justify-center">
                 <FileText size={32} color="#0A6659" />
              </View>
            </View>
            <Text className="text-[#A0AEC0] text-[10px] leading-4">
              Mehta Clinic, Shop No. 12, Ground Floor, Green Park, Mumbai - 400001
            </Text>
          </View>

          {/* Patient Details */}
          <LinearGradient colors={['#F0FDF4', '#ECFEFF']} className="p-6">
             <Text className="text-[#0A6659] font-bold mb-4">Patient Information</Text>
             <View className="flex-row flex-wrap justify-between">
                <View className="w-[48%] mb-3">
                    <Text className="text-[#718096] text-[10px] uppercase font-bold">Name</Text>
                    <Text className="text-[#2D3748] font-bold">Rajesh Kumar</Text>
                </View>
                <View className="w-[48%] mb-3 text-right">
                    <Text className="text-[#718096] text-[10px] uppercase font-bold">Age/Gender</Text>
                    <Text className="text-[#2D3748] font-bold">45 yrs / Male</Text>
                </View>
                <View className="w-[48%] mb-3">
                    <Text className="text-[#718096] text-[10px] uppercase font-bold">Date</Text>
                    <Text className="text-[#2D3748] font-bold">Jan 7, 2026</Text>
                </View>
                <View className="w-[48%] mb-3 text-right">
                    <Text className="text-[#718096] text-[10px] uppercase font-bold">ID</Text>
                    <Text className="text-[#2D3748] font-bold">#P12345</Text>
                </View>
             </View>
          </LinearGradient>

          {/* Rx Section */}
          <View className="p-6">
            <View className="flex-row items-center mb-6">
                <View className="w-1.5 h-6 bg-[#0A6659] rounded-full mr-3" />
                <Text className="text-[#0A6659] font-bold text-2xl italic">Rx</Text>
            </View>

            {/* Medicine 1 */}
            <View className="bg-emerald-50 rounded-2xl p-4 mb-4 border border-emerald-100">
                <Text className="text-[#2D3748] font-bold">1. Paracetamol 500mg</Text>
                <Text className="text-[#718096] text-xs mb-3">Tablet</Text>
                <View className="flex-row justify-between">
                    <View>
                        <Text className="text-[#718096] text-[10px]">Dosage</Text>
                        <Text className="text-[#2D3748] font-bold">1-0-1</Text>
                    </View>
                    <View>
                        <Text className="text-[#718096] text-[10px]">Timing</Text>
                        <Text className="text-[#2D3748] font-bold">After meals</Text>
                    </View>
                    <View>
                        <Text className="text-[#718096] text-[10px]">Duration</Text>
                        <Text className="text-[#2D3748] font-bold">5 days</Text>
                    </View>
                </View>
            </View>

            {/* Medicine 2 */}
            <View className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
                <Text className="text-[#2D3748] font-bold">2. Cetirizine 10mg</Text>
                <Text className="text-[#718096] text-xs mb-3">Tablet</Text>
                <View className="flex-row justify-between">
                    <View>
                        <Text className="text-[#718096] text-[10px]">Dosage</Text>
                        <Text className="text-[#2D3748] font-bold">0-0-1</Text>
                    </View>
                    <View>
                        <Text className="text-[#718096] text-[10px]">Timing</Text>
                        <Text className="text-[#2D3748] font-bold">Before bed</Text>
                    </View>
                    <View>
                        <Text className="text-[#718096] text-[10px]">Duration</Text>
                        <Text className="text-[#2D3748] font-bold">3 days</Text>
                    </View>
                </View>
            </View>
          </View>

          {/* Advice */}
          <View className="p-6 border-t border-gray-50">
             <Text className="text-[#0A6659] font-bold mb-3">Treatment & Advice</Text>
             <Text className="text-[#2D3748] text-sm leading-5">
                • Adequate rest for 3-5 days{"\n"}
                • Drink plenty of fluids{"\n"}
                • Steam inhalation twice daily{"\n"}
                • Avoid cold beverages
             </Text>
          </View>

          {/* Footer */}
          <View className="bg-gray-50 p-6 items-center">
             <Text className="text-[#A0AEC0] text-[10px] mb-3 uppercase font-bold tracking-widest">Prescription Reference</Text>
             <LinearGradient colors={['#0A6659', '#0D8B7A']} className="px-8 py-3 rounded-full">
                <Text className="text-white font-mono font-bold text-lg">{prescriptionCode}</Text>
             </LinearGradient>
             <Text className="text-[#CBD5E0] text-[10px] mt-4 text-center">
                This is a computer-generated prescription and does not require a physical signature.
             </Text>
          </View>
        </View>
      </ScrollView>

      {/* Share Modal */}
      <Modal
        visible={showShareOptions}
        transparent
        animationType="slide"
        onRequestClose={() => setShowShareOptions(false)}
      >
        <TouchableOpacity 
            style={{ flex: 1, backgroundColor: 'rgba(0,0,0,0.5)' }} 
            activeOpacity={1} 
            onPress={() => setShowShareOptions(false)}
        >
            <View className="mt-auto bg-white rounded-t-40 p-6 pb-12 overflow-hidden">
                <View className="w-12 h-1.5 bg-gray-200 rounded-full self-center mb-6" />
                <Text className="text-xl font-bold text-[#2D3748] mb-1">Share Prescription</Text>
                <Text className="text-[#718096] mb-8">Choose your preferred method</Text>
                
                <TouchableOpacity className="bg-green-500 rounded-[24px] p-5 flex-row items-center mb-4">
                    <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center mr-4">
                        <Phone size={24} color="white" />
                    </View>
                    <View>
                        <Text className="text-white font-bold text-lg">Send via WhatsApp</Text>
                        <Text className="text-white/80 text-xs">Direct to patient's mobile</Text>
                    </View>
                </TouchableOpacity>

                <TouchableOpacity className="bg-blue-500 rounded-[24px] p-5 flex-row items-center mb-4">
                    <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center mr-4">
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
