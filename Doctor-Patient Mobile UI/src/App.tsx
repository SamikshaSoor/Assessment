import { useState } from 'react';
import { DoctorApp } from './components/DoctorApp';
import { PatientApp } from './components/PatientApp';
import { IPhone16ProMockup } from './components/iPhone16ProMockup';
import { Stethoscope, Heart, ArrowRight, Shield, Users, Star } from 'lucide-react';
import zenithLogo from 'figma:asset/f1d45529f1f9ea9aa06fbd7bf0fecac8255e9fb4.png';

export default function App() {
  const [appMode, setAppMode] = useState<'doctor' | 'patient' | 'select'>('select');

  if (appMode === 'select') {
    return (
      <IPhone16ProMockup>
        <div className="min-h-screen bg-[#FAF8F3]">
          {/* Hero Section */}
          <div className="px-5 pt-20 pb-8">
            <div className="flex flex-col items-center text-center mb-8">
              <img 
                src={zenithLogo} 
                alt="Zenith Healthcare Management System" 
                className="w-[240px] h-auto mb-6"
              />
              <p className="text-[#718096] max-w-xs">
                Your complete healthcare companion for seamless medical care
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-3 mb-8">
              <div className="bg-white rounded-[20px] p-4 text-center shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-100 to-emerald-200 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Shield size={24} className="text-[#0A6659]" />
                </div>
                <p className="text-[#2D3748] text-sm">Secure</p>
              </div>
              <div className="bg-white rounded-[20px] p-4 text-center shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Users size={24} className="text-blue-600" />
                </div>
                <p className="text-[#2D3748] text-sm">Trusted</p>
              </div>
              <div className="bg-white rounded-[20px] p-4 text-center shadow-sm">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-100 to-orange-200 rounded-2xl flex items-center justify-center mx-auto mb-2">
                  <Star size={24} className="text-orange-600" />
                </div>
                <p className="text-[#2D3748] text-sm">Rated 4.9</p>
              </div>
            </div>
          </div>

          {/* Mode Selection */}
          <div className="px-5 pb-8">
            <p className="text-[#2D3748] mb-4">Choose your role</p>
            
            {/* Doctor Card */}
            <button
              onClick={() => setAppMode('doctor')}
              className="w-full bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-[28px] p-6 mb-4 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
                    <Stethoscope size={32} className="text-white" />
                  </div>
                  <div className="text-left">
                    <p className="text-white mb-1">Doctor Portal</p>
                    <p className="text-white/80 text-sm">Manage patients & practice</p>
                  </div>
                </div>
                <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30 group-hover:bg-white/30 transition-all">
                  <ArrowRight size={20} className="text-white" />
                </div>
              </div>
            </button>

            {/* Patient Card */}
            <button
              onClick={() => setAppMode('patient')}
              className="w-full bg-white rounded-[28px] p-6 shadow-xl hover:shadow-2xl transition-all group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-2xl flex items-center justify-center border border-gray-200">
                    <Heart size={32} className="text-[#2D3748]" />
                  </div>
                  <div className="text-left">
                    <p className="text-[#2D3748] mb-1">Patient Portal</p>
                    <p className="text-[#718096] text-sm">Access your health records</p>
                  </div>
                </div>
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center border border-gray-200 group-hover:bg-gray-200 transition-all">
                  <ArrowRight size={20} className="text-[#2D3748]" />
                </div>
              </div>
            </button>
          </div>

          
          {/* Footer */}
          <div className="px-5 pb-12 text-center">
            <p className="text-[#A0AEC0] text-sm">
              Trusted by healthcare professionals worldwide
            </p>
          </div>
        </div>
      </IPhone16ProMockup>
    );
  }

  if (appMode === 'doctor') {
    return <DoctorApp onBack={() => setAppMode('select')} />;
  }

  return <PatientApp onBack={() => setAppMode('select')} />;
}