import { ArrowLeft, FileText, Download, Calendar, Pill, ChevronRight, Plus, Upload, QrCode, Hash } from 'lucide-react';
import { useState } from 'react';

interface PrescriptionsProps {
  onNavigate: (screen: string) => void;
}

export function Prescriptions({ onNavigate }: PrescriptionsProps) {
  const [selectedPrescription, setSelectedPrescription] = useState<number | null>(null);
  const [showImportOptions, setShowImportOptions] = useState(false);
  const [showImportSuccess, setShowImportSuccess] = useState(false);

  const prescriptions = [
    {
      id: 1,
      date: 'January 7, 2026',
      doctor: 'Dr. Rajesh Mehta',
      diagnosis: 'Viral Fever (Acute)',
      medicines: 2,
      status: 'active',
      visitType: 'Consultation'
    },
    {
      id: 2,
      date: 'December 28, 2025',
      doctor: 'Dr. Rajesh Mehta',
      diagnosis: 'Regular Checkup',
      medicines: 1,
      status: 'completed',
      visitType: 'Follow-up'
    },
    {
      id: 3,
      date: 'December 15, 2025',
      doctor: 'Dr. Rajesh Mehta',
      diagnosis: 'Seasonal Allergies',
      medicines: 3,
      status: 'completed',
      visitType: 'Consultation'
    }
  ];

  const handleViewPrescription = (id: number) => {
    setSelectedPrescription(id);
    onNavigate('prescription-view');
  };

  const handleUploadPDF = () => {
    console.log('Uploading prescription PDF...');
    setShowImportOptions(false);
    setShowImportSuccess(true);
    setTimeout(() => setShowImportSuccess(false), 3000);
  };

  const handleScanQR = () => {
    console.log('Scanning QR code...');
    setShowImportOptions(false);
    setShowImportSuccess(true);
    setTimeout(() => setShowImportSuccess(false), 3000);
  };

  const handleEnterCode = () => {
    console.log('Entering prescription code...');
    setShowImportOptions(false);
    setShowImportSuccess(true);
    setTimeout(() => setShowImportSuccess(false), 3000);
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigate('dashboard')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">My Prescriptions</h2>
            <p className="text-[#718096] text-sm">View your medical prescriptions</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      

      {/* Prescriptions List */}
      <div className="px-5 pb-6">
        <div className="flex items-center justify-between mb-4">
          
          <button
            onClick={() => setShowImportOptions(true)}
            className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white p-[20px] rounded-full shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center space-x-2 ml-[243px] px-[20px] py-[10px] mt-[20px] mr-[0px] mb-[0px]"
          >
            <Plus size={18} />
            <span className="text-sm">Import</span>
          </button>
        </div>
        <div className="space-y-3">
          {prescriptions.map((prescription) => (
            <button
              key={prescription.id}
              onClick={() => handleViewPrescription(prescription.id)}
              className="w-full bg-white rounded-[24px] p-5 shadow-sm hover:shadow-md transition-all active:scale-95 mt-[0px] mr-[0px] mb-[12px] ml-[0px] px-[20px] py-[12px]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-start space-x-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    prescription.status === 'active' 
                      ? 'bg-gradient-to-br from-[#0A6659] to-[#0D8B7A]' 
                      : 'bg-gray-100'
                  }`}>
                    <FileText size={20} className={prescription.status === 'active' ? 'text-white' : 'text-[#718096]'} />
                  </div>
                  <div className="text-left">
                    <p className="text-[#2D3748] mb-1">{prescription.diagnosis}</p>
                    <p className="text-[#718096] text-sm">{prescription.doctor}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-[#CBD5E0]" />
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                <div className="flex items-center space-x-4 text-sm">
                  <div className="flex items-center space-x-1.5 text-[#718096]">
                    <Calendar size={14} />
                    <span>{prescription.date}</span>
                  </div>
                  <div className="flex items-center space-x-1.5 text-[#718096]">
                    <Pill size={14} />
                    <span>{prescription.medicines} medicines</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  prescription.status === 'active'
                    ? 'bg-green-50 text-green-600'
                    : 'bg-gray-100 text-[#718096]'
                }`}>
                  {prescription.status === 'active' ? 'Active' : 'Completed'}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Empty State (if no prescriptions) */}
      {prescriptions.length === 0 && (
        <div className="px-5 py-12">
          <div className="bg-white rounded-[24px] p-8 shadow-sm text-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FileText size={24} className="text-[#A0AEC0]" />
            </div>
            <p className="text-[#2D3748] mb-2">No Prescriptions Yet</p>
            <p className="text-[#718096] text-sm">
              Your prescriptions will appear here after your consultations
            </p>
          </div>
        </div>
      )}

      {/* Import Options Modal */}
      {showImportOptions && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowImportOptions(false)}
        >
          <div 
            className="bg-white rounded-t-[32px] w-full animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drag Handle */}
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
            </div>

            {/* Header */}
            <div className="px-5 pt-4 pb-5 border-b border-gray-100">
              <h3 className="text-[#2D3748]">Import Prescription</h3>
              <p className="text-[#718096] text-sm mt-1">Choose how you received your prescription</p>
            </div>

            {/* Import Options */}
            <div className="px-5 py-6 space-y-3">
              {/* Upload PDF from WhatsApp/Email */}
              <button
                onClick={handleUploadPDF}
                className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white p-5 rounded-[24px] shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Upload size={24} />
                </div>
                <div className="text-left flex-1">
                  <p className="font-semibold">Upload PDF</p>
                  <p className="text-white/80 text-sm">From WhatsApp, Email or Gallery</p>
                </div>
              </button>

              {/* Scan QR Code */}
              

              {/* Enter Prescription Code */}
              

              <button
                onClick={() => setShowImportOptions(false)}
                className="w-full bg-gray-100 text-[#2D3748] py-4 rounded-[24px] hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Notification */}
      {showImportSuccess && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-50 animate-slide-down">
          <div className="bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] text-white px-6 py-4 rounded-[20px] shadow-2xl flex items-center space-x-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <FileText size={20} />
            </div>
            <div>
              <p className="font-semibold">Prescription Imported!</p>
              <p className="text-white/80 text-sm">Added to your records</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}