import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ArrowLeft, IndianRupee, CreditCard, Smartphone, Wallet } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function PaymentBreakdown({ onNavigate }) {
  const [activePaymentType, setActivePaymentType] = useState(0);

  const paymentTypes = [
    { id: 0, name: 'All', icon: IndianRupee, amount: 2000, count: 2, colors: ['#0A6659', '#00D9FF'] },
    { id: 1, name: 'Cash', icon: Wallet, amount: 1200, count: 1, colors: ['#10B981', '#059669'] },
    { id: 2, name: 'UPI', icon: Smartphone, amount: 800, count: 1, colors: ['#8B5CF6', '#7C3AED'] },
    { id: 3, name: 'Card', icon: CreditCard, amount: 0, count: 0, colors: ['#3B82F6', '#2563EB'] },
  ];

  const transactions = [
    { id: 1, name: 'Priya Sharma', amount: 800, time: '09:45 AM', mode: 'UPI', type: 'Consultation' },
    { id: 2, name: 'Rajesh Kumar', amount: 1200, time: '08:30 AM', mode: 'Cash', type: 'Follow-up' },
  ];

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-32 shadow-sm overflow-hidden">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('payments')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Payment Breakdown</Text>
            <Text className="text-[#718096] text-xs">Today's earnings analysis</Text>
          </View>
        </View>
      </View>

      <ScrollView className="flex-1 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        {/* Total Earnings Card */}
        <View className="px-5 mb-8">
            <TouchableOpacity className="overflow-hidden rounded-32 shadow-xl shadow-[#0A6659]/30">
                <LinearGradient
                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="p-6"
                >
                    <View className="flex-row items-center justify-between mb-4">
                        <View className="w-14 h-14 bg-white/20 rounded-2xl items-center justify-center border border-white/30">
                            <IndianRupee size={28} color="white" />
                        </View>
                        <View className="items-end">
                            <Text className="text-white/80 text-xs font-bold uppercase">Total Earnings</Text>
                            <Text className="text-white text-3xl font-extrabold">₹2,000</Text>
                        </View>
                    </View>
                    <View className="pt-4 border-t border-white/20 flex-row items-center justify-between">
                        <Text className="text-white/90 text-sm">2 transactions completed</Text>
                        <Text className="text-white/90 text-sm font-bold">Dec 8, 2025</Text>
                    </View>
                </LinearGradient>
            </TouchableOpacity>
        </View>

        {/* Methods */}
        <View className="px-5 mb-6">
            <Text className="text-[#2D3748] font-bold text-lg mb-4">Payment Methods</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                {paymentTypes.map((type) => {
                    const isActive = activePaymentType === type.id;
                    const Icon = type.icon;
                    return (
                        <TouchableOpacity
                            key={type.id}
                            onPress={() => setActivePaymentType(type.id)}
                            className={`flex-row items-center px-5 py-3.5 rounded-xl mr-3 shadow-sm border-2 overflow-hidden ${
                                isActive ? 'bg-white border-[#0A6659]' : 'bg-white border-transparent'
                            }`}
                        >
                            <LinearGradient
                                colors={type.colors}
                                className="w-8 h-8 rounded-xl items-center justify-center mr-2"
                            >
                                <Icon size={16} color="white" />
                            </LinearGradient>
                            <Text className={`font-bold mr-2 ${isActive ? 'text-[#0A6659]' : 'text-[#4A5568]'}`}>{type.name}</Text>
                            {type.count > 0 && (
                                <View className="bg-gray-100 px-2 py-0.5 rounded-full">
                                    <Text className="text-[#718096] text-[10px] font-bold">{type.count}</Text>
                                </View>
                            )}
                        </TouchableOpacity>
                    );
                })}
            </ScrollView>
        </View>

        {/* Selected Type Summary */}
        <View className="px-5 mb-8">
            <View className="bg-white rounded-28 p-6 border-2 border-gray-100 flex-row items-center justify-between shadow-sm overflow-hidden">
                <View>
                    <Text className="text-[#718096] text-xs font-bold uppercase mb-1">
                        {paymentTypes[activePaymentType].name} Payments
                    </Text>
                    <Text className="text-[#2D3748] text-3xl font-extrabold">₹{paymentTypes[activePaymentType].amount}</Text>
                </View>
                <View className="bg-gray-50 px-5 py-3 rounded-2xl items-center border border-gray-100">
                    <Text className="text-[#718096] text-[10px] font-bold uppercase mb-1">Items</Text>
                    <Text className="text-[#0A6659] text-2xl font-bold">{paymentTypes[activePaymentType].count}</Text>
                </View>
            </View>
        </View>

        {/* Transactions */}
        <View className="px-5">
            <View className="flex-row items-center justify-between mb-4">
                <Text className="text-[#2D3748] font-bold text-lg">Transaction Details</Text>
                <Text className="text-[#718096] text-xs font-bold">{transactions.length} items</Text>
            </View>

            <View className="space-y-4">
                {transactions.map((item) => (
                    <View key={item.id} className="bg-white rounded-28 p-5 shadow-sm border border-gray-50 mb-4 overflow-hidden">
                        <View className="flex-row items-center justify-between mb-3">
                            <View>
                                <Text className="text-[#2D3748] font-bold text-lg">{item.name}</Text>
                                <Text className="text-[#718096] text-xs">{item.type}</Text>
                            </View>
                            <Text className="text-[#0A6659] text-2xl font-black">₹{item.amount}</Text>
                        </View>
                        <View className="pt-3 border-t border-gray-50 flex-row items-center justify-between">
                            <Text className="text-[#A0AEC0] text-xs font-bold">{item.time}</Text>
                            <View className="bg-gray-100 px-3 py-1.5 rounded-xl flex-row items-center">
                                <Smartphone size={14} color="#718096" />
                                <Text className="text-[#718096] text-xs font-bold ml-1">{item.mode}</Text>
                            </View>
                        </View>
                    </View>
                ))}
            </View>
        </View>
      </ScrollView>
    </View>
  );
}
