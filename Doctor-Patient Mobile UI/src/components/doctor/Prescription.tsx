import { ArrowLeft, FileText, Share2, Download, Phone, Mail } from 'lucide-react';
import { useState } from 'react';

interface PrescriptionProps {
  onNavigate: (screen: string) => void;
}

export function Prescription({ onNavigate }: PrescriptionProps) {
  const [showShareOptions, setShowShareOptions] = useState(false);
  const prescriptionCode = "RX2026-001"; // Unique prescription reference code

  const handleDownloadPDF = () => {
    // Simulate PDF download
    console.log('Downloading prescription PDF...');
    alert('Prescription PDF downloaded successfully!');
  };

  const handleShareWhatsApp = () => {
    console.log('Sharing via WhatsApp...');
    alert('Opening WhatsApp to share prescription...');
    setShowShareOptions(false);
  };

  const handleShareEmail = () => {
    console.log('Sharing via Email...');
    alert('Opening email to share prescription...');
    setShowShareOptions(false);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header - No Print */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm print:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('treatment')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <div>
              <h2 className="text-[#2D3748]">Prescription</h2>
              <p className="text-[#718096] text-sm">Ready to share</p>
            </div>
          </div>
          <div className="w-11 h-11 bg-gradient-to-br from-[#0A6659] to-[#0D8B7A] rounded-full flex items-center justify-center">
            <FileText size={20} className="text-white" />
          </div>
        </div>
      </div>

      {/* Action Buttons - No Print */}
      <div className="px-5 pt-6 pb-4 print:hidden">
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setShowShareOptions(true)}
            className="bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[24px] shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center justify-center space-x-2"
          >
            <Share2 size={20} />
            <span>Share PDF</span>
          </button>
          <button
            onClick={handleDownloadPDF}
            className="bg-white text-[#2D3748] py-4 rounded-[24px] shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center justify-center space-x-2 border-2 border-gray-200"
          >
            <Download size={20} />
            <span>Download</span>
          </button>
        </div>
      </div>

      {/* Prescription Content - Printable */}
      <div className="px-5 pt-4 pb-8 print:px-8 print:pt-8">
        <div className="bg-white rounded-[24px] shadow-lg print:shadow-none print:rounded-none">
          {/* Letterhead */}
          <div className="border-b-4 border-[#0A6659] p-6 print:p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-[#0A6659] text-2xl mb-2">Dr. Rajesh Mehta</h1>
                <p className="text-[#718096] mb-1">MBBS, MD (General Medicine)</p>
                <p className="text-[#718096] mb-1">Reg. No: MH-2023-12345</p>
                <p className="text-[#718096] mb-1">Member: Indian Medical Association</p>
              </div>
              <div className="w-20 h-20 bg-gradient-to-br from-[#0A6659] to-[#0D8B7A] rounded-2xl flex items-center justify-center">
                <FileText size={40} className="text-white" />
              </div>
            </div>
            <div className="text-[#718096] space-y-1">
              <p>Mehta Clinic, Shop No. 12, Ground Floor</p>
              <p>Green Park, Mumbai - 400001, Maharashtra</p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-2">
                  <Phone size={14} />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail size={14} />
                  <span>dr.mehta@clinic.com</span>
                </div>
              </div>
            </div>
          </div>

          {/* Patient Details */}
          <div className="bg-gradient-to-br from-emerald-50 to-cyan-50 p-6 print:p-8">
            <h3 className="text-[#0A6659] mb-4">Patient Information</h3>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-[#718096] text-xs mb-1">Patient Name</p>
                <p className="text-[#2D3748] font-semibold">Rajesh Kumar</p>
              </div>
              <div>
                <p className="text-[#718096] text-xs mb-1">Age / Gender</p>
                <p className="text-[#2D3748] font-semibold">45 yrs / Male</p>
              </div>
              <div>
                <p className="text-[#718096] text-xs mb-1">Date</p>
                <p className="text-[#2D3748] font-semibold">January 7, 2026</p>
              </div>
              <div>
                <p className="text-[#718096] text-xs mb-1">Patient ID</p>
                <p className="text-[#2D3748] font-semibold">#P12345</p>
              </div>
              <div>
                <p className="text-[#718096] text-xs mb-1">Contact</p>
                <p className="text-[#2D3748] font-semibold">+91 98765 12345</p>
              </div>
              <div>
                <p className="text-[#718096] text-xs mb-1">Blood Group</p>
                <p className="text-[#2D3748] font-semibold">O+</p>
              </div>
            </div>
          </div>

          {/* Vitals */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span>Vitals</span>
            </h4>
            <div className="ml-3.5 space-y-2 text-sm text-[#2D3748]">
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-[#718096]">Blood Pressure</span>
                <span className="font-semibold">120/80 mmHg</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-[#718096]">Temperature</span>
                <span className="font-semibold">98.6°F</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-gray-50">
                <span className="text-[#718096]">Pulse Rate</span>
                <span className="font-semibold">72 bpm</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#718096]">SpO2</span>
                <span className="font-semibold">98%</span>
              </div>
            </div>
          </div>

          {/* Chief Complaints */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span>Chief Complaints</span>
            </h4>
            <p className="text-[#2D3748] text-sm leading-relaxed ml-3.5">
              Patient shows symptoms of viral fever. Blood pressure and vitals are normal. 
              Complaining of body aches, mild headache, and fatigue for the past 2 days.
            </p>
          </div>

          {/* Diagnosis */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span>Diagnosis</span>
            </h4>
            <p className="text-[#2D3748] text-sm leading-relaxed ml-3.5 font-semibold">
              Viral Fever (Acute)
            </p>
          </div>

          {/* Prescription - Rx */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-4 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span className="text-xl">Rx</span>
            </h4>
            <div className="ml-3.5 space-y-4">
              {/* Medicine 1 */}
              <div className="bg-emerald-50 rounded-2xl p-4 print:border print:border-emerald-200">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-[#2D3748] font-semibold mb-1">1. Paracetamol 500mg</p>
                    <p className="text-[#718096] text-sm">Tablet</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Dosage</p>
                    <p className="text-[#2D3748]">1-0-1</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Timing</p>
                    <p className="text-[#2D3748]">After meals</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Duration</p>
                    <p className="text-[#2D3748]">5 days</p>
                  </div>
                </div>
              </div>

              {/* Medicine 2 */}
              <div className="bg-blue-50 rounded-2xl p-4 print:border print:border-blue-200">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-[#2D3748] font-semibold mb-1">2. Cetirizine 10mg</p>
                    <p className="text-[#718096] text-sm">Tablet</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mt-3 text-sm">
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Dosage</p>
                    <p className="text-[#2D3748]">0-0-1</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Timing</p>
                    <p className="text-[#2D3748]">Before bed</p>
                  </div>
                  <div>
                    <p className="text-[#718096] text-xs mb-1">Duration</p>
                    <p className="text-[#2D3748]">3 days</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Treatment & Advice */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span>Treatment & Advice</span>
            </h4>
            <ul className="text-[#2D3748] text-sm leading-relaxed ml-3.5 space-y-2 list-disc list-inside">
              <li>Take adequate rest for at least 3-5 days</li>
              <li>Drink plenty of fluids (water, juice, soup)</li>
              <li>Avoid cold beverages and ice cream</li>
              <li>Steam inhalation twice daily</li>
              <li>Maintain good hygiene, wash hands frequently</li>
              <li>Avoid contact with others to prevent spread</li>
            </ul>
          </div>

          {/* Next Visit */}
          <div className="p-6 border-b border-gray-100 print:p-8">
            <h4 className="text-[#0A6659] mb-3 flex items-center space-x-2">
              <span className="w-1.5 h-6 bg-[#0A6659] rounded-full" />
              <span>Next Visit</span>
            </h4>
            <div className="ml-3.5 bg-emerald-50 rounded-2xl p-4 print:border print:border-emerald-200">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[#718096] text-xs mb-1">Follow-up Appointment</p>
                  <p className="text-[#2D3748] font-semibold">December 15, 2025</p>
                </div>
                <div className="text-right">
                  <p className="text-[#718096] text-xs mb-1">Time</p>
                  <p className="text-[#2D3748] font-semibold">10:00 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Doctor Signature */}
          <div className="p-6 print:p-8">
            <div className="flex items-end justify-end">
              <div className="text-right">
                <div className="border-t-2 border-[#0A6659] pt-3 px-8 mt-4">
                  <p className="text-[#2D3748] font-semibold mb-1">Dr. Rajesh Mehta</p>
                  <p className="text-[#718096] text-sm">MBBS, MD</p>
                  <p className="text-[#718096] text-xs">Reg. No: MH-2023-12345</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-4 rounded-b-[24px] print:rounded-none text-center">
            {/* Prescription Reference Code */}
            <div className="mb-4">
              <p className="text-[#718096] text-xs mb-2">Prescription Reference Code</p>
              <div className="inline-flex items-center bg-gradient-to-r from-[#0A6659] to-[#0D8B7A] text-white px-6 py-3 rounded-full">
                <p className="font-mono font-semibold text-lg tracking-wider">{prescriptionCode}</p>
              </div>
              <p className="text-[#A0AEC0] text-xs mt-2">Use this code to import prescription in the app</p>
            </div>
            <p className="text-[#A0AEC0] text-xs">
              This is a computer-generated prescription and does not require a physical signature.
            </p>
            <p className="text-[#A0AEC0] text-xs mt-1">
              For any queries, please contact: +91 98765 43210
            </p>
          </div>
        </div>
      </div>

      {/* Share Options Modal */}
      {showShareOptions && (
        <div 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end"
          onClick={() => setShowShareOptions(false)}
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
              <h3 className="text-[#2D3748]">Share Prescription</h3>
              <p className="text-[#718096] text-sm mt-1">Choose sharing method</p>
            </div>

            {/* Share Options */}
            <div className="px-5 py-6 space-y-3">
              <button
                onClick={handleShareWhatsApp}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white p-5 rounded-[24px] shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Phone size={24} />
                </div>
                <div className="text-left">
                  <p className="font-semibold">Share via WhatsApp</p>
                  <p className="text-white/80 text-sm">Send directly to patient</p>
                </div>
              </button>

              <button
                onClick={handleShareEmail}
                className="w-full bg-gradient-to-r from-blue-500 to-blue-600 text-white p-5 rounded-[24px] shadow-lg hover:shadow-xl active:scale-95 transition-all flex items-center space-x-4"
              >
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <Mail size={24} />
                </div>
                <div className="text-left">
                  <p className="font-semibold">Share via Email</p>
                  <p className="text-white/80 text-sm">Send to email address</p>
                </div>
              </button>

              <button
                onClick={handleDownloadPDF}
                className="w-full bg-white text-[#2D3748] p-5 rounded-[24px] shadow-sm hover:shadow-md active:scale-95 transition-all flex items-center space-x-4 border-2 border-gray-200"
              >
                <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                  <Download size={24} className="text-[#718096]" />
                </div>
                <div className="text-left">
                  <p className="font-semibold">Download PDF</p>
                  <p className="text-[#718096] text-sm">Save to device</p>
                </div>
              </button>

              <button
                onClick={() => setShowShareOptions(false)}
                className="w-full bg-gray-100 text-[#2D3748] py-4 rounded-[24px] hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}