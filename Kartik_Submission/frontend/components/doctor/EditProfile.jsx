import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Image, KeyboardAvoidingView, Platform, ActivityIndicator, Alert } from 'react-native';
import { ArrowLeft, Camera, Save, User, Mail, Phone, Award, BookOpen, Clock, CreditCard, Clipboard, Languages, Building2, MapPin, CalendarDays } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { updateDoctorProfile, fetchDoctorProfile } from '../../store/slices/doctorSlice';

const DOCTOR_ID = '697ed7dee139a53fec9308df';

const InputField = ({ label, value, onChangeText, placeholder, icon: Icon, keyboardType = 'default', multiline = false }) => (
  <View className="mb-5">
    <Text className="text-[#718096] text-[13px] font-bold mb-2.5 ml-1">{label}</Text>
    <View className="bg-white border border-gray-100 rounded-[22px] px-5 py-3.5 shadow-sm flex-row items-center">
      {Icon && <Icon size={18} color="#A0AEC0" className="mr-3" />}
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor="#CBD5E0"
        keyboardType={keyboardType}
        multiline={multiline}
        className="flex-1 text-[#2D3748] font-bold text-[15px]"
      />
    </View>
  </View>
);

const SectionHeader = ({ title, icon: Icon }) => (
  <View className="flex-row items-center mb-6 mt-4">
    <View className="w-10 h-10 bg-[#0A6659]/10 rounded-xl items-center justify-center mr-3">
      <Icon size={20} color="#0A6659" />
    </View>
    <Text className="text-[#2D3748] font-black text-lg tracking-tight uppercase">{title}</Text>
  </View>
);

