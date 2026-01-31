import { ArrowLeft, Edit, Trash2, Trophy, MapPin, Calendar, DollarSign, Clock, Users, Wifi, Car, Droplets, Wind, Coffee, Shield, CheckCircle, XCircle } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminSportDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  sport?: any;
}

export default function AdminSportDetailScreen({ navigate, sport }: AdminSportDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showDisableDialog, setShowDisableDialog] = useState(false);
  const [disableData, setDisableData] = useState({
    disableUntil: '',
    reason: '',
  });

  const sportData = sport || {
    id: 'S001',
    name: 'Badminton',
    category: 'Racquet Sports',
    description: 'Indoor racquet sport played with shuttlecock on rectangular court',
    status: 'active',
    icon: '🏸',
    amenities: [
      { id: 'wifi', name: 'Free WiFi', icon: Wifi },
      { id: 'parking', name: 'Parking', icon: Car },
      { id: 'water', name: 'Drinking Water', icon: Droplets },
      { id: 'ac', name: 'Air Conditioning', icon: Wind },
      { id: 'locker', name: 'Locker Rooms', icon: Shield },
      { id: 'cafe', name: 'Cafeteria', icon: Coffee },
    ],
    pricing: {
      basePrice: 500,
      peakHourPrice: 750,
      weekendPrice: 650,
      membershipDiscount: 20,
    },
    slotCapacity: {
      totalSlots: 12,
      timeInterval: '60 minutes',
      sessionDuration: '1 hour',
      maxBookingsPerDay: 12,
    },
    linkedFacilities: [
      { id: 'F001', name: 'Dharampeth Sports Complex', courts: 8, availability: 'High' },
      { id: 'F002', name: 'Manish Nagar Stadium', courts: 6, availability: 'Medium' },
      { id: 'F003', name: 'Ayodhya Nagar Arena', courts: 4, availability: 'Low' },
    ],
    statistics: {
      totalBookings: 245,
      revenue: 122500,
      activeMembers: 89,
    },
  };

  // Ensure values exist
  if (!sportData.amenities) sportData.amenities = [];
  if (!sportData.linkedFacilities) sportData.linkedFacilities = [];
  if (!sportData.pricing) sportData.pricing = { basePrice: 0, peakHourPrice: 0, weekendPrice: 0, membershipDiscount: 0 };
  if (!sportData.slotCapacity) sportData.slotCapacity = { totalSlots: 0, timeInterval: 'N/A', sessionDuration: 'N/A', maxBookingsPerDay: 0 };
  if (!sportData.statistics) sportData.statistics = { totalBookings: 0, revenue: 0, activeMembers: 0 };

  const handleEdit = () => {
    navigate('admin-edit-sport', { sport: sportData });
  };

  const handleDelete = () => {
    toast.success('Sport deleted successfully!');
    navigate('admin-sports');
  };

  const handleToggleStatus = () => {
    if (sportData.status === 'active') {
      setShowDisableDialog(true);
    } else {
      sportData.status = 'active';
      toast.success('Sport enabled successfully!');
    }
  };

  const handleDisableSport = () => {
    if (!disableData.disableUntil || !disableData.reason) {
      toast.error('Please fill all fields');
      return;
    }
    sportData.status = 'disabled';
    toast.success('Sport disabled successfully!');
    setShowDisableDialog(false);
  };

  const getAvailabilityColor = (availability: string) => {
    const colors: any = {
      'High': 'bg-[#E8F5F1] text-[#0A8F58]',
      'Medium': 'bg-[#FFF7ED] text-[#FF8A00]',
      'Low': 'bg-[#FEF2F2] text-[#EF4444]',
    };
    return colors[availability] || colors.Medium;
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-sports')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Sport Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            sportData.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {sportData.status}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit Sport
          </button>
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#DC2626] transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="px-[18px] py-6">
        {/* Sport Info Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-[12px] flex items-center justify-center text-[32px]">
              {sportData.icon || <Trophy className="w-8 h-8 text-white" />}
            </div>
            <div>
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">{sportData.name}</h3>
              <p className="text-[#718096] text-[13px]">{sportData.id}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Category</span>
              <span className="text-[#39434F] text-[14px] font-medium">{sportData.category}</span>
            </div>
            <div className="flex items-start justify-between py-2">
              <span className="text-[#718096] text-[13px]">Description</span>
              <span className="text-[#39434F] text-[14px] text-right max-w-[200px]">{sportData.description}</span>
            </div>
          </div>
        </div>

        {/* Enable/Disable Sport Section */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-3">Sport Status Control</h3>
          
          <button
            onClick={handleToggleStatus}
            className={`w-full flex items-center justify-center gap-2 px-4 py-3 rounded-[10px] text-[14px] font-medium transition-all ${
              sportData.status === 'active'
                ? 'bg-[#FEF2F2] text-[#EF4444] hover:bg-[#FEE2E2]'
                : 'bg-[#E8F5F1] text-[#0A8F58] hover:bg-[#D1F0E4]'
            }`}
          >
            {sportData.status === 'active' ? (
              <>
                <XCircle className="w-5 h-5" />
                Disable Sport
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Enable Sport
              </>
            )}
          </button>

          {sportData.status === 'disabled' && (
            <div className="mt-3 p-3 bg-[#FFF7ED] rounded-[8px]">
              <p className="text-[#C2410C] text-[11px] leading-relaxed">
                <strong>Disabled Until:</strong> {disableData.disableUntil || 'Indefinitely'}<br />
                <strong>Reason:</strong> {disableData.reason || 'No reason provided'}
              </p>
            </div>
          )}
        </div>

        {/* Amenities Included */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Amenities Included</h3>
          
          <div className="grid grid-cols-2 gap-3">
            {sportData.amenities.map((amenity: any) => {
              const IconComponent = amenity.icon;
              return (
                <div key={amenity.id} className="flex items-center gap-2 p-3 bg-[#F5F6F8] rounded-[10px]">
                  <IconComponent className="w-5 h-5 text-[#0A8F58]" />
                  <span className="text-[#39434F] text-[12px] font-medium">{amenity.name}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Price Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            Price Information
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-[#F5F6F8] rounded-[10px]">
              <p className="text-[#718096] text-[11px] mb-1">Base Price</p>
              <p className="text-[#39434F] text-[18px] font-semibold">₹{sportData.pricing.basePrice}</p>
              <p className="text-[#718096] text-[10px]">per hour</p>
            </div>
            <div className="p-3 bg-[#FFF7ED] rounded-[10px]">
              <p className="text-[#718096] text-[11px] mb-1">Peak Hours</p>
              <p className="text-[#FF8A00] text-[18px] font-semibold">₹{sportData.pricing.peakHourPrice}</p>
              <p className="text-[#718096] text-[10px]">per hour</p>
            </div>
            <div className="p-3 bg-[#EFF6FF] rounded-[10px]">
              <p className="text-[#718096] text-[11px] mb-1">Weekend Price</p>
              <p className="text-[#1E90FF] text-[18px] font-semibold">₹{sportData.pricing.weekendPrice}</p>
              <p className="text-[#718096] text-[10px]">per hour</p>
            </div>
            <div className="p-3 bg-[#E8F5F1] rounded-[10px]">
              <p className="text-[#718096] text-[11px] mb-1">Member Discount</p>
              <p className="text-[#0A8F58] text-[18px] font-semibold">{sportData.pricing.membershipDiscount}%</p>
              <p className="text-[#718096] text-[10px]">off regular price</p>
            </div>
          </div>
        </div>

        {/* Slot Capacity */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Slot Capacity & Scheduling
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
              <span className="text-[#718096] text-[13px]">Total Slots Per Day</span>
              <span className="text-[#39434F] text-[15px] font-semibold">{sportData.slotCapacity.totalSlots} slots</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
              <span className="text-[#718096] text-[13px]">Time Interval</span>
              <span className="text-[#39434F] text-[15px] font-semibold">{sportData.slotCapacity.timeInterval}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]">
              <span className="text-[#718096] text-[13px]">Session Duration</span>
              <span className="text-[#39434F] text-[15px] font-semibold">{sportData.slotCapacity.sessionDuration}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-[#E8F5F1] rounded-[10px]">
              <span className="text-[#718096] text-[13px]">Max Bookings/Day</span>
              <span className="text-[#0A8F58] text-[15px] font-semibold">{sportData.slotCapacity.maxBookingsPerDay}</span>
            </div>
          </div>
        </div>

        {/* Linked Facilities */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <MapPin className="w-4 h-4" />
            Linked Facilities
          </h3>
          
          <div className="space-y-2">
            {sportData.linkedFacilities.map((facility: any) => (
              <button
                key={facility.id}
                onClick={() => navigate('admin-facility-detail', { facility })}
                className="w-full p-4 bg-[#F5F6F8] rounded-[10px] hover:bg-[#E8F5F1] hover:border-[#0A8F58] border border-transparent transition-all text-left"
              >
                <div className="flex items-center justify-between mb-2">
                  <p className="text-[#39434F] text-[14px] font-medium">{facility.name}</p>
                  <div className={`px-2 py-1 rounded-[6px] text-[10px] font-medium ${getAvailabilityColor(facility.availability)}`}>
                    {facility.availability}
                  </div>
                </div>
                <div className="flex items-center gap-4 text-[12px] text-[#718096]">
                  <span>Facility ID: {facility.id}</span>
                  <span>• {facility.courts} Courts</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Statistics</h3>
          
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-[#E8F5F1] rounded-[12px] p-4 text-center">
              <Calendar className="w-5 h-5 text-[#0A8F58] mx-auto mb-2" />
              <p className="text-[#39434F] font-semibold text-[20px] mb-1">{sportData.statistics.totalBookings}</p>
              <p className="text-[#718096] text-[10px]">Total Bookings</p>
            </div>
            <div className="bg-[#FFF7ED] rounded-[12px] p-4 text-center">
              <Trophy className="w-5 h-5 text-[#FF8A00] mx-auto mb-2" />
              <p className="text-[#39434F] font-semibold text-[20px] mb-1">₹{(sportData.statistics.revenue / 1000).toFixed(0)}K</p>
              <p className="text-[#718096] text-[10px]">Revenue</p>
            </div>
            <div className="bg-[#EFF6FF] rounded-[12px] p-4 text-center">
              <Users className="w-5 h-5 text-[#1E90FF] mx-auto mb-2" />
              <p className="text-[#39434F] font-semibold text-[20px] mb-1">{sportData.statistics.activeMembers}</p>
              <p className="text-[#718096] text-[10px]">Active Members</p>
            </div>
          </div>
        </div>
      </div>

      {/* Disable Sport Dialog */}
      {showDisableDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[360px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-4">Disable Sport</h3>
            
            <div className="space-y-4 mb-6">
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Disable Until <span className="text-[#EF4444]">*</span>
                </label>
                <input
                  type="datetime-local"
                  value={disableData.disableUntil}
                  onChange={(e) => setDisableData({ ...disableData, disableUntil: e.target.value })}
                  className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                />
              </div>
              
              <div>
                <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                  Reason for Disabling <span className="text-[#EF4444]">*</span>
                </label>
                <textarea
                  placeholder="Enter reason..."
                  value={disableData.reason}
                  onChange={(e) => setDisableData({ ...disableData, reason: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58] resize-none"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowDisableDialog(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDisableSport}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Disable
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Sport?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this sport? This action cannot be undone and will affect all linked facilities and bookings.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] font-medium hover:bg-[#DC2626] transition-colors"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
