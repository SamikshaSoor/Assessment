import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, TextInput, Platform, Modal, Alert, ActivityIndicator, Image } from 'react-native';
import { ArrowLeft, User, Calendar, Users, Phone, Mail, FileText, MapPin, Video, CheckCircle2, ChevronDown, Camera } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch } from 'react-redux';
import { addPatient } from '../../store/slices/doctorSlice';
import * as ImagePicker from 'expo-image-picker';

const InputField = ({ label, placeholder, value, onChangeText, keyboardType = 'default', optional = false, icon: Icon }) => (
  <View className="mb-6">
    <View className="flex-row items-center mb-2.5 ml-1">
      <Text className="text-[#2D3748] font-bold text-[15px]">{label}</Text>
      {!optional && <Text className="text-red-500 ml-1">*</Text>}
    </View>
    <View className="bg-white border border-gray-100 rounded-[24px] px-5 py-4 shadow-sm flex-row items-center">
      {Icon && <Icon size={18} color="#A0AEC0" className="mr-3" />}
      <TextInput
        placeholder={placeholder}
        placeholderTextColor="#CBD5E0"
        value={value}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
        className="flex-1 text-[#2D3748] font-bold"
      />
    </View>
  </View>
);

export function AddNewPatient({ onNavigate }) {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [patientData, setPatientData] = useState({
    name: '',
    age: '',
    gender: 'Male',
    phone: '',
    email: '',
    condition: '',
    mode: 'In-Person',
    image: null
  });

  const [showModeDropdown, setShowModeDropdown] = useState(false);

  const visitModes = [
    { id: 'In-Person', label: 'In-Person', icon: MapPin },
    { id: 'Video Consultation', label: 'Video Consultation', icon: Video }
  ];

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission Denied', 'We need access to your gallery to upload the photo.');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });

    if (!result.canceled) {
      setPatientData({ ...patientData, image: result.assets[0].uri });
    }
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await dispatch(addPatient(patientData)).unwrap();
      setLoading(false);
      Alert.alert('Success', 'Patient added successfully', [
        { text: 'OK', onPress: () => onNavigate('new-appointment') }
      ]);
    } catch (error) {
      setLoading(false);
      Alert.alert('Error', error.message || 'Failed to add patient');
    }
  };

  const isFormValid = patientData.name && patientData.age && patientData.phone && patientData.condition;

  return (
    <View className="flex-1 bg-[#FAF8F3]">
      {/* Header */}
      <View className="bg-white px-5 pt-12 pb-6 rounded-b-[40px] shadow-sm z-10">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => onNavigate('new-appointment')}
            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
          >
            <ArrowLeft size={20} color="#4A5568" />
          </TouchableOpacity>
          <View>
            <Text className="text-[#2D3748] text-xl font-bold">Add New Patient</Text>
            <Text className="text-[#718096] text-xs font-medium">Quick registration and booking</Text>
          </View>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 20, paddingTop: 30, paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Picture Upload */}
        <View className="items-center mb-10">
          <TouchableOpacity
            onPress={pickImage}
            activeOpacity={0.9}
            className="relative"
          >
            <View className="w-32 h-32 rounded-[40px] bg-gray-50 border-4 border-white shadow-xl items-center justify-center overflow-hidden">
              {patientData.image ? (
                <Image source={{ uri: patientData.image }} className="w-full h-full" />
              ) : (
                <Image
                  source={{ uri: patientData.gender === 'Female' ? 'https://i.pinimg.com/736x/c4/ee/1e/c4ee1e8a63ad02db5faf5827d4fcc083.jpg' : 'https://i.pinimg.com/1200x/fb/a6/4b/fba64b5c2a843b3f68d5cf04e4e9913b.jpg' }}
                  className="w-full h-full opacity-50"
                />
              )}
            </View>
            <View className="absolute -bottom-2 -right-2 w-11 h-11 rounded-2xl border-4 border-white shadow-lg overflow-hidden">
              <LinearGradient
                colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                className="w-full h-full items-center justify-center"
              >
                <Camera size={20} color="white" />
              </LinearGradient>
            </View>
          </TouchableOpacity>
          <Text className="text-[#0A6659] text-[10px] mt-4 font-black uppercase tracking-[2px]">Upload Patient Photo</Text>
        </View>

        {/* Basic Info Group */}
        <View className="mb-2">
          <InputField
            label="Full Name"
            placeholder="Enter patient name"
            value={patientData.name}
            onChangeText={(v) => setPatientData({ ...patientData, name: v })}
            icon={User}
          />

          <View className="flex-row gap-4 mb-2">
            <View className="flex-1">
              <InputField
                label="Age"
                placeholder="Age"
                value={patientData.age}
                onChangeText={(v) => setPatientData({ ...patientData, age: v })}
                keyboardType="numeric"
                icon={Calendar}
              />
            </View>
            <View className="flex-1">
              <View className="mb-6">
                <View className="flex-row items-center mb-2.5 ml-1">
                  <Text className="text-[#2D3748] font-bold text-[15px]">Gender</Text>
                  <Text className="text-red-500 ml-1">*</Text>
                </View>
                <View className="flex-row bg-white border border-gray-100 rounded-[24px] p-1.5 shadow-sm">
                  {['Male', 'Female'].map((g) => (
                    <TouchableOpacity
                      key={g}
                      onPress={() => setPatientData({ ...patientData, gender: g })}
                      className={`flex-1 py-3 rounded-[18px] items-center ${patientData.gender === g ? 'bg-[#0A6659]' : 'bg-transparent'}`}
                    >
                      <Text className={`text-[11px] font-bold ${patientData.gender === g ? 'text-white' : 'text-[#718096]'}`}>{g}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            </View>
          </View>

          <InputField
            label="Phone Number"
            placeholder="+91 XXXXX XXXXX"
            value={patientData.phone}
            onChangeText={(v) => setPatientData({ ...patientData, phone: v })}
            keyboardType="phone-pad"
            icon={Phone}
          />

          <InputField
            label="Email"
            placeholder="email@example.com"
            value={patientData.email}
            onChangeText={(v) => setPatientData({ ...patientData, email: v })}
            optional={true}
            icon={Mail}
          />

          <InputField
            label="Reason for Visit"
            placeholder="e.g., Fever & Cold, Regular Checkup"
            value={patientData.condition}
            onChangeText={(v) => setPatientData({ ...patientData, condition: v })}
            icon={FileText}
          />

          {/* Mode of Visit Dropdown */}
          <View className="mb-10">
            <View className="flex-row items-center mb-2.5 ml-1">
              <Text className="text-[#2D3748] font-bold text-[15px]">Mode of Visit</Text>
              <Text className="text-red-500 ml-1">*</Text>
            </View>
            <TouchableOpacity
              onPress={() => setShowModeDropdown(!showModeDropdown)}
              className="bg-white border border-gray-100 rounded-[24px] px-5 py-4 shadow-sm flex-row items-center justify-between"
            >
              <View className="flex-row items-center">
                {patientData.mode === 'In-Person' ? (
                  <MapPin size={18} color="#0A6659" className="mr-3" />
                ) : (
                  <Video size={18} color="#3B82F6" className="mr-3" />
                )}
                <Text className="text-[#2D3748] font-bold text-base ml-3">{patientData.mode}</Text>
              </View>
              <ChevronDown size={20} color="#A0AEC0" />
            </TouchableOpacity>

            {showModeDropdown && (
              <View className="mt-2 bg-white border border-gray-100 rounded-[24px] shadow-xl overflow-hidden z-50">
                {visitModes.map((mode) => (
                  <TouchableOpacity
                    key={mode.id}
                    onPress={() => {
                      setPatientData({ ...patientData, mode: mode.id });
                      setShowModeDropdown(false);
                    }}
                    className="flex-row items-center px-5 py-4 border-b border-gray-50"
                  >
                    <mode.icon size={18} color={mode.id === 'In-Person' ? '#0A6659' : '#3B82F6'} />
                    <Text className="text-[#2D3748] font-bold ml-4">{mode.label}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Action Buttons */}
        <View className="flex-row gap-4">
          <TouchableOpacity
            onPress={() => onNavigate('new-appointment')}
            className="flex-1 bg-white border border-gray-100 py-5 rounded-28 items-center shadow-sm"
          >
            <Text className="text-[#718096] font-bold">Cancel</Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={!isFormValid}
            activeOpacity={0.9}
            className={`flex-[1.5] rounded-28 overflow-hidden shadow-xl ${!isFormValid ? 'opacity-40' : 'shadow-[#0A6659]/30'}`}
          >
            <LinearGradient
              colors={['#0A6659', '#0D8B7A', '#00D9FF']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              className="py-5 items-center justify-center"
            >
              <View className="flex-row items-center">
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <>
                    <CheckCircle2 size={20} color="white" />
                    <Text className="text-white font-bold text-lg ml-2.5">Add Patient</Text>
                  </>
                )}
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}
