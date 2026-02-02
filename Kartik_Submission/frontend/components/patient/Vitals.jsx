import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { ArrowLeft, Plus, Activity, Heart, Thermometer, TrendingUp, TrendingDown } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function Vitals({ onNavigate }) {
  const vitals = [
    {
      label: 'Blood Pressure',
      value: '120/80',
      unit: 'mmHg',
      status: 'normal',
      trend: 'stable',
      icon: Heart,
      colors: ['#F87171', '#DC2626'],
      history: ['122/82', '118/78', '120/80', '119/79']
    },
    {
      label: 'Heart Rate',
      value: '72',
      unit: 'bpm',
      status: 'normal',
      trend: 'up',
      icon: Activity,
      colors: ['#0A6659', '#085448'],
      history: ['70', '68', '71', '72']
    },
    {
      label: 'Temperature',
      value: '98.6',
      unit: '°F',
      status: 'normal',
      trend: 'stable',
      icon: Thermometer,
      colors: ['#FB923C', '#EA580C'],
      history: ['98.4', '98.6', '98.5', '98.6']
    }
  ];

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
          <TouchableOpacity className="w-11 h-11 bg-[#0A6659] rounded-full items-center justify-center shadow-lg">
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
              <Text className="text-white/80 text-sm">All vitals are normal</Text>
            </View>
          </View>
          <View className="flex-row items-center">
            <View className="flex-1 h-2 bg-white/20 rounded-full overflow-hidden mr-3">
              <View className="h-full w-[85%] bg-white rounded-full" />
            </View>
            <Text className="text-white font-bold">85%</Text>
          </View>
        </LinearGradient>

        <Text className="text-[#2D3748] font-bold text-lg mb-4">Your Vitals</Text>
        
        <View className="space-y-4">
          {vitals.map((vital, index) => {
            const Icon = vital.icon;
            return (
              <View key={index} className="bg-white rounded-24 p-5 shadow-sm mb-4 overflow-hidden">
                <View className="flex-row items-center justify-between mb-4">
                  <View className="flex-row items-center">
                    <LinearGradient
                      colors={vital.colors}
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
                    <View className="bg-green-50 px-3 py-1 rounded-xl mb-1">
                      <Text className="text-green-600 text-[10px] font-bold uppercase">{vital.status}</Text>
                    </View>
                    <View className="flex-row items-center">
                      {vital.trend === 'up' && <TrendingUp size={12} color="#059669" />}
                      {vital.trend === 'down' && <TrendingDown size={12} color="#2563EB" />}
                      <Text className="text-[#718096] text-[10px] uppercase font-bold ml-1">{vital.trend}</Text>
                    </View>
                  </View>
                </View>

                {/* History Bar Chart */}
                <View className="bg-gray-50 rounded-2xl p-4">
                  <Text className="text-[#718096] text-[10px] uppercase font-bold mb-3">Last 4 Readings</Text>
                  <View className="flex-row justify-between items-end h-16 px-2">
                    {vital.history.map((reading, idx) => (
                      <View key={idx} className="items-center flex-1">
                        <LinearGradient
                          colors={vital.colors}
                          className="w-8 rounded-t-lg"
                          style={{ height: 30 + idx * 8 }}
                        />
                        <Text className="text-[#718096] text-[10px] mt-1">{reading}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}
