import { ArrowLeft, FileText, Download, Eye, Calendar, Activity, Heart, Droplet, Pill } from 'lucide-react';

interface MyHealthRecordsProps {
  onNavigate: (screen: string) => void;
}

export function MyHealthRecords({ onNavigate }: MyHealthRecordsProps) {
  const records = [
    {
      id: 1,
      type: 'Prescription',
      title: 'General Checkup Prescription',
      doctor: 'Dr. Rajesh Mehta',
      date: 'Dec 8, 2025',
      icon: Pill,
      color: 'from-blue-500 to-purple-600',
      fileSize: '1.2 MB'
    },
    {
      id: 2,
      type: 'Lab Report',
      title: 'Blood Test Report',
      doctor: 'Dr. Rajesh Mehta',
      date: 'Dec 5, 2025',
      icon: Droplet,
      color: 'from-red-500 to-pink-600',
      fileSize: '2.5 MB'
    },
    {
      id: 3,
      type: 'X-Ray',
      title: 'Chest X-Ray',
      doctor: 'Dr. Rajesh Mehta',
      date: 'Nov 28, 2025',
      icon: Activity,
      color: 'from-emerald-500 to-teal-600',
      fileSize: '3.8 MB'
    },
    {
      id: 4,
      type: 'Medical Certificate',
      title: 'Fitness Certificate',
      doctor: 'Dr. Rajesh Mehta',
      date: 'Nov 20, 2025',
      icon: FileText,
      color: 'from-orange-500 to-amber-600',
      fileSize: '0.8 MB'
    }
  ];

  const vitals = [
    { label: 'Blood Pressure', value: '120/80', unit: 'mmHg', color: 'from-red-400 to-red-600' },
    { label: 'Heart Rate', value: '72', unit: 'bpm', color: 'from-pink-400 to-pink-600' },
    { label: 'Blood Sugar', value: '95', unit: 'mg/dL', color: 'from-blue-400 to-blue-600' },
    { label: 'Temperature', value: '98.6', unit: '°F', color: 'from-orange-400 to-orange-600' }
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F3] pb-20">
      {/* Header */}
      <div className="bg-white px-5 pt-16 pb-6 rounded-b-[32px] shadow-sm">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => onNavigate('profile')}
            className="w-11 h-11 bg-gray-100 rounded-full flex items-center justify-center"
          >
            <ArrowLeft size={20} className="text-[#4A5568]" />
          </button>
          <div>
            <h2 className="text-[#2D3748]">My Health Records</h2>
            <p className="text-[#718096] text-sm">All your medical documents</p>
          </div>
        </div>
      </div>

      {/* Latest Vitals */}
      <div className="px-5 py-6">
        <h3 className="text-[#2D3748] mb-4">Latest Vitals</h3>
        <div className="grid grid-cols-2 gap-3 mb-6">
          {vitals.map((vital, index) => (
            <div key={index} className="bg-white rounded-[20px] p-4 shadow-sm">
              <div className={`w-10 h-10 bg-gradient-to-br ${vital.color} rounded-xl flex items-center justify-center mb-3`}>
                <Heart size={18} className="text-white" />
              </div>
              <p className="text-[#718096] text-xs mb-1">{vital.label}</p>
              <div className="flex items-baseline space-x-1">
                <p className="text-[#2D3748]">{vital.value}</p>
                <p className="text-[#A0AEC0] text-xs">{vital.unit}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Medical Records */}
        <h3 className="text-[#2D3748] mb-4">Medical Documents</h3>
        <div className="space-y-3">
          {records.map((record) => {
            const Icon = record.icon;
            return (
              <div
                key={record.id}
                className="bg-white rounded-[24px] p-5 shadow-sm"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-br ${record.color} rounded-[16px] flex items-center justify-center flex-shrink-0`}>
                    <Icon size={22} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[#2D3748] mb-1">{record.title}</p>
                    <p className="text-[#718096] text-sm mb-1">{record.doctor}</p>
                    <div className="flex items-center space-x-3 text-[#A0AEC0] text-xs">
                      <div className="flex items-center space-x-1">
                        <Calendar size={12} />
                        <span>{record.date}</span>
                      </div>
                      <span>•</span>
                      <span>{record.fileSize}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="grid grid-cols-2 gap-3 pt-4 border-t border-gray-100">
                  <button className="py-3 bg-gray-50 text-[#2D3748] rounded-xl text-sm flex items-center justify-center space-x-2 hover:bg-gray-100 transition-colors">
                    <Eye size={16} />
                    <span>View</span>
                  </button>
                  <button className="py-3 bg-gradient-to-r from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] text-white rounded-xl text-sm flex items-center justify-center space-x-2 hover:scale-[1.02] transition-transform">
                    <Download size={16} />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Upload New Document */}
        <button className="w-full mt-6 bg-white border-2 border-dashed border-gray-300 rounded-[24px] p-6 hover:border-[#0A6659] hover:bg-gray-50 transition-all">
          <div className="flex flex-col items-center">
            <div className="w-14 h-14 bg-gradient-to-br from-[#0A6659] via-[#0D8B7A] to-[#00D9FF] rounded-2xl flex items-center justify-center mb-3">
              <FileText size={24} className="text-white" />
            </div>
            <p className="text-[#2D3748] mb-1">Upload New Document</p>
            <p className="text-[#718096] text-sm">Add medical reports, prescriptions, etc.</p>
          </div>
        </button>
      </div>
    </div>
  );
}