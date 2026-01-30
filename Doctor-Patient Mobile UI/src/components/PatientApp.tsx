import { useState } from 'react';
import { PatientDashboard } from './patient/PatientDashboard';
import { PatientAppointments } from './patient/PatientAppointments';
import { PatientPayments } from './patient/PatientPayments';
import { Prescriptions } from './patient/Prescriptions';
import { PrescriptionView } from './patient/PrescriptionView';
import { Vitals } from './patient/Vitals';
import { PatientProfile } from './patient/PatientProfile';
import { EditProfile } from './patient/EditProfile';
import { MyHealthRecords } from './patient/MyHealthRecords';
import { Notifications } from './patient/Notifications';
import { PrivacySecurity } from './patient/PrivacySecurity';
import { HelpSupport } from './patient/HelpSupport';
import { Settings } from './patient/Settings';
import { BookAppointment } from './patient/BookAppointment';
import { RescheduleAppointment } from './patient/RescheduleAppointment';
import { BottomNavigation } from './BottomNavigation';
import { IPhone16ProMockup } from './iPhone16ProMockup';

interface PatientAppProps {
  onBack: () => void;
}

export function PatientApp({ onBack }: PatientAppProps) {
  const [currentScreen, setCurrentScreen] = useState('dashboard');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'dashboard':
        return <PatientDashboard onNavigate={setCurrentScreen} />;
      case 'appointments':
        return <PatientAppointments onNavigate={setCurrentScreen} />;
      case 'payments':
        return <PatientPayments onNavigate={setCurrentScreen} />;
      case 'prescriptions':
        return <Prescriptions onNavigate={setCurrentScreen} />;
      case 'prescription-view':
        return <PrescriptionView onNavigate={setCurrentScreen} />;
      case 'vitals':
        return <Vitals onNavigate={setCurrentScreen} />;
      case 'profile':
        return <PatientProfile onNavigate={setCurrentScreen} onBack={onBack} />;
      case 'editProfile':
        return <EditProfile onNavigate={setCurrentScreen} />;
      case 'healthRecords':
        return <MyHealthRecords onNavigate={setCurrentScreen} />;
      case 'notifications':
        return <Notifications onNavigate={setCurrentScreen} />;
      case 'privacySecurity':
        return <PrivacySecurity onNavigate={setCurrentScreen} />;
      case 'helpSupport':
        return <HelpSupport onNavigate={setCurrentScreen} />;
      case 'settings':
        return <Settings onNavigate={setCurrentScreen} />;
      case 'bookAppointment':
        return <BookAppointment onNavigate={setCurrentScreen} />;
      case 'rescheduleAppointment':
        return <RescheduleAppointment onNavigate={setCurrentScreen} />;
      default:
        return <PatientDashboard onNavigate={setCurrentScreen} />;
    }
  };

  return (
    <IPhone16ProMockup>
      {renderScreen()}
      <BottomNavigation
        active={currentScreen}
        onNavigate={setCurrentScreen}
        type="patient"
      />
    </IPhone16ProMockup>
  );
}