import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { ArrowLeft, Bell, Calendar, MessageCircle, Users, Trash2 } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientNotifications, markNotificationRead, deleteNotification } from '../../store/slices/patientSlice';
import { fetchDoctorNotifications, markDoctorNotificationRead, deleteDoctorNotification } from '../../store/slices/doctorSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';
const DOCTOR_ID = '697ed7dee139a53fec9308df';

export function Notifications({ onNavigate, userType = 'patient' }) {
  const dispatch = useDispatch();

  const { notifications, loading } = useSelector((state) =>
    userType === 'doctor' ? state.doctor : state.patient
  );

  const listLoading = userType === 'doctor' ? loading?.notifications : loading?.notifications;

  useEffect(() => {
    if (userType === 'doctor') {
      dispatch(fetchDoctorNotifications(DOCTOR_ID));
    } else {
      dispatch(fetchPatientNotifications(PATIENT_ID));
    }
  }, [dispatch, userType]);

  const handleMarkRead = (id) => {
    if (userType === 'doctor') {
      dispatch(markDoctorNotificationRead(id));
    } else {
      dispatch(markNotificationRead(id));
    }
  };

  const handleDelete = (id) => {
    if (userType === 'doctor') {
      dispatch(deleteDoctorNotification(id));
    } else {
      dispatch(deleteNotification(id));
    }
  };

  const unreadCount = notifications.filter(n => n.unread).length;
  // ... (omitting middle parts for clarity in replacementContent, but will include full needed logic)

  if (listLoading) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  // Helper to determine icon based on notification type/content
  const getIcon = (type) => {
    switch (type) {
      case 'appointment': return Calendar;
      case 'patient': return Users;
      case 'message': return MessageCircle;
      default: return Bell;
    }
  };

  const getColors = (type) => {
    switch (type) {
      case 'appointment': return ['#3B82F6', '#2563EB'];
      case 'patient': return ['#10B981', '#059669'];
      case 'message': return ['#8B5CF6', '#7C3AED'];
      default: return ['#F59E0B', '#D97706'];
    }
  };

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center justify-between">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">Notifications</Text>
              <Text className="text-[#718096] text-xs font-medium">
                {unreadCount > 0 ? `${unreadCount} new alerts` : 'All caught up!'}
              </Text>
            </View>
          </View>
          {unreadCount > 0 && (
            <TouchableOpacity
              className="bg-[#0A6659]/10 px-4 py-2 rounded-full"
            >
              <Text className="text-[#0A6659] text-[10px] font-extrabold uppercase tracking-wider">Mark all read</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {notifications.length === 0 ? (
          <View className="items-center py-20">
            <View className="w-24 h-24 bg-white rounded-full items-center justify-center mb-6 shadow-sm">
              <Bell size={48} color="#CBD5E0" />
            </View>
            <Text className="text-[#2D3748] font-bold text-xl">Inbox is Empty</Text>
            <Text className="text-[#718096] text-sm mt-2 text-center px-10">You're all caught up! Check back later for new updates.</Text>
          </View>
        ) : (
          <View className="space-y-4">
            {notifications.map((notif) => {
              const Icon = getIcon(notif.type);
              const colors = getColors(notif.type);
              return (
                <View
                  key={notif._id || notif.id}
                  className={`bg-white rounded-32 p-6 shadow-sm mb-5 border-2 ${notif.unread ? 'border-[#0A665910]' : 'border-transparent'}`}
                >
                  <View className="flex-row items-start mb-5">
                    <LinearGradient
                      colors={colors}
                      className="w-14 h-14 rounded-2xl items-center justify-center mr-4 shadow-lg overflow-hidden"
                    >
                      <Icon size={24} color="white" />
                    </LinearGradient>
                    <View className="flex-1">
                      <View className="flex-row items-center justify-between mb-2">
                        <Text className="text-[#2D3748] font-bold text-base pr-4">{notif.title}</Text>
                        {notif.unread && (
                          <LinearGradient
                            colors={['#0A6659', '#00D9FF']}
                            className="w-2.5 h-2.5 rounded-full"
                          />
                        )}
                      </View>
                      <Text className="text-[#718096] text-sm leading-6 mb-3 font-medium">{notif.message}</Text>
                      <Text className="text-[#A0AEC0] text-[10px] font-bold uppercase tracking-widest">{new Date(notif.date || Date.now()).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</Text>
                    </View>
                  </View>

                  <View className="flex-row pt-4 border-t border-gray-50 space-x-3 gap-3">
                    {notif.unread && (
                      <TouchableOpacity
                        onPress={() => handleMarkRead(notif._id || notif.id)}
                        className="flex-1 bg-gray-50 py-3 rounded-2xl items-center"
                      >
                        <Text className="text-[#2D3748] text-xs font-bold">Mark as read</Text>
                      </TouchableOpacity>
                    )}
                    <TouchableOpacity
                      onPress={() => handleDelete(notif._id || notif.id)}
                      className="flex-1 bg-red-50 py-3 rounded-2xl items-center flex-row justify-center"
                    >
                      <Trash2 size={14} color="#DC2626" />
                      <Text className="text-[#DC2626] text-xs font-bold ml-2">Delete</Text>
                    </TouchableOpacity>
                  </View>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </View>
  );
}
