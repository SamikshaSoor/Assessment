import { ArrowLeft, QrCode, CheckCircle, XCircle, Scan, User, Home, Bus, Trophy } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminQRScannerScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminQRScannerScreen({ navigate, event }: AdminQRScannerScreenProps) {
  const [isScanning, setIsScanning] = useState(false);
  const [scanPurpose, setScanPurpose] = useState<'entry' | 'lodging' | 'transport' | null>(null);
  const [lastScan, setLastScan] = useState<any>(null);

  const purposes = [
    {
      id: 'entry',
      label: 'Facility Entry',
      description: 'Verify team entry to sports facility',
      icon: Trophy,
      color: '#0A6659',
      bgColor: '#E8F5F1',
    },
    {
      id: 'lodging',
      label: 'Lodging Check-in',
      description: 'Verify accommodation check-in',
      icon: Home,
      color: '#1E90FF',
      bgColor: '#EFF6FF',
    },
    {
      id: 'transport',
      label: 'Transport Boarding',
      description: 'Verify transport boarding',
      icon: Bus,
      color: '#FF8A00',
      bgColor: '#FFF7ED',
    },
  ];

  const startScanning = (purpose: 'entry' | 'lodging' | 'transport') => {
    setScanPurpose(purpose);
    setIsScanning(true);
    
    // Simulate scan after 2 seconds
    setTimeout(() => {
      handleScanSuccess();
    }, 2000);
  };

  const handleScanSuccess = () => {
    const mockScan = {
      teamId: 'team-1',
      teamName: 'Warriors XI',
      teamLogo: '⚔️',
      captainName: 'Rohit Sharma',
      playersCount: 15,
      timestamp: new Date().toLocaleString(),
      purpose: scanPurpose,
      status: 'verified',
    };

    setLastScan(mockScan);
    setIsScanning(false);
    toast.success(`${mockScan.teamName} verified successfully!`);

    // Log the scan
    console.log('QR Scan logged:', mockScan);
  };

  const cancelScan = () => {
    setIsScanning(false);
    setScanPurpose(null);
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-event-detail', { event })}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div className="flex-1">
            <h2 className="text-[#39434F]">QR Code Verification</h2>
            <p className="text-[#718096] text-[12px]">{event?.name}</p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-4">
        {!isScanning && !lastScan && (
          <>
            {/* Select Purpose */}
            <div className="mb-4">
              <h3 className="text-[#39434F] font-semibold text-[14px] mb-3">Select Verification Purpose</h3>
              <div className="space-y-3">
                {purposes.map((purpose) => {
                  const Icon = purpose.icon;
                  return (
                    <button
                      key={purpose.id}
                      onClick={() => startScanning(purpose.id as any)}
                      className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-12 h-12 rounded-[10px] flex items-center justify-center"
                          style={{ backgroundColor: purpose.bgColor }}
                        >
                          <Icon className="w-6 h-6" style={{ color: purpose.color }} />
                        </div>
                        <div className="flex-1">
                          <h4 className="text-[#39434F] font-medium text-[14px] mb-0.5">
                            {purpose.label}
                          </h4>
                          <p className="text-[#718096] text-[12px]">{purpose.description}</p>
                        </div>
                        <QrCode className="w-5 h-5 text-[#D1D5DB]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Info */}
            <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[12px] p-4">
              <p className="text-[#1E90FF] text-[12px] leading-relaxed">
                <strong>How it works:</strong><br />
                1. Select verification purpose<br />
                2. Point camera at team QR code<br />
                3. System will verify and log entry
              </p>
            </div>
          </>
        )}

        {isScanning && (
          <div className="bg-white rounded-[16px] p-6 border border-[#ECEFF2]">
            {/* Scanner UI */}
            <div className="mb-4">
              <div className="w-full aspect-square bg-[#F5F6F8] rounded-[12px] flex items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 border-4 border-[#0A6659] rounded-[12px] relative">
                    {/* Scanner corners */}
                    <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-[#0A6659]" />
                    <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-[#0A6659]" />
                    <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-[#0A6659]" />
                    <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-[#0A6659]" />
                    
                    {/* Scanning line */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-full h-0.5 bg-[#0A6659] animate-pulse" />
                    </div>
                  </div>
                </div>
                <Scan className="w-16 h-16 text-[#0A6659] animate-pulse" />
              </div>
            </div>

            <div className="text-center mb-4">
              <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">Scanning QR Code...</h3>
              <p className="text-[#718096] text-[12px]">
                Purpose: {purposes.find(p => p.id === scanPurpose)?.label}
              </p>
            </div>

            <button
              onClick={cancelScan}
              className="w-full h-12 bg-[#F5F6F8] text-[#39434F] border border-[#ECEFF2] rounded-[10px] font-medium hover:bg-[#ECEFF2] transition-colors"
            >
              Cancel Scan
            </button>
          </div>
        )}

        {lastScan && !isScanning && (
          <div className="space-y-4">
            {/* Scan Result */}
            <div className="bg-white rounded-[12px] p-5 border-2 border-[#10B981]">
              <div className="flex items-center justify-center mb-4">
                <div className="w-16 h-16 bg-[#ECFDF5] rounded-full flex items-center justify-center">
                  <CheckCircle className="w-8 h-8 text-[#10B981]" />
                </div>
              </div>

              <h3 className="text-[#39434F] font-bold text-[18px] text-center mb-1">Verification Successful!</h3>
              <p className="text-[#718096] text-[13px] text-center mb-4">
                {purposes.find(p => p.id === lastScan.purpose)?.label}
              </p>

              {/* Team Details */}
              <div className="bg-[#F5F6F8] rounded-[10px] p-4 mb-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-[32px]">{lastScan.teamLogo}</span>
                  <div className="flex-1">
                    <h4 className="text-[#39434F] font-semibold text-[15px] mb-0.5">
                      {lastScan.teamName}
                    </h4>
                    <p className="text-[#718096] text-[12px]">
                      {lastScan.playersCount} Players
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-3 border-t border-white">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Captain</span>
                    <span className="text-[#39434F] font-medium">{lastScan.captainName}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Team ID</span>
                    <span className="text-[#39434F] font-medium">{lastScan.teamId.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Time</span>
                    <span className="text-[#39434F] font-medium">{lastScan.timestamp}</span>
                  </div>
                </div>
              </div>

              <div className="bg-[#ECFDF5] border border-[#BBF7D0] rounded-[8px] p-3 mb-4">
                <div className="flex items-center gap-2 text-[#10B981] text-[12px]">
                  <CheckCircle className="w-4 h-4" />
                  <span className="font-medium">Entry logged successfully</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setLastScan(null)}
                className="h-12 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                New Scan
              </button>
              <button
                onClick={() => navigate('admin-event-detail', { event })}
                className="h-12 bg-[#0A6659] text-white rounded-[10px] font-medium hover:bg-[#086650] transition-colors"
              >
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
