import { ArrowLeft, Clock, Plus, X, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface EmployeeSportAvailabilityScreenProps {
  navigate: (screen: string) => void;
  sport: any;
}

export default function EmployeeSportAvailabilityScreen({ navigate, sport }: EmployeeSportAvailabilityScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    startTime: '',
    endTime: '',
    reason: '',
    date: '',
  });

  const [disabledRanges, setDisabledRanges] = useState(
    sport?.disabledTimeRanges?.map((range: string, index: number) => ({
      id: index,
      timeRange: range,
      date: 'Dec 4, 2024',
      reason: 'Maintenance'
    })) || []
  );

  const handleAddDisabledTime = () => {
    if (!formData.startTime || !formData.endTime || !formData.reason || !formData.date) {
      toast.error('Please fill all fields');
      return;
    }

    const newRange = {
      id: disabledRanges.length,
      timeRange: `${formData.startTime} - ${formData.endTime}`,
      date: formData.date,
      reason: formData.reason
    };

    setDisabledRanges([...disabledRanges, newRange]);
    setFormData({ startTime: '', endTime: '', reason: '', date: '' });
    setShowAddForm(false);
    toast.success('Sport disabled for selected time range');
  };

  const handleRemoveDisabledTime = (id: number) => {
    setDisabledRanges(disabledRanges.filter((range: any) => range.id !== id));
    toast.success('Time range enabled');
  };

  if (!sport) {
    return (
      <div className="h-full flex items-center justify-center bg-[#F5F6F8]">
        <p className="text-[#718096]">No sport data</p>
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('employee-sports')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <div className="flex items-center gap-3 flex-1">
            <div className="text-[32px]">{sport.icon}</div>
            <div>
              <h2 className="text-[#39434F]">{sport.name}</h2>
              <p className="text-[#718096] text-[12px]">Manage availability schedule</p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-[18px] py-5">
        {/* Current Status */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Current Status</h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Status</p>
              <div className={`inline-flex items-center px-2 py-1 rounded-[6px] text-[11px] font-medium ${
                sport.status === 'active'
                  ? 'bg-[#ECFDF5] text-[#10B981] border border-[#BBF7D0]'
                  : 'bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]'
              }`}>
                {sport.status === 'active' ? 'Active' : 'Disabled'}
              </div>
            </div>
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Available Slots</p>
              <p className="text-[#39434F] font-semibold">{sport.activeSlots}/{sport.totalSlots}</p>
            </div>
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Facilities</p>
              <p className="text-[#39434F] font-semibold">{sport.facilities}</p>
            </div>
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Disabled Ranges</p>
              <p className="text-[#39434F] font-semibold">{disabledRanges.length}</p>
            </div>
          </div>
        </div>

        {/* Add Disabled Time Range */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#39434F] font-semibold">Disable Sport for Time Range</h3>
            {!showAddForm && (
              <button
                onClick={() => setShowAddForm(true)}
                className="flex items-center gap-2 px-3 py-2 bg-[#0A6659] text-white rounded-[8px] text-[12px] font-medium hover:bg-[#086650] transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Range
              </button>
            )}
          </div>

          {showAddForm && (
            <div className="space-y-3 p-4 bg-[#F5F6F8] rounded-[10px]">
              <div>
                <label className="block text-[#39434F] text-[12px] font-medium mb-2">
                  Date *
                </label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="w-full pl-10 pr-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[12px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#39434F] text-[12px] font-medium mb-2">
                    Start Time *
                  </label>
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[12px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>
                <div>
                  <label className="block text-[#39434F] text-[12px] font-medium mb-2">
                    End Time *
                  </label>
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[12px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#39434F] text-[12px] font-medium mb-2">
                  Reason *
                </label>
                <input
                  type="text"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="e.g., Maintenance, Event, etc."
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[12px] focus:outline-none focus:border-[#0A6659] focus:ring-1 focus:ring-[#0A6659]"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setFormData({ startTime: '', endTime: '', reason: '', date: '' });
                  }}
                  className="flex-1 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] text-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddDisabledTime}
                  className="flex-1 py-2.5 bg-[#0A6659] text-white rounded-[8px] text-[12px] font-medium hover:bg-[#086650] transition-colors"
                >
                  Add Range
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Disabled Time Ranges List */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">
            Disabled Time Ranges ({disabledRanges.length})
          </h3>
          
          {disabledRanges.length > 0 ? (
            <div className="space-y-3">
              {disabledRanges.map((range: any) => (
                <div key={range.id} className="p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-[10px]">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Clock className="w-4 h-4 text-[#EF4444]" />
                        <p className="text-[#39434F] font-medium text-[13px]">{range.timeRange}</p>
                      </div>
                      <p className="text-[#718096] text-[11px] mb-1">Date: {range.date}</p>
                      <p className="text-[#718096] text-[11px]">Reason: {range.reason}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveDisabledTime(range.id)}
                      className="w-7 h-7 flex items-center justify-center bg-white border border-[#EF4444] text-[#EF4444] rounded-[6px] hover:bg-[#EF4444] hover:text-white transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <div className="w-12 h-12 bg-[#ECFDF5] rounded-full flex items-center justify-center mx-auto mb-3">
                <Clock className="w-6 h-6 text-[#10B981]" />
              </div>
              <p className="text-[#39434F] font-medium text-[13px] mb-1">No Disabled Ranges</p>
              <p className="text-[#718096] text-[11px]">
                This sport is available for all time slots
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
