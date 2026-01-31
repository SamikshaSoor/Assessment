import { ArrowLeft, Clock, ToggleLeft, ToggleRight, AlertCircle, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface EmployeeSportsScreenProps {
  navigate: (screen: string, data?: any) => void;
}

export default function EmployeeSportsScreen({ navigate }: EmployeeSportsScreenProps) {
  const [sports, setSports] = useState([
    {
      id: 'S001',
      name: 'Badminton',
      icon: '🏸',
      facilities: 3,
      activeSlots: 10,
      totalSlots: 12,
      status: 'active',
      disabledTimeRanges: []
    },
    {
      id: 'S002',
      name: 'Football',
      icon: '⚽',
      facilities: 2,
      activeSlots: 6,
      totalSlots: 8,
      status: 'active',
      disabledTimeRanges: ['3:00 PM - 5:00 PM']
    },
    {
      id: 'S003',
      name: 'Tennis',
      icon: '🎾',
      facilities: 2,
      activeSlots: 8,
      totalSlots: 10,
      status: 'active',
      disabledTimeRanges: []
    },
    {
      id: 'S004',
      name: 'Basketball',
      icon: '🏀',
      facilities: 1,
      activeSlots: 0,
      totalSlots: 8,
      status: 'disabled',
      disabledTimeRanges: ['All Day - Maintenance']
    },
    {
      id: 'S005',
      name: 'Swimming',
      icon: '🏊',
      facilities: 1,
      activeSlots: 10,
      totalSlots: 12,
      status: 'active',
      disabledTimeRanges: []
    },
    {
      id: 'S006',
      name: 'Cricket',
      icon: '🏏',
      facilities: 1,
      activeSlots: 5,
      totalSlots: 8,
      status: 'active',
      disabledTimeRanges: []
    },
  ]);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3 mb-3">
          <button 
            onClick={() => navigate('employee-dashboard')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div>
            <h2 className="text-[#39434F]">Sports Management</h2>
            <p className="text-[#718096] text-[12px]">View and manage sport availability</p>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[10px] p-3">
          <div className="flex gap-2">
            <AlertCircle className="w-4 h-4 text-[#1E90FF] flex-shrink-0 mt-0.5" />
            <p className="text-[#1E40AF] text-[11px]">
              You can enable/disable sports for specific time ranges. Disabled sports won't appear in booking flow.
            </p>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Sports List */}
        <div className="space-y-3">
          {sports.map((sport) => (
            <button
              key={sport.id}
              onClick={() => navigate('employee-sport-availability', { sport })}
              className="w-full bg-white rounded-[12px] p-4 border border-[#ECEFF2] hover:border-[#0A6659] transition-all active:scale-[0.98] text-left"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="text-[32px]">{sport.icon}</div>
                  <div>
                    <p className="text-[#39434F] font-semibold text-[14px] mb-0.5">{sport.name}</p>
                    <p className="text-[#718096] text-[11px]">{sport.facilities} Facilities</p>
                  </div>
                </div>
                <div className={`p-2 rounded-[8px] ${
                  sport.status === 'active' ? 'bg-[#ECFDF5]' : 'bg-[#FEF2F2]'
                }`}>
                  {sport.status === 'active' ? (
                    <ToggleRight className="w-5 h-5 text-[#10B981]" />
                  ) : (
                    <ToggleLeft className="w-5 h-5 text-[#EF4444]" />
                  )}
                </div>
              </div>

              {/* Slots Status */}
              <div className="mb-3">
                <div className="flex items-center justify-between text-[11px] mb-1">
                  <span className="text-[#718096]">Available Slots</span>
                  <span className="text-[#39434F] font-medium">
                    {sport.activeSlots}/{sport.totalSlots}
                  </span>
                </div>
                <div className="w-full bg-[#F5F6F8] rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all ${
                      sport.status === 'active' ? 'bg-[#0A6659]' : 'bg-[#EF4444]'
                    }`}
                    style={{ width: `${(sport.activeSlots / sport.totalSlots) * 100}%` }}
                  />
                </div>
              </div>

              {/* Disabled Time Ranges */}
              {sport.disabledTimeRanges.length > 0 && (
                <div className="pt-3 border-t border-[#ECEFF2]">
                  <div className="flex items-start gap-2">
                    <Clock className="w-3.5 h-3.5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-[#718096] text-[10px] mb-1">Disabled Times:</p>
                      {sport.disabledTimeRanges.map((range, index) => (
                        <p key={index} className="text-[#FF8A00] text-[11px] font-medium">
                          {range}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center justify-between pt-3 border-t border-[#ECEFF2] mt-3">
                <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${
                  sport.status === 'active'
                    ? 'bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]'
                    : 'bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]'
                }`}>
                  {sport.status === 'active' ? 'Active' : 'Disabled'}
                </div>
                <ChevronRight className="w-4 h-4 text-[#718096]" />
              </div>
            </button>
          ))}
        </div>

        {/* Read-Only Notice */}
        <div className="mt-6 bg-[#FFF7ED] border border-[#FDBA74] rounded-[12px] p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-[#39434F] text-[13px] font-medium mb-1">Limited Access</p>
              <p className="text-[#718096] text-[11px]">
                You can only enable/disable sports for specific times. You cannot add, edit, or delete sports.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
