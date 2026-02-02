import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import { ArrowLeft, MessageCircle, Phone, Mail, Search, ChevronRight } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function HelpSupport({ onNavigate }) {
  const [searchQuery, setSearchQuery] = useState('');

  const contactOptions = [
    {
      id: 'chat',
      title: 'Live Chat',
      description: 'Chat with our support team',
      icon: MessageCircle,
      colors: ['#3B82F6', '#2563EB'],
      available: true
    },
    {
      id: 'phone',
      title: 'Phone Support',
      description: 'Call us: +91 1800-123-4567',
      icon: Phone,
      colors: ['#10B981', '#059669'],
      available: true
    },
    {
      id: 'email',
      title: 'Email Support',
      description: 'support@healthcare.com',
      icon: Mail,
      colors: ['#8B5CF6', '#7C3AED'],
      available: true
    }
  ];

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-10 pb-6 rounded-b-[32px] shadow-sm">
        <View className="flex-row items-center mb-6">
          <TouchableOpacity
            onPress={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Help & Support</Text>
            <Text className="text-[#718096] text-xs">We're here to help you</Text>
          </View>
        </View>

        {/* Search */}
        <View className="relative">
          <View className="absolute left-4 top-1/2 -mt-2.5 z-10">
            <Search size={20} color="#A0AEC0" />
          </View>
          <TextInput
            placeholder="How can we help?"
            className="w-full bg-gray-50 rounded-2xl pl-12 pr-4 py-4 text-[#2D3748]"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView className="flex-1 px-5 pt-10" contentContainerStyle={{ paddingBottom: 100 }}>
        <Text className="text-[#2D3748] font-bold text-lg mb-4">Contact Us</Text>
        <View className="space-y-4">
          {contactOptions.map((option) => {
            const Icon = option.icon;
            return (
              <TouchableOpacity
                key={option.id}
                className="bg-white rounded-[28px] p-5 shadow-sm mb-4"
              >
                <View className="flex-row items-center justify-between">
                  <View className="flex-row items-center flex-1">
                    <LinearGradient
                      colors={option.colors}
                      className="w-12 h-12 rounded-2xl items-center justify-center mr-4"
                    >
                      <Icon size={22} color="white" />
                    </LinearGradient>
                    <View className="flex-1">
                      <Text className="text-[#2D3748] font-bold">{option.title}</Text>
                      <Text className="text-[#718096] text-xs mt-0.5">{option.description}</Text>
                    </View>
                  </View>
                  <View className="items-end">
                    <View className="flex-row items-center mb-1">
                        <View className="w-2 h-2 bg-green-500 rounded-full mr-1.5" />
                        <Text className="text-green-600 text-[10px] font-bold">Available</Text>
                    </View>
                    <ChevronRight size={16} color="#CBD5E0" />
                  </View>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* FAQ Section Placeholder */}
        <Text className="text-[#2D3748] font-bold text-lg mt-8 mb-4">Common Questions</Text>
        <View className="bg-white rounded-[28px] p-5 shadow-sm divide-y divide-gray-50">
            <TouchableOpacity className="py-4 flex-row items-center justify-between">
                <Text className="text-[#4A5568] text-sm">How to book an appointment?</Text>
                <ChevronRight size={16} color="#CBD5E0" />
            </TouchableOpacity>
            <TouchableOpacity className="py-4 flex-row items-center justify-between">
                <Text className="text-[#4A5568] text-sm">How to view test reports?</Text>
                <ChevronRight size={16} color="#CBD5E0" />
            </TouchableOpacity>
            <TouchableOpacity className="py-4 flex-row items-center justify-between">
                <Text className="text-[#4A5568] text-sm">Payment issues & refunds</Text>
                <ChevronRight size={16} color="#CBD5E0" />
            </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
