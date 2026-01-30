import { ReactNode } from 'react';
import { Wifi, Signal, Battery } from 'lucide-react';

interface IPhone16ProMockupProps {
  children: ReactNode;
}

export function IPhone16ProMockup({ children }: IPhone16ProMockupProps) {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 p-8">
      {/* iPhone 16 Pro Frame */}
      <div className="relative">
        {/* Device Shadow with Premium Glow */}
        <div className="absolute inset-0 bg-[#0A6659]/15 blur-3xl scale-95 rounded-[60px]" />
        
        {/* Device Frame */}
        <div className="relative bg-gradient-to-b from-gray-300 to-gray-400 rounded-[60px] p-3 shadow-2xl">
          {/* Screen Bezel */}
          <div className="bg-gray-900 rounded-[52px] p-[3px]">
            {/* Screen */}
            <div className="bg-[#F5F7FA] rounded-[49px] w-[393px] h-[852px] relative overflow-hidden">
              {/* Dynamic Island */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[126px] h-[37px] bg-black rounded-b-[20px] z-50" />
              
              {/* iOS Status Bar */}
              <div className="absolute top-0 left-0 right-0 h-[50px] z-40 px-8 pt-3">
                {/* Left side - Time */}
                <div className="absolute left-8 top-3">
                  <p className="text-[#1A1A1A] text-[15px]">9:41</p>
                </div>
                
                {/* Right side - Icons */}
                <div className="absolute right-8 top-3 flex items-center space-x-1">
                  <Signal size={16} className="text-[#1A1A1A]" strokeWidth={2.5} />
                  <Wifi size={16} className="text-[#1A1A1A]" strokeWidth={2.5} />
                  <Battery size={20} className="text-[#1A1A1A]" strokeWidth={2.5} />
                </div>
              </div>
              
              {/* Content - Fixed positioning */}
              <div className="absolute inset-0 overflow-y-auto overflow-x-hidden scrollbar-hide">
                {children}
              </div>
            </div>
          </div>
          
          {/* Side Buttons */}
          <div className="absolute left-[-4px] top-[180px] w-[4px] h-[60px] bg-gray-400 rounded-l-lg" />
          <div className="absolute left-[-4px] top-[250px] w-[4px] h-[60px] bg-gray-400 rounded-l-lg" />
          <div className="absolute left-[-4px] top-[320px] w-[4px] h-[60px] bg-gray-400 rounded-l-lg" />
          <div className="absolute right-[-4px] top-[220px] w-[4px] h-[80px] bg-gray-400 rounded-r-lg" />
        </div>
      </div>
    </div>
  );
}