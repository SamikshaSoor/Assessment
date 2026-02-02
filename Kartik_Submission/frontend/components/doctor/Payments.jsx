import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, Clock, IndianRupee, CreditCard } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDoctorPayments } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function Payments({ onNavigate }) {
  const [activeFilter, setActiveFilter] = useState(0);
  const filterOptions = ['All', 'Today', 'This Week', 'This Month'];

  const dispatch = useDispatch();
  const { payments, loading } = useSelector((state) => state.doctor);

  useEffect(() => {
    dispatch(fetchDoctorPayments(DOCTOR_ID));
  }, [dispatch]);

  if (loading.payments) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  // Filter Logic
  const filteredPayments = payments.filter(p => {
    if (activeFilter === 0) return true;
    const date = new Date(p.date || Date.now()); // Assuming format is parsable or standard date string
    const now = new Date();

    if (activeFilter === 1) { // Today
      return date.toDateString() === now.toDateString();
    }
    if (activeFilter === 2) { // This Week
      const diff = now.getDate() - date.getDate();
      return diff >= 0 && diff < 7;
    }
    if (activeFilter === 3) { // This Month
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear();
    }
    return true;
  });

  const todaysEarnings = payments
    .filter(p => new Date(p.date).toDateString() === new Date().toDateString())
    .reduce((sum, p) => sum + (p.amount || 0), 0);

  const pendingAmount = payments
    .filter(p => p.status === 'pending')
    .reduce((sum, p) => sum + (p.amount || 0), 0);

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
            <Text className="text-[#2D3748] text-xl font-bold">Payments</Text>
            <Text className="text-[#718096] text-xs">Track your earnings</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Stats Cards */}
        <View className="px-5 py-6 flex-row justify-between">
          <TouchableOpacity
            onPress={() => onNavigate('payment-breakdown')}
            className="w-[48%] bg-white rounded-28 p-5 shadow-sm overflow-hidden"
          >
            <LinearGradient
              colors={['#0A6659', '#0D8B7A', '#00D9FF']}
              className="absolute inset-0"
            />
            <View className="w-11 h-11 bg-white/20 rounded-xl items-center justify-center mb-4 border border-white/30">
              <IndianRupee size={20} color="white" />
            </View>
            <Text className="text-white/80 text-xs mb-1">Today's Earnings</Text>
            <Text className="text-white text-lg font-bold mb-2">₹{todaysEarnings}</Text>
            <Text className="text-white/70 text-[10px]">Tap for breakdown</Text>
          </TouchableOpacity>

          <View className="w-[48%] bg-white rounded-28 p-5 shadow-sm overflow-hidden">
            <LinearGradient
              colors={['#FB923C', '#EA580C']}
              className="absolute inset-0"
            />
            <View className="w-11 h-11 bg-white/20 rounded-xl items-center justify-center mb-4 border border-white/30">
              <Clock size={20} color="white" />
            </View>
            <Text className="text-white/80 text-xs mb-1">Pending</Text>
            <Text className="text-white text-lg font-bold mb-2">₹{pendingAmount}</Text>
            <Text className="text-white/70 text-[10px]">Wait for settlement</Text>
          </View>
        </View>

        {/* Transactions */}
        <View className="px-5">
          <Text className="text-[#2D3748] font-bold text-lg mb-4">Transactions</Text>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row mb-4">
            {filterOptions.map((filter, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => setActiveFilter(index)}
                className={`px-5 py-2.5 rounded-2xl mr-2 ${index === activeFilter ? 'bg-[#0A6659]' : 'bg-white'
                  }`}
              >
                <Text className={index === activeFilter ? 'text-white font-bold' : 'text-[#718096]'}>
                  {filter}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          <View className="space-y-3">
            {filteredPayments.length === 0 ? (
              <Text className="text-[#718096] text-center italic mt-4">No transactions found.</Text>
            ) : (
              filteredPayments.map((payment) => (
                <View key={payment._id || payment.id} className="bg-white rounded-24 p-5 shadow-sm mb-3 overflow-hidden">
                  <View className="flex-row justify-between mb-3">
                    <View className="flex-1">
                      <Text className="text-[#2D3748] font-bold">{payment.patientName || 'Unknown Patient'}</Text>
                      <Text className="text-[#718096] text-xs">{payment.type || 'Consultation'}</Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-[#2D3748] font-bold">₹{payment.amount}</Text>
                      <View className={`px-2 py-1 rounded-lg mt-1 ${payment.status === 'completed' ? 'bg-green-50' : 'bg-orange-50'}`}>
                        <Text className={`text-[10px] font-bold ${payment.status === 'completed' ? 'text-green-600' : 'text-orange-600'}`}>
                          {payment.status === 'completed' ? 'Paid' : 'Pending'}
                        </Text>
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
                    <View className="flex-row items-center">
                      <CreditCard size={14} color="#A0AEC0" />
                      <Text className="text-[#718096] text-xs ml-1">{payment.mode || 'Online'}</Text>
                    </View>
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
