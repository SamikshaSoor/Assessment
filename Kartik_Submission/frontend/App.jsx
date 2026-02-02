import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { LinearGradient } from 'expo-linear-gradient';
import { Stethoscope, Heart, ArrowRight, Shield, Users, Star } from 'lucide-react-native';
import { DoctorApp } from './components/DoctorApp';
import { PatientApp } from './components/PatientApp';

import { Provider } from 'react-redux';
import { store } from './store/store';

import './global.css';

export default function App() {
  const [appMode, setAppMode] = useState('select');

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="dark" />
        {appMode === 'doctor' ? (
          <DoctorApp onBack={() => setAppMode('select')} />
        ) : appMode === 'patient' ? (
          <PatientApp onBack={() => setAppMode('select')} />
        ) : (
          <SafeAreaView className="flex-1 bg-[#FAF8F3]">
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
              {/* Hero Section */}
              <View className="px-5 pt-10 pb-8 flex flex-col items-center">
                <View className="items-center text-center mb-8">
                  <Image
                    source={require('./assets/images/logo.png')}
                    style={{ width: 380, height: 100, resizeMode: 'contain' }}
                    className="mb-6"
                  />
                  <Text className="text-[#718096] text-center max-w-[320px] leading-relaxed mt-2">
                    Your complete healthcare companion for seamless medical care
                  </Text>
                </View>

                {/* Features Row */}
                <View className="flex-row justify-between w-full mb-8">
                  <View className="bg-white rounded-20 p-4 items-center shadow-sm w-[30%] overflow-hidden">
                    <LinearGradient
                      colors={['#ECFDF5', '#D1FAE5']}
                      className="w-12 h-12 rounded-2xl items-center justify-center mb-2 overflow-hidden"
                    >
                      <Shield size={24} color="#0A6659" />
                    </LinearGradient>
                    <Text className="text-[#2D3748] text-xs">Secure</Text>
                  </View>

                  <View className="bg-white rounded-20 p-4 items-center shadow-sm w-[30%] overflow-hidden">
                    <LinearGradient
                      colors={['#DBEAFE', '#BFDBFE']}
                      className="w-12 h-12 rounded-2xl items-center justify-center mb-2 overflow-hidden"
                    >
                      <Users size={24} color="#2563EB" />
                    </LinearGradient>
                    <Text className="text-[#2D3748] text-xs">Trusted</Text>
                  </View>

                  <View className="bg-white rounded-20 p-4 items-center shadow-sm w-[30%] overflow-hidden">
                    <LinearGradient
                      colors={['#FFEDD5', '#FED7AA']}
                      className="w-12 h-12 rounded-2xl items-center justify-center mb-2 overflow-hidden"
                    >
                      <Star size={24} color="#EA580C" />
                    </LinearGradient>
                    <Text className="text-[#2D3748] text-xs">Rated 4.9</Text>
                  </View>
                </View>
              </View>

              {/* Mode Selection */}
              <View className="px-5 pb-8 flex-1">
                <Text className="text-[#2D3748] text-lg font-medium mb-4">Choose your role</Text>

                {/* Doctor Card */}
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => setAppMode('doctor')}
                  className="mb-4 overflow-hidden rounded-28"
                >
                  <LinearGradient
                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    className="p-6"
                  >
                    <View className="flex-row items-center justify-between">
                      <View className="flex-row items-center">
                        <View className="w-16 h-16 bg-white/20 rounded-2xl items-center justify-center border border-white/30">
                          <Stethoscope size={32} color="white" />
                        </View>
                        <View className="ml-4">
                          <Text className="text-white font-bold text-lg mb-1">Doctor Portal</Text>
                          <Text className="text-white/80 text-sm">Manage patients & practice</Text>
                        </View>
                      </View>
                      <View className="w-10 h-10 bg-white/20 rounded-xl items-center justify-center border border-white/30">
                        <ArrowRight size={20} color="white" />
                      </View>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>

                {/* Patient Card */}
                <TouchableOpacity
                  activeOpacity={0.9}
                  onPress={() => setAppMode('patient')}
                  className="bg-white rounded-28 p-6 shadow-lg shadow-black/10 border border-gray-100 overflow-hidden"
                >
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center">
                      <View className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200">
                        <Heart size={32} color="#2D3748" />
                      </View>
                      <View className="ml-4">
                        <Text className="text-[#2D3748] font-bold text-lg mb-1">Patient Portal</Text>
                        <Text className="text-[#718096] text-sm">Access your health records</Text>
                      </View>
                    </View>
                    <View className="w-10 h-10 bg-gray-100 rounded-xl items-center justify-center border border-gray-200">
                      <ArrowRight size={20} color="#2D3748" />
                    </View>
                  </View>
                </TouchableOpacity>
              </View>

              {/* Footer */}
              <View className="px-5 pb-10 items-center">
                <Text className="text-[#A0AEC0] text-base font-medium text-center">
                  Trusted by healthcare professionals worldwide
                </Text>
              </View>
            </ScrollView>
          </SafeAreaView>
        )}
      </SafeAreaProvider>
    </Provider>
  );
}
