import { useState } from 'react';
import { DoctorDashboard } from './doctor/DoctorDashboard';
import { PatientList } from './doctor/PatientList';
import { Appointments } from './doctor/Appointments';
import { Payments } from './doctor/Payments';
import { PaymentBreakdown } from './doctor/PaymentBreakdown';
import { Templates } from './doctor/Templates';
import { PatientHistory } from './doctor/PatientHistory';
import { Treatment } from './doctor/Treatment';
import { Prescription } from './doctor/Prescription';
import { DoctorProfile } from './doctor/DoctorProfile';
import { EditProfile } from './doctor/EditProfile';
import { Notifications } from './doctor/Notifications';
import { PrivacySecurity } from './doctor/PrivacySecurity';
import { HelpSupport } from './doctor/HelpSupport';
import { Settings } from './doctor/Settings';
import { BottomNavigation } from './BottomNavigation';
import { IPhone16ProMockup } from './iPhone16ProMockup';
import { SelectPatient } from './doctor/SelectPatient';
import { AddNewPatient } from './doctor/AddNewPatient';

interface DoctorAppProps {
  onBack: () => void;
}

export function DoctorApp({ onBack }: DoctorAppProps) {
  const [currentScreen, setCurrentScreen] = useState('dashboard');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);

  const handleSelectPatient = (patient: any) => {
    setSelectedPatient(patient);
  };

  const handleAddPatient = (patient: any) => {
    setSelectedPatient(patient);
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <DoctorDashboard onNavigate={setCurrentScreen} />;
      case 'patients':
        return <PatientList onNavigate={setCurrentScreen} />;
      case 'appointments':
        return <Appointments onNavigate={setCurrentScreen} />;
      case 'payments':
        return <Payments onNavigate={setCurrentScreen} />;
      case 'paymentBreakdown':
        return <PaymentBreakdown onNavigate={setCurrentScreen} />;
      case 'templates':
        return <Templates onNavigate={setCurrentScreen} />;
      case 'history':
        return <PatientHistory onNavigate={setCurrentScreen} />;
      case 'treatment':
        return <Treatment onNavigate={setCurrentScreen} />;
      case 'prescription':
        return <Prescription onNavigate={setCurrentScreen} />;
      case 'profile':
        return <DoctorProfile onNavigate={setCurrentScreen} onBack={onBack} />;
      case 'editProfile':
        return <EditProfile onNavigate={setCurrentScreen} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentScreen} />;
      case 'privacySecurity':
        return <PrivacySecurity onNavigate={setCurrentScreen} />;
      case 'helpSupport':
        return <HelpSupport onNavigate={setCurrentScreen} />;
      case 'settings':
        return <Settings onNavigate={setCurrentScreen} />;
      case 'newAppointment':
        return <SelectPatient onNavigate={setCurrentScreen} />;
      case 'select-patient':
        return <SelectPatient onNavigate={setCurrentScreen} />;
      case 'add-new-patient':
        return <AddNewPatient onNavigate={setCurrentScreen} onAddPatient={handleAddPatient} />;
      default:
        return <DoctorDashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <IPhone16ProMockup>
      {renderScreen()}
      <BottomNavigation
        active={currentScreen}
        onNavigate={setCurrentScreen}
        type="doctor"
      />
    </IPhone16ProMockup>
  );
}