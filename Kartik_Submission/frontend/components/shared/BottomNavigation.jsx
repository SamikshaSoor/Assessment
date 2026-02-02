import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Home, Calendar, FileText, User, Settings, IndianRupee } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

export function BottomNavigation({ active, onNavigate, type }) {
  const doctorTabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'appointments', label: 'Appointment', icon: Calendar },
    { id: 'patients', label: 'Patients', icon: User },
    { id: 'payments', label: 'Payments', icon: IndianRupee },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const patientTabs = [
    { id: 'dashboard', label: 'Home', icon: Home },
    { id: 'appointments', label: 'Appointments', icon: Calendar },
    { id: 'prescriptions', label: 'Records', icon: FileText },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const tabs = type === 'doctor' ? doctorTabs : patientTabs;

  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white/90 border-t border-gray-100 flex-row justify-around items-center pt-2 pb-8 px-4">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = active === tab.id;

        return (
          <TouchableOpacity
            key={tab.id}
            onPress={() => onNavigate(tab.id)}
            className="items-center justify-center p-1"
            style={{ width: `${100 / tabs.length}%` }}
          >
            {/* Active Top Bar (CRED style) */}
            {isActive && (
              <View className="absolute -top-3 w-8 h-1 overflow-hidden rounded-full">
                <LinearGradient
                  colors={['#0A6659', '#00D9FF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  className="w-full h-full overflow-hidden"
                />
              </View>
            )}

            <View className={`w-11 h-11 items-center justify-center rounded-xl mb-1 overflow-hidden ${isActive ? '' : 'bg-gray-50'}`}>
              {isActive ? (
                <LinearGradient
                  colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  className="w-11 h-11 items-center justify-center rounded-xl shadow-lg shadow-[#0A6659]/30 overflow-hidden"
                >
                  <Icon size={20} color="white" />
                </LinearGradient>
              ) : (
                <Icon size={20} color="#9CA3AF" />
              )}
            </View>
            <Text
              className={`text-[10px] font-bold ${isActive ? 'text-[#0A6659]' : 'text-[#9CA3AF]'}`}
            >
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
