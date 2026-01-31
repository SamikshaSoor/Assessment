import { ArrowLeft, Plus, Home, Edit, Users, User } from 'lucide-react';
import { useState } from 'react';

interface AdminEventLodgingScreenProps {
  navigate: (screen: string, data?: any) => void;
  event: any;
}

export default function AdminEventLodgingScreen({ navigate, event }: AdminEventLodgingScreenProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingAllocation, setEditingAllocation] = useState<any>(null);

  const allocations = [
    {
      id: 'lodge-001',
      hotelName: 'Grand Plaza Hotel',
      address: 'Sector 20, Noida',
      allocatedTo: 'team',
      teamName: 'Warriors XI',
      teamLogo: '⚔️',
      roomType: 'Deluxe Twin Sharing',
      roomNumbers: '201, 202, 203',
      checkIn: '2024-12-14',
      checkOut: '2024-12-26',
      playersCount: 15,
    },
    {
      id: 'lodge-002',
      hotelName: 'Comfort Inn',
      address: 'Sector 18, Noida',
      allocatedTo: 'team',
      teamName: 'Knights',
      teamLogo: '🛡️',
      roomType: 'Standard Double',
      roomNumbers: '101, 102',
      checkIn: '2024-12-14',
      checkOut: '2024-12-26',
      playersCount: 15,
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
              <h2 className="text-[#39434F]">Lodging Management</h2>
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
              <div className="text-[11px] text-[#718096]">Hotels Allocated</div>
            </div>
            <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
              <div className="text-[24px] font-bold text-[#0A6659] mb-1">
                {allocations.reduce((sum, a) => sum + a.playersCount, 0)}
              </div>
              <div className="text-[11px] text-[#718096]">Total Players</div>
            </div>
          </div>

          {/* Allocations List */}
          <div className="space-y-3">
            {allocations.map((allocation) => (
              <div
                key={allocation.id}
                className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]"
              >
                {/* Hotel Header */}
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-12 h-12 bg-[#E8F5F1] rounded-[10px] flex items-center justify-center flex-shrink-0">
                    <Home className="w-6 h-6 text-[#0A6659]" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-[#39434F] font-semibold text-[15px] mb-1">
                      {allocation.hotelName}
                    </h3>
                    <p className="text-[#718096] text-[12px]">{allocation.address}</p>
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
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-[20px]">{allocation.teamLogo}</span>
                    <div className="flex-1">
                      <div className="text-[#39434F] font-medium text-[14px] mb-0.5">
                        {allocation.teamName}
                      </div>
                      <div className="flex items-center gap-1 text-[11px] text-[#718096]">
                        <Users className="w-3 h-3" />
                        <span>{allocation.playersCount} Players</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Room Details */}
                <div className="space-y-2 mb-3">
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Room Type</span>
                    <span className="text-[#39434F] font-medium">{allocation.roomType}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Room Numbers</span>
                    <span className="text-[#39434F] font-medium">{allocation.roomNumbers}</span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Check-in</span>
                    <span className="text-[#39434F] font-medium">
                      {new Date(allocation.checkIn).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                  <div className="flex justify-between text-[12px]">
                    <span className="text-[#718096]">Check-out</span>
                    <span className="text-[#39434F] font-medium">
                      {new Date(allocation.checkOut).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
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
              {editingAllocation ? 'Edit Allocation' : 'Add New Allocation'}
            </h3>

            <div className="space-y-4">
              {/* Hotel Name */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Hotel Name *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.hotelName}
                  placeholder="e.g., Grand Plaza Hotel"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>

              {/* Address */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Address *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.address}
                  placeholder="e.g., Sector 20, Noida"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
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

              {/* Room Type */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Room Type *</label>
                <select
                  defaultValue={editingAllocation?.roomType}
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                >
                  <option value="">Select room type</option>
                  <option value="Deluxe Twin Sharing">Deluxe Twin Sharing</option>
                  <option value="Standard Double">Standard Double</option>
                  <option value="Suite">Suite</option>
                  <option value="Dormitory">Dormitory</option>
                </select>
              </div>

              {/* Room Numbers */}
              <div>
                <label className="block text-[#718096] text-[11px] mb-2">Room Numbers *</label>
                <input
                  type="text"
                  defaultValue={editingAllocation?.roomNumbers}
                  placeholder="e.g., 201, 202, 203"
                  className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                />
              </div>

              {/* Check-in / Check-out */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Check-in *</label>
                  <input
                    type="date"
                    defaultValue={editingAllocation?.checkIn}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  />
                </div>
                <div>
                  <label className="block text-[#718096] text-[11px] mb-2">Check-out *</label>
                  <input
                    type="date"
                    defaultValue={editingAllocation?.checkOut}
                    className="w-full px-3 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[#39434F] text-[13px] focus:outline-none focus:border-[#0A6659]"
                  />
                </div>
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
              {editingAllocation ? 'Update' : 'Add'} Allocation
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
