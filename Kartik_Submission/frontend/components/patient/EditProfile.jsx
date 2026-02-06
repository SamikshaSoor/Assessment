import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Camera, Save, User, Phone, Mail, Calendar, Heart, Ruler, Weight, MapPin, ShieldAlert } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientProfile, updatePatientProfile } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

const InputField = ({ label, value, onChangeText, icon: Icon, placeholder, keyboardType = 'default', multiline = false }) => (
  <View className="mb-5">
    <Text className="text-[#718096] text-xs font-bold mb-2 ml-1 uppercase tracking-wider">{label}</Text>
    <View className="flex-row items-center bg-gray-50 border border-gray-100 rounded-2xl px-4 overflow-hidden">
      {Icon && <Icon size={18} color="#A0AEC0" className="mr-3" />}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        multiline={multiline}
        className={`flex-1 py-4 text-[#2D3748] font-medium ${multiline ? 'h-24 text-top' : ''}`}
        placeholderTextColor="#CBD5E0"
      />
    </View>
  </View>
);

export function EditProfile({ onNavigate }) {
  const dispatch = useDispatch();
  const { profile, loading } = useSelector((state) => state.patient);

  const [formData, setFormData] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@gmail.com',
    phone: '+91 88888 77777',
    dateOfBirth: '01/01/1997', // Approx for 27
    gender: 'Male',
    bloodGroup: 'B+',
    height: '175',
    weight: '70',
    address: 'Vijay Nagar, Indore',
    emergencyContact: '+91 98765 43211',
    emergencyName: 'Priya Sharma'
  });

  useEffect(() => {
    if (!profile) {
      dispatch(fetchPatientProfile(PATIENT_ID));
    }
  }, [dispatch, profile]);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        dateOfBirth: profile.dob || (profile.age ? profile.age.toString() : ''),
        gender: profile.gender || '',
        bloodGroup: profile.bloodGroup || '',
        height: profile.height || '',
        weight: profile.weight || '',
        address: profile.address || '',
        emergencyContact: profile.emergencyContact || '',
        emergencyName: profile.emergencyName || ''
      });
    }
  }, [profile]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      const dataToSend = {
        ...formData,
        dob: formData.dateOfBirth // Map frontend field to backend dob
      };
      await dispatch(updatePatientProfile({ id: PATIENT_ID, data: dataToSend })).unwrap();
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => onNavigate('profile') }
      ]);
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    }
  };

  if (loading.profile && !profile) {
    return (
      <View className="flex-1 bg-[#FAF8F3] items-center justify-center">
        <ActivityIndicator size="large" color="#0A6659" />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Header */}
        <View className="bg-white px-5 pt-12 pb-6 rounded-b-32 shadow-sm z-10">
          <View className="flex-row items-center">
            <TouchableOpacity
              onPress={() => onNavigate('profile')}
              className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
            >
              <ArrowLeft size={20} color="#4A5568" />
            </TouchableOpacity>
            <View>
              <Text className="text-[#2D3748] text-xl font-bold">Edit Profile</Text>
              <Text className="text-[#718096] text-xs font-medium">Keep your health records updated</Text>
            </View>
          </View>
        </View>

        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Profile Picture */}
          <View className="items-center mb-10">
            <View className="relative">
              <Image
                source={{ uri: profile?.image || "https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=200&h=200&fit=crop" }}
                className="w-32 h-32 rounded-32 border-4 border-white shadow-xl overflow-hidden"
              />
              <TouchableOpacity className="absolute bottom-0 right-0 w-11 h-11 rounded-2xl border-2 border-white shadow-lg overflow-hidden">
                <LinearGradient
                  colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                  className="w-full h-full items-center justify-center"
                >
                  <Camera size={20} color="white" />
                </LinearGradient>
              </TouchableOpacity>
            </View>
            <Text className="text-[#0A6659] text-sm mt-4 font-bold">Change Profile Photo</Text>
          </View>

          {/* Personal Information */}
          <View className="mb-8">
            <View className="flex-row items-center mb-4 ml-1">
              <User size={18} color="#0A6659" />
              <Text className="text-[#2D3748] font-bold text-lg ml-2">Personal Information</Text>
            </View>
            <View className="bg-white rounded-32 p-6 shadow-sm border border-gray-100">
              <InputField
                label="Full Name"
                value={formData.name}
                onChangeText={(v) => handleChange('name', v)}
                icon={User}
              />
              <InputField
                label="Email"
                value={formData.email}
                onChangeText={(v) => handleChange('email', v)}
                icon={Mail}
                keyboardType="email-address"
              />
              <InputField
                label="Phone Number"
                value={formData.phone}
                onChangeText={(v) => handleChange('phone', v)}
                icon={Phone}
                keyboardType="phone-pad"
              />
              <View className="flex-row justify-between gap-4">
                <View className="flex-1">
                  <InputField
                    label="Age / DOB"
                    value={formData.dateOfBirth}
                    onChangeText={(v) => handleChange('dateOfBirth', v)}
                    icon={Calendar}
                  />
                </View>
                <View className="flex-1">
                  <InputField
                    label="Gender"
                    value={formData.gender}
                    onChangeText={(v) => handleChange('gender', v)}
                  />
                </View>
              </View>
              <InputField
                label="Blood Group"
                value={formData.bloodGroup}
                onChangeText={(v) => handleChange('bloodGroup', v)}
                icon={Heart}
              />
            </View>
          </View>

          {/* Health Information */}
          <View className="mb-8">
            <View className="flex-row items-center mb-4 ml-1">
              <Heart size={18} color="#0A6659" />
              <Text className="text-[#2D3748] font-bold text-lg ml-2">Health Information</Text>
            </View>
            <View className="bg-white rounded-32 p-6 shadow-sm border border-gray-100 flex-row gap-4">
              <View className="flex-1">
                <InputField
                  label="Height (cm)"
                  value={formData.height}
                  onChangeText={(v) => handleChange('height', v)}
                  icon={Ruler}
                  keyboardType="numeric"
                />
              </View>
              <View className="flex-1">
                <InputField
                  label="Weight (kg)"
                  value={formData.weight}
                  onChangeText={(v) => handleChange('weight', v)}
                  icon={Weight}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </View>

          {/* Contact Information */}
          <View className="mb-8">
            <View className="flex-row items-center mb-4 ml-1">
              <MapPin size={18} color="#0A6659" />
              <Text className="text-[#2D3748] font-bold text-lg ml-2">Contact Information</Text>
            </View>
            <View className="bg-white rounded-32 p-6 shadow-sm border border-gray-100">
              <InputField
                label="Address"
                value={formData.address}
                onChangeText={(v) => handleChange('address', v)}
                icon={MapPin}
                multiline={true}
              />
            </View>
          </View>

          {/* Emergency Contact */}
          <View className="mb-10">
            <View className="flex-row items-center mb-4 ml-1">
              <ShieldAlert size={18} color="#EF4444" />
              <Text className="text-[#2D3748] font-bold text-lg ml-2">Emergency Contact</Text>
            </View>
            <View className="bg-white rounded-32 p-6 shadow-sm border border-red-50">
              <InputField
                label="Contact Name"
                value={formData.emergencyName}
                onChangeText={(v) => handleChange('emergencyName', v)}
                icon={User}
              />
              <InputField
                label="Contact Number"
                value={formData.emergencyContact}
                onChangeText={(v) => handleChange('emergencyContact', v)}
                icon={Phone}
                keyboardType="phone-pad"
              />
            </View>
          </View>

          {/* Save Button */}
          <TouchableOpacity
            onPress={handleSave}
            disabled={loading.profile}
            activeOpacity={0.9}
            className="overflow-hidden rounded-24 shadow-xl shadow-[#0A6659]/30 mb-10"
          >
            <LinearGradient
              colors={['#0A6659', '#0D8B7A', '#00D9FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-5 flex-row items-center justify-center"
            >
              {loading.profile ? (
                <ActivityIndicator color="white" />
              ) : (
                <>
                  <Save size={22} color="white" />
                  <Text className="text-white font-bold text-lg ml-3">Save Changes</Text>
                </>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}
