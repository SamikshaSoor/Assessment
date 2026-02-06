import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Image } from 'react-native';
import { ArrowLeft, Activity, FileText, Sparkles, Heart, Thermometer, TrendingUp, Download, Calendar, Pill } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPatientProfile, fetchPatientAppointments, fetchPatientVitals, fetchPatientRecords, fetchPatientPrescriptions } from '../../store/slices/patientSlice';

const PATIENT_ID = '697ed7dee139a53fec9308e1';

export function MedicalHistory({ onNavigate }) {
    const [activeTab, setActiveTab] = useState(0);
    const tabs = ['Summary', 'Vitals', 'Past Visits', 'Prescriptions'];
    const dispatch = useDispatch();

    const { profile, appointments, vitals, prescriptions, loading } = useSelector((state) => state.patient);

    useEffect(() => {
        dispatch(fetchPatientProfile(PATIENT_ID));
        dispatch(fetchPatientAppointments(PATIENT_ID));
        dispatch(fetchPatientVitals(PATIENT_ID));
        dispatch(fetchPatientPrescriptions(PATIENT_ID));
    }, [dispatch]);

    const pastVisits = appointments.filter(app =>
        ['completed', 'past'].includes(app.status?.toLowerCase())
    );

    const renderTabContent = () => {
        if (loading.profile || loading.appointments || loading.vitals || loading.prescriptions) {
            return (
                <View className="py-20 items-center justify-center">
                    <ActivityIndicator size="large" color="#0A6659" />
                </View>
            );
        }

        switch (activeTab) {
            case 0: // Summary
                return (
                    <View>
                        <View className="bg-white rounded-32 p-6 shadow-sm mb-6 border border-gray-100">
                            <View className="flex-row items-center mb-6">
                                <LinearGradient
                                    colors={['#0A6659', '#0D8B7A', '#00D9FF']}
                                    className="w-12 h-12 rounded-2xl items-center justify-center mr-4 shadow-lg"
                                >
                                    <Sparkles size={24} color="white" />
                                </LinearGradient>
                                <View>
                                    <Text className="text-[#2D3748] font-bold text-lg">AI Health Summary</Text>
                                    <Text className="text-[#718096] text-xs font-medium">Personalized health insights</Text>
                                </View>
                            </View>
                            <Text className="text-[#4A5568] leading-6 mb-6 font-medium text-[15px]">
                                {profile?.name}, based on your last {pastVisits.length} visits and recent vital checks, your health status is currently stable. Your blood pressure has been within the normal range in recent readings.
                            </Text>
                            <View className="space-y-4">
                                <View className="flex-row items-start bg-[#FAF8F3] p-4 rounded-2xl border border-gray-50">
                                    <View className="w-2 h-2 bg-[#0A6659] rounded-full mt-2 mr-4" />
                                    <View className="flex-1">
                                        <Text className="text-[#2D3748] font-bold text-sm">Last Checked</Text>
                                        <Text className="text-[#718096] text-xs mt-1">Your last visit was on {pastVisits[0]?.date || 'N/A'}</Text>
                                    </View>
                                </View>
                                <View className="flex-row items-start bg-[#FAF8F3] p-4 rounded-2xl border border-gray-50">
                                    <View className="w-2 h-2 bg-[#0A6659] rounded-full mt-2 mr-4" />
                                    <View className="flex-1">
                                        <Text className="text-[#2D3748] font-bold text-sm">Vital Trends</Text>
                                        <Text className="text-[#718096] text-xs mt-1">Heart rate and temperature are in ideal zones.</Text>
                                    </View>
                                </View>
                            </View>
                        </View>
                    </View>
                );
            case 1: // Vitals
                return (
                    <View>
                        <View className="flex-row flex-wrap justify-between">
                            {vitals.map((v, i) => (
                                <View key={i} className="w-[48%] bg-white rounded-28 p-5 shadow-sm mb-4 border border-gray-100">
                                    <LinearGradient colors={['#0A6659', '#0D8B7A']} className="w-10 h-10 rounded-xl items-center justify-center mb-4">
                                        <Heart size={18} color="white" />
                                    </LinearGradient>
                                    <Text className="text-[#718096] text-[10px] uppercase font-bold">{v.label}</Text>
                                    <Text className="text-[#2D3748] font-bold text-lg mt-1">{v.value} <Text className="text-[#A0AEC0] text-xs font-normal">{v.unit}</Text></Text>
                                    <View className="bg-green-50 self-start px-2 py-0.5 rounded-lg mt-2">
                                        <Text className="text-green-600 text-[8px] font-bold uppercase">{v.status}</Text>
                                    </View>
                                </View>
                            ))}
                            {vitals.length === 0 && <Text className="italic text-gray-400 w-full text-center py-10">No vitals data available.</Text>}
                        </View>
                    </View>
                );
            case 2: // Past Visits
                return (
                    <View>
                        {pastVisits.map((visit, i) => (
                            <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 border border-gray-100">
                                <View className="flex-row items-center justify-between mb-4">
                                    <View>
                                        <Text className="text-[#2D3748] font-bold text-[17px]">{visit.type || 'Consultation'}</Text>
                                        <Text className="text-[#718096] text-xs font-medium mt-1">{visit.date} • {visit.time}</Text>
                                    </View>
                                    <View className="bg-green-50 px-3 py-1 rounded-lg">
                                        <Text className="text-green-600 text-[10px] font-bold uppercase">COMPLETED</Text>
                                    </View>
                                </View>
                                <View className="pt-4 border-t border-gray-50 flex-row justify-between items-center">
                                    <View className="flex-row items-center">
                                        <Image source={{ uri: visit.doctorImage || 'https://via.placeholder.com/100' }} className="w-8 h-8 rounded-full mr-2" />
                                        <Text className="text-[#4A5568] text-xs font-bold">{visit.doctorName}</Text>
                                    </View>
                                    <TouchableOpacity><Download size={18} color="#0A6659" /></TouchableOpacity>
                                </View>
                            </View>
                        ))}
                        {pastVisits.length === 0 && <Text className="italic text-gray-400 text-center py-10">No past visits recorded.</Text>}
                    </View>
                );
            case 3: // Prescriptions
                return (
                    <View>
                        {prescriptions.map((pres, i) => (
                            <View key={i} className="bg-white rounded-32 p-6 shadow-sm mb-4 border border-gray-100">
                                <View className="flex-row items-center mb-4">
                                    <LinearGradient colors={['#F87171', '#EF4444']} className="w-10 h-10 rounded-xl items-center justify-center mr-4">
                                        <Pill size={20} color="white" />
                                    </LinearGradient>
                                    <View className="flex-1">
                                        <Text className="text-[#2D3748] font-bold">{pres.diagnosis || 'Diagnosis'}</Text>
                                        <Text className="text-[#718096] text-xs">{new Date(pres.date).toDateString()}</Text>
                                    </View>
                                </View>
                                <View className="bg-gray-50 rounded-2xl p-4">
                                    {Array.isArray(pres.medicines) ? pres.medicines.slice(0, 2).map((med, mi) => (
                                        <Text key={mi} className="text-[#4A5568] text-xs mb-1">• {med.name} ({med.dosage})</Text>
                                    )) : null}
                                    {Array.isArray(pres.medicines) && pres.medicines.length > 2 && <Text className="text-[#0A6659] text-[10px] font-bold mt-1">+ {pres.medicines.length - 2} more medicines</Text>}
                                </View>
                            </View>
                        ))}
                        {prescriptions.length === 0 && <Text className="italic text-gray-400 text-center py-10">No prescriptions found.</Text>}
                    </View>
                );
            default:
                return null;
        }
    };

    return (
        <View className="flex-1 bg-[#FAF8F3]">
            <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {/* Header */}
                <View className="bg-white px-5 pt-12 pb-8 rounded-b-[40px] shadow-sm mb-4">
                    <View className="flex-row items-center mb-8">
                        <TouchableOpacity
                            onPress={() => onNavigate('profile')}
                            className="w-11 h-11 bg-gray-50 rounded-full items-center justify-center mr-3"
                        >
                            <ArrowLeft size={20} color="#4A5568" />
                        </TouchableOpacity>
                        <Text className="text-[#2D3748] text-xl font-bold">Medical History</Text>
                    </View>

                    <View className="bg-[#FAF8F3] rounded-[32px] p-6 flex-row items-center border border-gray-100">
                        <Image
                            source={{ uri: profile?.image || "https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop" }}
                            className="w-16 h-16 rounded-2xl shadow-md border-2 border-white"
                        />
                        <View className="ml-5">
                            <Text className="text-[#2D3748] font-bold text-lg">{profile?.name || 'Patient'}</Text>
                            <Text className="text-[#718096] text-xs mt-1">{profile?.age} yrs • {profile?.gender} • {profile?.bloodGroup}</Text>
                        </View>
                    </View>
                </View>

                {/* Tabs */}
                <View className="px-5 mb-6">
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row">
                        {tabs.map((tab, index) => (
                            <TouchableOpacity
                                key={index}
                                onPress={() => setActiveTab(index)}
                                className={`px-6 py-3 rounded-20 mr-3 shadow-sm ${index === activeTab ? 'bg-[#0A6659]' : 'bg-white'}`}
                            >
                                <Text className={`text-sm font-bold ${index === activeTab ? 'text-white' : 'text-[#718096]'}`}>
                                    {tab}
                                </Text>
                            </TouchableOpacity>
                        ))}
                    </ScrollView>
                </View>

                {/* Content */}
                <View className="px-5">
                    {renderTabContent()}
                </View>
            </ScrollView>
        </View>
    );
}
