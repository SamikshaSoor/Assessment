import { X } from 'lucide-react';
import { useEffect } from 'react';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function BottomSheet({ isOpen, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />
      
      {/* Bottom Sheet */}
      <div className="relative w-full max-w-[402px] bg-white rounded-t-[24px] max-h-[80vh] flex flex-col animate-slide-up">
        {/* Handle */}
        <div className="flex justify-center pt-2 pb-1">
          <div className="w-[40px] h-[4px] bg-[#ECEFF2] rounded-full" />
        </div>
        
        {/* Header */}
        <div className="flex items-center justify-between px-[18px] py-4 border-b border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold">{title}</h3>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-[#F5F6F8]"
          >
            <X className="w-5 h-5 text-[#718096]" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto px-[18px] py-5">
          {children}
        </div>
      </div>
    </div>
  );
}