export function EditProfile({ onNavigate }) {
  const dispatch = useDispatch();
  const { profile, loading } = useSelector((state) => state.doctor);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    specialization: '',
    qualification: '', // Fallback or mock
    experience: '',
    consultationFee: '800',
    registrationNumber: 'MED-2008-12345',
    languages: 'English, Hindi',
    hospital: '',
    address: '',
    bio: ''
  });

  useEffect(() => {
    if (!profile) {
      dispatch(fetchDoctorProfile(DOCTOR_ID));
    }
  }, [profile, dispatch]);

  useEffect(() => {
    if (profile) {
      setFormData({
        name: profile.name || '',
        email: profile.email || '',
        phone: profile.phone || '',
        specialization: profile.specialization || '',
        qualification: profile.qualification || 'MBBS, MD',
        experience: profile.experience || '',
        consultationFee: profile.consultationFee || '800',
        registrationNumber: profile.registrationNumber || 'MED-2008-12345',
        languages: profile.languages || 'English, Hindi',
        hospital: profile.hospital || '',
        address: profile.address || '',
        bio: profile.bio || ''
      });
    }
  }, [profile]);

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    try {
      setSubmitting(true);
      await dispatch(updateDoctorProfile({ doctorId: DOCTOR_ID, data: formData })).unwrap();
      Alert.alert('Success', 'Profile updated successfully!');
      onNavigate('profile');
    } catch (error) {
      Alert.alert('Error', error.message || 'Failed to update profile');
    } finally {
      setSubmitting(false);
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
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      className="flex-1 bg-[#FAF8F3]"
    >
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Edit Profile</Text>
            <Text className="text-[#718096] text-xs font-medium">Manage your professional identity</Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Picture */}
        <View className="items-center mb-10">
          <View className="relative">
            <Image
              source={{ uri: profile?.image || "https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=300&h=300&fit=crop" }}
              className="w-32 h-32 rounded-[40px] border-4 border-white shadow-xl overflow-hidden"
            />
            <TouchableOpacity
              activeOpacity={0.9}
              className="absolute -bottom-2 -right-2 w-12 h-12 rounded-2xl border-4 border-white shadow-lg overflow-hidden"
            >
              <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                className="w-full h-full items-center justify-center"
              >
                <Camera size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
          <Text className="text-[#0A6659] text-[10px] mt-4 font-black uppercase tracking-[2px]">Change Profile Picture</Text>
        </View>

        {/* Personal Information */}
        <SectionHeader title="Personal Information" icon={User} />
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 mb-8">
          <InputField
            label="Full Name"
            value={formData.name}
            onChangeText={(v) => handleChange('name', v)}
            placeholder="Dr. Rajesh Mehta"
            icon={User}
          />
          <InputField
            label="Email"
            value={formData.email}
            onChangeText={(v) => handleChange('email', v)}
            placeholder="rajesh.mehta@clinic.com"
            icon={Mail}
            keyboardType="email-address"
          />
          <InputField
            label="Phone Number"
            value={formData.phone}
            onChangeText={(v) => handleChange('phone', v)}
            placeholder="+91 98765 43210"
            icon={Phone}
            keyboardType="phone-pad"
          />
        </View>

        {/* Professional Information */}
        <SectionHeader title="Professional Information" icon={Award} />
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 mb-8">
          <InputField
            label="Specialization"
            value={formData.specialization}
            onChangeText={(v) => handleChange('specialization', v)}
            placeholder="General Medicine"
            icon={Award}
          />
          <InputField
            label="Qualification"
            value={formData.qualification}
            onChangeText={(v) => handleChange('qualification', v)}
            placeholder="MBBS, MD"
            icon={BookOpen}
          />
          <View className="flex-row gap-4">
            <View className="flex-1">
              <InputField
                label="Experience (years)"
                value={formData.experience}
                onChangeText={(v) => handleChange('experience', v)}
                placeholder="15"
                icon={Clock}
                keyboardType="numeric"
              />
            </View>
            <View className="flex-1">
              <InputField
                label="Consultation Fee"
                value={formData.consultationFee}
                onChangeText={(v) => handleChange('consultationFee', v)}
                placeholder="800"
                icon={CreditCard}
                keyboardType="numeric"
              />
            </View>
          </View>
          <InputField
            label="Registration Number"
            value={formData.registrationNumber}
            onChangeText={(v) => handleChange('registrationNumber', v)}
            placeholder="MED-2008-12345"
            icon={Clipboard}
          />
          <InputField
            label="Languages"
            value={formData.languages}
            onChangeText={(v) => handleChange('languages', v)}
            placeholder="English, Hindi, Gujarati"
            icon={Languages}
          />
        </View>

        {/* Clinic Information */}
        <SectionHeader title="Clinic Information" icon={Building2} />
        <View className="bg-white rounded-[32px] p-6 shadow-sm border border-gray-50 mb-10">
          <InputField
            label="Clinic Name"
            value={formData.hospital}
            onChangeText={(v) => handleChange('hospital', v)}
            placeholder="Mehta Health Clinic"
            icon={Building2}
          />
          <InputField
            label="Clinic Address"
            value={formData.address}
            onChangeText={(v) => handleChange('address', v)}
            placeholder="456 Medical Street, Mumbai"
            icon={MapPin}
            multiline={true}
          />
          <InputField
            label="Bio / Description"
            value={formData.bio}
            onChangeText={(v) => handleChange('bio', v)}
            placeholder="Tell us about yourself..."
            icon={Clipboard}
            multiline={true}
          />
        </View>

        {/* Save Changes Button */}
        <TouchableOpacity
          onPress={handleSave}
          disabled={submitting}
          activeOpacity={0.9}
          className="shadow-2xl shadow-[#0A6659]/40 mb-10"
        >
          <LinearGradient
            colors={['#0A6659', '#0D8B7A', '#00D9FF']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            className="py-5 rounded-[28px] flex-row items-center justify-center overflow-hidden"
          >
            {submitting ? (
              <ActivityIndicator color="white" />
            ) : (
              <>
                <Save size={22} color="white" />
                <Text className="text-white font-extrabold text-lg ml-3 tracking-tight">Save Changes</Text>
              </>
            )}
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
