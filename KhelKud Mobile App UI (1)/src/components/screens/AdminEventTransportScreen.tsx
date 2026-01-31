import { ArrowLeft, Plus, Bus, Edit, Users, Phone, MapPin } from 'lucide-react';
import { useState } from 'react';

interface AdminEventTransportScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventTransportScreen({ navigate, event }: AdminEventTransportScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAllocation, setEditingAllocation] = useState<any>(null);

  const allocations = [
    {
      id: 'trans-001',
      vehicleType: 'Luxury Coach',
      vehicleNumber: 'DL 01 AB 1234',
      driverName: 'Rajesh Kumar',
      driverContact: '+91 98765 43210',
      allocatedTo: 'team',
      teamName: 'Warriors XI',
      teamLogo: '⚔️',
      playersCount: 15,
      pickupLocation: 'Grand Plaza Hotel, Sector 20',
      dropLocation: 'Sports Complex, Sector 18',
      schedule: 'Daily 8:00 AM & 6:00 PM',
    },
    {
      id: 'trans-002',
      vehicleType: 'Mini Bus',
      vehicleNumber: 'DL 02 CD 5678',
      driverName: 'Suresh Sharma',
      driverContact: '+91 98765 43211',
      allocatedTo: 'team',
      teamName: 'Knights',
      teamLogo: '🛡️',
      playersCount: 15,
      pickupLocation: 'Comfort Inn, Sector 18',
      dropLocation: 'Sports Complex, Sector 18',
      schedule: 'Daily 8:30 AM & 5:30 PM',
    },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-event-detail', { event })}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <div className="flex-1">
              <h2 className="text-[#39434F]">Transport Management</h2>
              <p className="text-[#718096] text-[12px]">{event?.name}</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#0A6659] text-white hover:bg-[#086650] transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>
      </div>

      {!showAddForm && !editingAllocation && (
        <div className="px-[18px] py-4">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
              <div className="text-[24px] font-bold text-[#0A6659] mb-1">{allocations.length}</div>
              <div className="text-[11px] text-[#718096]">Vehicles Allocated</div>
            </div>
            <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
              <div className="text-[24px] font-bold text-[#0A6659] mb-1">
                {allocations.reduce((sum, a) => sum + a.playersCount, 0)}
              </div>
              <div className="text-[11px] text-[#718096]">Total Passengers</div>
            </div>
          </div>

          {/* Allocations List */}
          <div className="space-y-3">
            {allocations.map((allocation) => (
              <div
                key={allocation.id}
                className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]"
              >
                {/* Vehicle Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-[#EFF6FF] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Bus className="w-6 h-6 text-[#1E90FF]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">
                      {allocation.vehicleType}
                    </h3>
                    <p className="text-[#718096] text-[12px]">{allocation.vehicleNumber}</p>
                  </div>
                  <button
                    onClick={() => setEditingAllocation(allocation)}
                    className="w-8 h-8 flex items-center justify-center rounded-[8px] bg-[#F5F6F8] text-[#39434F] hover:bg-[#ECEFF2] transition-colors flex-shrink-0"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                </div>

                {/* Allocated To */}
                <div className="bg-[#F5F6F8] rounded-[10px] p-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-[20px]">{allocation.teamLogo}</span>
                    <div className="flex-1">
                      <div className="text-[#39434F] font-medium text-[14px] mb-0.5">
                        {allocation.teamName}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#718096]">
                        <Users className="w-3 h-3" />
                        <span>{allocation.playersCount} Passengers</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Driver Details */}
                <div className="bg-[#EFF6FF] rounded-[10px] p-3 mb-3">
                  <div className="text-[11px] text-[#1E90FF] mb-2 font-medium">Driver Details</div>
                  <div className="space-y-1">
                    <div className="text-[#39434F] font-medium text-[13px]">{allocation.driverName}</div>
                    <div className="flex items-center gap-2 text-[12px] text-[#718096]">
                      <Phone className="w-3 h-3" />
                      <span>{allocation.driverContact}</span>
                    </div>
                  </div>
                </div>

                {/* Route Details */}
                <div className="space-y-2 mb-3">
                  <div>
                    <div className="text-[11px] text-[#718096] mb-1">Pickup Location</div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3 h-3 text-[#0A6659] mt-0.5 flex-shrink-0" />
                      <div className="text-[12px] text-[#39434F]">{allocation.pickupLocation}</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-[#718096] mb-1">Drop Location</div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3 h-3 text-[#1E90FF] mt-0.5 flex-shrink-0" />
                      <div className="text-[12px] text-[#39434F]">{allocation.dropLocation}</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#ECEFF2]">
                    <div className="flex justify-between text-[12px]">
                      <span className="text-[#718096]">Schedule</span>
                      <span className="text-[#39434F] font-medium">{allocation.schedule}</span>
                    </div>
                  </div>
                </div>

                {/* Allocation ID */}
                <div className="pt-3 border-t border-[#ECEFF2] text-[11px] text-[#718096] text-right">
                  {allocation.id.toUpperCase()}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add/Edit Form */}
      {(showAddForm || editingAllocation) && (
        <div className="px-[18px] py-4 pb-[100px]">
          <div className="bg-white rounded-[12px] p-4 mb-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold text-[14px] mb-4">
              {editingAllocation ? 'Edit Transport Allocation' : 'Add New Transport'}
            </h3>

            <div className="space-y-4">
              {/* Vehicle Type */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Vehicle Type *</label>
                <select
                  defaultValue={editingAllocation?.vehicleType}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="">Select vehicle type</option>
                  <option value="Luxury Coach">Luxury Coach</option>
                  <option value="Mini Bus">Mini Bus</option>
                  <option value="Sedan">Sedan</option>
                  <option value="SUV">SUV</option>
                  <option value="Van">Van</option>
                </select>
              </div>

              {/* Vehicle Number */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Vehicle Number *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.vehicleNumber}
                  placeholder="e.g., DL 01 AB 1234"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>

              {/* Driver Details */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Driver Name *</label>
                  <input
                    type="text"
                    defaultValue={editingAllocation?.driverName}
                    placeholder="e.g., Rajesh Kumar"
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  />
                </div>
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Contact *</label>
                  <input
                    type="tel"
                    defaultValue={editingAllocation?.driverContact}
                    placeholder="+91 98765 43210"
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  />
                </div>
              </div>

              {/* Allocate To */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Allocate To *</label>
                <select
                  defaultValue={editingAllocation?.allocatedTo || 'team'}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="team">Team</option>
                  <option value="player">Individual Player</option>
                </select>
              </div>

              {/* Team Selection */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Select Team *</label>
                <select
                  defaultValue={editingAllocation?.teamName}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="">Select team</option>
                  <option value="Warriors XI">Warriors XI</option>
                  <option value="Knights">Knights</option>
                  <option value="Challengers">Challengers</option>
                </select>
              </div>

              {/* Pickup Location */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Pickup Location *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.pickupLocation}
                  placeholder="e.g., Grand Plaza Hotel, Sector 20"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>

              {/* Drop Location */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Drop Location *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.dropLocation}
                  placeholder="e.g., Sports Complex, Sector 18"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>

              {/* Schedule */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Schedule / Time Slot *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.schedule}
                  placeholder="e.g., Daily 8:00 AM & 6:00 PM"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>
            </div>
          </div>

          {/* Fixed Bottom Buttons */}
          <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4 flex gap-3">
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingAllocation(null);
              }}
              className="flex-1 h-[48px] bg-white border border-[#ECEFF2] text-[#39434F] rounded-[12px] font-medium hover:bg-[#F5F6F8] transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setEditingAllocation(null);
              }}
              className="flex-1 h-[48px] bg-[#0A6659] text-white rounded-[12px] font-medium hover:bg-[#086650] transition-colors"
            >
              {editingAllocation ? 'Update' : 'Add'} Transport
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
