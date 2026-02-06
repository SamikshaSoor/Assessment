import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomNavigation } from './shared/BottomNavigation';
import { PatientDashboard } from './patient/PatientDashboard';
import { PatientAppointments } from './patient/PatientAppointments';
import { PatientProfile } from './patient/PatientProfile';
import { Prescriptions } from './patient/Prescriptions';
import { PatientPayments } from './patient/PatientPayments';
import { Vitals } from './patient/Vitals';
import { Notifications } from './shared/Notifications';
import { BookAppointment } from './patient/BookAppointment';
import { EditProfile } from './patient/EditProfile';
import { MyHealthRecords } from './patient/MyHealthRecords';
import { RescheduleAppointment } from './patient/RescheduleAppointment';
import { PrescriptionView } from './patient/PrescriptionView';
import { MedicalHistory } from './patient/MedicalHistory';
import { HelpSupport } from './shared/HelpSupport';
import { Settings } from './patient/Settings';

export function PatientApp({ onBack }) {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <PatientDashboard onNavigate={setCurrentScreen} />;
      case 'appointments':
        return <PatientAppointments onNavigate={setCurrentScreen} />;
      case 'profile':
        return <PatientProfile onNavigate={setCurrentScreen} onBack={onBack} />;
      case 'prescriptions':
        return <Prescriptions onNavigate={setCurrentScreen} />;
      case 'payments':
        return <PatientPayments onNavigate={setCurrentScreen} />;
      case 'vitals':
        return <Vitals onNavigate={setCurrentScreen} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentScreen} />;
      case 'book-appointment':
        return <BookAppointment onNavigate={setCurrentScreen} />;
      case 'edit-profile':
        return <EditProfile onNavigate={setCurrentScreen} />;
      case 'health-records':
        return <MyHealthRecords onNavigate={setCurrentScreen} />;
      case 'medical-history':
        return <MedicalHistory onNavigate={setCurrentScreen} />;
      case 'reschedule-appointment':
        return <RescheduleAppointment onNavigate={setCurrentScreen} />;
      case 'prescription-view':
        return <PrescriptionView onNavigate={setCurrentScreen} />;
      case 'help-support':
        return <HelpSupport onNavigate={setCurrentScreen} />;
      case 'settings':
        return <Settings onNavigate={setCurrentScreen} />;
      default:
        return <PatientDashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <View className="flex-1">
        {renderScreen()}
      </View>
      <BottomNavigation
        active={currentScreen}
        onNavigate={setCurrentScreen}
        type="patient"
      />
    </SafeAreaView>
  );
}
