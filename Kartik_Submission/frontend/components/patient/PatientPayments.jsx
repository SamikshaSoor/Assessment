import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, Download, CheckCircle } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientPayments } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function PatientPayments({ onNavigate }) {
  const dispatch = useDispatch();
  const { payments, loading } = useSelector((state) => state.patient);

  useEffect(() => {
    dispatch(fetchPatientPayments(PATIENT_ID));
  }, [dispatch]);

  const totalSpent = payments.reduce((sum, p) => sum + (p.amount || 0), 0);

  if (loading.payments) {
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
            <Text className="text-[#2D3748] text-xl font-bold">Payment History</Text>
            <Text className="text-[#718096] text-xs">All transactions</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Total Spent Card */}
        <View className="px-5 py-6">
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            className="rounded-24 p-6 shadow-lg shadow-[#0A6659]/30 overflow-hidden"
          >
            <View className="flex-row items-center justify-between mb-2">
              <Text className="text-white/80 text-sm">Total Spent This Month</Text>
              <View className="w-11 h-11 bg-white/20 rounded-xl items-center justify-center border border-white/30">
                <CheckCircle size={20} color="white" />
              </View>
            </View>
            <Text className="text-white text-3xl font-bold mb-1">₹{totalSpent}</Text>
            <Text className="text-white/70 text-xs">{payments.length} consultations completed</Text>
          </LinearGradient>
        </View>

        {/* Payment List */}
        <View className="px-5">
          <Text className="text-[#2D3748] font-bold text-lg mb-4">Recent Payments</Text>
          <View className="space-y-3">
            {payments.length === 0 ? (
              <Text className="text-[#718096] text-center italic mt-4">No payments found.</Text>
            ) : (
              payments.map((payment) => (
                <View key={payment._id || payment.id} className="bg-white rounded-24 p-5 shadow-sm mb-3 overflow-hidden">
                  <View className="flex-row justify-between mb-3">
                    <View className="flex-1">
                      <Text className="text-[#2D3748] font-bold">{payment.doctorName || 'Unknown Doctor'}</Text>
                      <Text className="text-[#718096] text-xs">{payment.type || 'Consultation'}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[#2D3748] font-bold">₹{payment.amount}</Text>
                      <View className="bg-green-50 px-2 py-1 rounded-lg mt-1">
                        <Text className="text-green-600 text-[10px] font-bold">{payment.status || 'Paid'}</Text>
                      </View>
                    </View>
                  </View>

                  <View className="flex-row items-center justify-between pt-3 border-t border-gray-50">
                    <View className="flex-row items-center">
                      <Text className="text-[#718096] text-xs">
                        {new Date(payment.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </Text>
                      <Text className="text-[#A0AEC0] mx-2">•</Text>
                      <Text className="text-[#718096] text-xs">{payment.time}</Text>
                    </View>
                    <TouchableOpacity className="flex-row items-center">
                      <Download size={14} color="#0A6659" />
                      <Text className="text-[#0A6659] text-xs font-bold ml-1">Invoice</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}
