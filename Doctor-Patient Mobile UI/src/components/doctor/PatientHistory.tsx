import { ArrowLeft, Activity, FileText, Sparkles, Heart, Thermometer, TrendingUp, Upload, Image, FileCheck, Download } from 'lucide-react';
import { useState } from 'react';

interface PatientHistoryProps {
  onNavigate: (screen: string) => void;
}

export function PatientHistory({ onNavigate }: PatientHistoryProps) {
  const [activeTab, setActiveTab] = useState(0);
  const tabs = ['AI Summary', 'Vitals', 'Visits', 'Documents'];

  const vitals = [
    { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', status: 'normal', icon: Heart, color: 'from-gray-400 to-gray-500' },
    { label: 'Heart Rate', value: '72', unit: 'bpm', status: 'normal', icon: Activity, color: 'from-gray-400 to-gray-500' },
    { label: 'Temperature', value: '98.6', unit: '°F', status: 'normal', icon: Thermometer, color: 'from-gray-400 to-gray-500' },
    { label: 'Weight', value: '75', unit: 'kg', status: 'healthy', icon: TrendingUp, color: 'from-gray-400 to-gray-500' },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] relative">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => onNavigate('dashboard')}
              className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <ArrowLeft size={20} className="text-[#4A5568]" />
            </button>
            <h2 className="text-[#2D3748] text-[20px] font-bold">Patient History</h2>
          </div>
          <button className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors">
            <Download size={20} className="text-[#4A5568]" />
          </button>
        </div>

        {/* Patient Card */}
        <div className="bg-gray-50 rounded-[24px] p-5">
          <div className="flex items-center space-x-4 mb-4">
            <img
              src="https://images.unsplash.com/photo-1755189118414-14c8dacdb082?w=100&h=100&fit=crop"
              alt="Patient"
              className="w-20 h-20 rounded-2xl object-cover"
            />
            <div className="flex-1">
              <p className="text-[#2D3748] mb-1">Rajesh Kumar</p>
              <div className="flex items-center space-x-3 text-[#718096] text-sm mb-2">
                <span>45 years</span>
                <span>•</span>
                <span>Male</span>
                <span>•</span>
                <span>O+</span>
              </div>
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 bg-gray-100 text-[#4A5568] text-xs rounded-full">
                  ID: P001
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 py-4 sticky top-0 bg-[#FAF8F3] z-10">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {tabs.map((tab, index) => (
            <button
              key={index}
              className={`px-4 py-2.5 rounded-2xl text-sm whitespace-nowrap ${
                index === activeTab
                  ? 'bg-[#0A6659] text-white shadow-sm'
                  : 'bg-white text-[#718096] shadow-sm'
              }`}
              onClick={() => setActiveTab(index)}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      <div className="px-5 pb-32">
        {/* AI Summary Tab */}
        {activeTab === 0 && (
          <>
            <div className="bg-white rounded-[24px] p-6 shadow-sm mb-4">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-gray-400 to-gray-500 rounded-2xl flex items-center justify-center">
                  <Sparkles size={24} className="text-white" />
                </div>
                <div>
                  <p className="text-[#2D3748]">AI Medical Summary</p>
                  <p className="text-[#718096] text-xs">Generated from patient records</p>
                </div>
              </div>
              <p className="text-[#4A5568] leading-relaxed mb-4">
                Patient Rajesh Kumar, 45-year-old male, has been under regular care since Oct 2025. Medical history shows recurring viral infections with complete recovery. Current vitals are stable and within normal range. No chronic conditions reported.
              </p>
              <div className="space-y-2 mb-4">
                <div className="flex items-start space-x-3 bg-gray-50 rounded-2xl p-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2" />
                  <p className="text-[#4A5568] text-sm flex-1">Last visit: Regular checkup with normal vitals</p>
                </div>
                <div className="flex items-start space-x-3 bg-gray-50 rounded-2xl p-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2" />
                  <p className="text-[#4A5568] text-sm flex-1">No ongoing medications</p>
                </div>
                <div className="flex items-start space-x-3 bg-gray-50 rounded-2xl p-3">
                  <div className="w-2 h-2 bg-gray-400 rounded-full mt-2" />
                  <p className="text-[#4A5568] text-sm flex-1">Recommended: Annual health screening due</p>
                </div>
              </div>
              <button className="w-full bg-gray-200 text-[#2D3748] py-3 rounded-xl text-sm shadow-md hover:bg-gray-300">
                Regenerate Summary
              </button>
            </div>
          </>
        )}

        {/* Vitals Tab */}
        {activeTab === 1 && (
          <>
            <h3 className="text-[#2D3748] mb-4">Latest Vitals</h3>
            <div className="grid grid-cols-2 gap-3 mb-6">
              {vitals.map((vital, index) => {
                const Icon = vital.icon;
                return (
                  <div key={index} className="bg-white rounded-[20px] p-4 shadow-sm">
                    <div className={`w-11 h-11 bg-gradient-to-br ${vital.color} rounded-xl flex items-center justify-center mb-3`}>
                      <Icon size={20} className="text-white" />
                    </div>
                    <p className="text-[#718096] text-xs mb-1">{vital.label}</p>
                    <p className="text-[#2D3748] mb-1">
                      {vital.value} <span className="text-sm text-[#A0AEC0]">{vital.unit}</span>
                    </p>
                    <span className="inline-block px-2 py-1 bg-green-50 text-green-600 text-xs rounded-lg">
                      {vital.status}
                    </span>
                  </div>
                );
              })}
            </div>

            <h3 className="text-[#2D3748] mb-4">Vitals History</h3>
            <div className="space-y-3">
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#2D3748]">Dec 8, 2025</p>
                  <span className="text-[#718096] text-xs">10:30 AM</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">BP</span>
                    <span className="text-[#2D3748]">120/80 mmHg</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">Heart Rate</span>
                    <span className="text-[#2D3748]">72 bpm</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">Temp</span>
                    <span className="text-[#2D3748]">98.6°F</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-[#2D3748]">Nov 15, 2025</p>
                  <span className="text-[#718096] text-xs">02:15 PM</span>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">BP</span>
                    <span className="text-[#2D3748]">118/78 mmHg</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">Heart Rate</span>
                    <span className="text-[#2D3748]">78 bpm</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#718096]">Temp</span>
                    <span className="text-[#2D3748]">100.2°F</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Visits Tab */}
        {activeTab === 2 && (
          <>
            <h3 className="text-[#2D3748] mb-4">Recent Visits</h3>
            <div className="space-y-3">
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#2D3748] mb-1">Regular Checkup</p>
                    <p className="text-[#718096] text-sm">Dec 8, 2025 • 10:30 AM</p>
                  </div>
                  <button className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                    <Download size={16} className="text-[#0A6659]" />
                  </button>
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Diagnosis</span>
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-xs rounded-lg">Healthy</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Doctor</span>
                    <span className="text-[#2D3748] text-xs">Dr. Rajesh Mehta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Fee</span>
                    <span className="text-[#2D3748] text-xs">₹500</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Medicines</span>
                    <span className="text-[#2D3748] text-xs">None prescribed</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#2D3748] mb-1">Fever & Cold</p>
                    <p className="text-[#718096] text-sm">Nov 15, 2025 • 02:15 PM</p>
                  </div>
                  <button className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                    <Download size={16} className="text-[#0A6659]" />
                  </button>
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Diagnosis</span>
                    <span className="px-3 py-1 bg-orange-50 text-orange-600 text-xs rounded-lg">Viral Fever</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Doctor</span>
                    <span className="text-[#2D3748] text-xs">Dr. Rajesh Mehta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Fee</span>
                    <span className="text-[#2D3748] text-xs">₹800</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Medicines</span>
                    <span className="text-[#2D3748] text-xs">Paracetamol, Cetirizine</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#2D3748] mb-1">Annual Health Checkup</p>
                    <p className="text-[#718096] text-sm">Oct 22, 2025 • 09:00 AM</p>
                  </div>
                  <button className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                    <Download size={16} className="text-[#0A6659]" />
                  </button>
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Diagnosis</span>
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-xs rounded-lg">All Clear</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Doctor</span>
                    <span className="text-[#2D3748] text-xs">Dr. Rajesh Mehta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Fee</span>
                    <span className="text-[#2D3748] text-xs">₹1,200</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Medicines</span>
                    <span className="text-[#2D3748] text-xs">Multivitamins</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#2D3748] mb-1">Skin Allergy Consultation</p>
                    <p className="text-[#718096] text-sm">Oct 10, 2025 • 03:45 PM</p>
                  </div>
                  <button className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                    <Download size={16} className="text-[#0A6659]" />
                  </button>
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Diagnosis</span>
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs rounded-lg">Contact Dermatitis</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Doctor</span>
                    <span className="text-[#2D3748] text-xs">Dr. Rajesh Mehta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Fee</span>
                    <span className="text-[#2D3748] text-xs">₹1,000</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Medicines</span>
                    <span className="text-[#2D3748] text-xs">Antihistamine Cream</span>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-[#2D3748] mb-1">Follow-up: Blood Pressure</p>
                    <p className="text-[#718096] text-sm">Sep 25, 2025 • 11:20 AM</p>
                  </div>
                  <button className="w-9 h-9 bg-emerald-50 rounded-xl flex items-center justify-center hover:bg-emerald-100 transition-colors">
                    <Download size={16} className="text-[#0A6659]" />
                  </button>
                </div>
                <div className="pt-3 border-t border-gray-100 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Diagnosis</span>
                    <span className="px-3 py-1 bg-green-50 text-green-600 text-xs rounded-lg">BP Normalized</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Doctor</span>
                    <span className="text-[#2D3748] text-xs">Dr. Rajesh Mehta</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Fee</span>
                    <span className="text-[#2D3748] text-xs">₹600</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#718096] text-xs">Medicines</span>
                    <span className="text-[#2D3748] text-xs">Continue existing meds</span>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Documents Tab */}
        {activeTab === 3 && (
          <>
            <div className="mb-4">
              <button className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[20px] shadow-lg flex items-center justify-center space-x-2 hover:scale-[1.02] active:scale-[0.98] transition-transform">
                <Upload size={20} />
                <span>Upload New Document</span>
              </button>
            </div>

            <h3 className="text-[#2D3748] mb-4">Patient Documents</h3>
            <div className="space-y-3">
              {/* X-Ray Document */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Image size={28} className="text-blue-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-1 truncate">Chest X-Ray</p>
                        <p className="text-[#718096] text-xs">Nov 15, 2025 • 2.4 MB</p>
                      </div>
                      <button className="text-[#0A6659] text-xs flex items-center space-x-1 ml-2 flex-shrink-0">
                        <Download size={14} />
                        <span>View</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded-lg">X-Ray</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#718096] text-xs rounded-lg">JPG</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Blood Test Report */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileCheck size={28} className="text-red-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-1 truncate">Blood Test Report</p>
                        <p className="text-[#718096] text-xs">Oct 22, 2025 • 1.8 MB</p>
                      </div>
                      <button className="text-[#0A6659] text-xs flex items-center space-x-1 ml-2 flex-shrink-0">
                        <Download size={14} />
                        <span>View</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-red-50 text-red-600 text-xs rounded-lg">Lab Report</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#718096] text-xs rounded-lg">PDF</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* MRI Scan */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-purple-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Image size={28} className="text-purple-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-1 truncate">MRI Scan - Brain</p>
                        <p className="text-[#718096] text-xs">Sep 10, 2025 • 5.2 MB</p>
                      </div>
                      <button className="text-[#0A6659] text-xs flex items-center space-x-1 ml-2 flex-shrink-0">
                        <Download size={14} />
                        <span>View</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded-lg">MRI</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#718096] text-xs rounded-lg">DICOM</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ECG Report */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-emerald-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Activity size={28} className="text-[#0A6659]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-1 truncate">ECG Report</p>
                        <p className="text-[#718096] text-xs">Aug 5, 2025 • 980 KB</p>
                      </div>
                      <button className="text-[#0A6659] text-xs flex items-center space-x-1 ml-2 flex-shrink-0">
                        <Download size={14} />
                        <span>View</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-emerald-50 text-[#0A6659] text-xs rounded-lg">ECG</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#718096] text-xs rounded-lg">PDF</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Prescription */}
              <div className="bg-white rounded-[20px] p-5 shadow-sm">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                    <FileText size={28} className="text-orange-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-[#2D3748] mb-1 truncate">Prescription - Nov Visit</p>
                        <p className="text-[#718096] text-xs">Nov 15, 2025 • 450 KB</p>
                      </div>
                      <button className="text-[#0A6659] text-xs flex items-center space-x-1 ml-2 flex-shrink-0">
                        <Download size={14} />
                        <span>View</span>
                      </button>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="px-2 py-1 bg-orange-50 text-orange-600 text-xs rounded-lg">Prescription</span>
                      <span className="px-2 py-1 bg-gray-100 text-[#718096] text-xs rounded-lg">PDF</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Start Treatment Button - Floating */}
      <div className="absolute bottom-6 left-0 right-0 px-5 z-20">
        <button
          onClick={() => onNavigate('treatment')}
          className="w-full bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white py-4 rounded-[24px] shadow-[0_8px_32px_rgba(10,102,89,0.3)] hover:shadow-[0_12px_48px_rgba(10,102,89,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all"
        >
          Start Treatment
        </button>
      </div>
    </div>
  );
}