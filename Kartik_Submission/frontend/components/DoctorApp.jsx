import React, { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { BottomNavigation } from './shared/BottomNavigation';
import { DoctorDashboard } from './doctor/DoctorDashboard';
import { PatientList } from './doctor/PatientList';
import { DoctorProfile } from './doctor/DoctorProfile';
import { Payments } from './doctor/Payments';
import { Settings } from './doctor/Settings';
import { Treatment } from './doctor/Treatment';
import { PatientHistory } from './doctor/PatientHistory';
import { Appointments } from './doctor/Appointments';
import { Notifications } from './shared/Notifications';
import { EditProfile } from './doctor/EditProfile';
import { PaymentBreakdown } from './doctor/PaymentBreakdown';
import { SelectPatient } from './doctor/SelectPatient';
import { AddNewPatient } from './doctor/AddNewPatient';
import { Prescription } from './doctor/Prescription';
import { HelpSupport } from './shared/HelpSupport';

export function DoctorApp({ onBack }) {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedPatientId, setSelectedPatientId] = useState(null);

  const navigateToHistory = (patientId) => {
    setSelectedPatientId(patientId || '697ed7dee139a53fec9308e1'); // Fallback to Siyam
    setCurrentScreen('patient-history');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DoctorDashboard onNavigate={setCurrentScreen} navigateToHistory={navigateToHistory} />;
      case 'patients':
        return <PatientList onNavigate={setCurrentScreen} navigateToHistory={navigateToHistory} />;
      case 'profile':
        return <DoctorProfile onNavigate={setCurrentScreen} onBack={onBack} />;
      case 'payments':
        return <Payments onNavigate={setCurrentScreen} />;
      case 'settings':
        return <Settings onNavigate={setCurrentScreen} />;
      case 'treatment':
        return <Treatment onNavigate={setCurrentScreen} patientId={selectedPatientId} />;
      case 'patient-history':
        return <PatientHistory onNavigate={setCurrentScreen} patientId={selectedPatientId} />;
      case 'appointments':
        return <Appointments onNavigate={setCurrentScreen} navigateToHistory={navigateToHistory} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentScreen} userType="doctor" />;
      case 'edit-profile':
        return <EditProfile onNavigate={setCurrentScreen} />;
      case 'payment-breakdown':
        return <PaymentBreakdown onNavigate={setCurrentScreen} />;
      case 'new-appointment':
        return <SelectPatient onNavigate={setCurrentScreen} />;
      case 'add-patient':
        return <AddNewPatient onNavigate={setCurrentScreen} />;
      case 'prescription':
        return <Prescription onNavigate={setCurrentScreen} />;
      case 'help-support':
        return <HelpSupport onNavigate={setCurrentScreen} />;
      default:
        return <DoctorDashboard onNavigate={setCurrentScreen} />;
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
        type="doctor"
      />
    </SafeAreaView>
  );
}
