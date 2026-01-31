import { ArrowLeft, Edit, Trash2, MapPin, Clock, Phone, Trophy, Image } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminFacilityDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  facility?: any;
}

export default function AdminFacilityDetailScreen({ navigate, facility }: AdminFacilityDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const facilityData = facility || {
    id: 'F001',
    name: 'Dharampeth Sports Complex',
    location: 'Dharampeth, Nagpur - 440010',
    coordinates: '21.1458, 79.0882',
    facilityType: 'Sports Complex',
    contactPerson: 'Rajesh Kumar',
    contactPhone: '+91 98765 43210',
    openingTime: '06:00 AM',
    closingTime: '10:00 PM',
    sports: ['Badminton', 'Cricket', 'Football', 'Tennis', 'Swimming'],
    amenities: ['Parking', 'Locker Rooms', 'Cafeteria', 'First Aid', 'WiFi'],
    status: 'active',
  };

  // Ensure arrays exist with safe defaults
  const sports = Array.isArray(facilityData.sports) ? facilityData.sports : [];
  const amenities = Array.isArray(facilityData.amenities) ? facilityData.amenities : [];
  const facilityType = facilityData.facilityType || 'Facility';
  const location = facilityData.location || 'Location not specified';
  const contactPerson = facilityData.contactPerson || 'N/A';
  const contactPhone = facilityData.contactPhone || 'N/A';
  const openingTime = facilityData.openingTime || 'N/A';
  const closingTime = facilityData.closingTime || 'N/A';

  const handleEdit = () => {
    navigate('admin-edit-facility', { facility: facilityData });
  };

  const handleDelete = () => {
    toast.success('Facility deleted successfully!');
    navigate('admin-facilities');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-facilities')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Facility Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            facilityData.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {facilityData.status}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit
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
        {/* Facility Info Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold text-[18px] mb-4">{facilityData.name}</h3>

          <div className="space-y-3">
            <div className="flex items-start gap-3 py-2">
              <MapPin className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-1">Address</p>
                <p className="text-[#39434F] text-[13px]">{location}</p>
                {facilityData.coordinates && (
                  <p className="text-[#718096] text-[11px] mt-1">{facilityData.coordinates}</p>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between py-2 border-t border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Facility Type</span>
              <span className="text-[#39434F] text-[14px] font-medium">{facilityType}</span>
            </div>

            <div className="flex items-start gap-3 py-2 border-t border-[#F5F6F8]">
              <Clock className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-1">Operating Hours</p>
                <p className="text-[#39434F] text-[13px]">{openingTime} - {closingTime}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2 border-t border-[#F5F6F8]">
              <Phone className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-1">Contact</p>
                <p className="text-[#39434F] text-[13px] font-medium">{contactPerson}</p>
                <p className="text-[#718096] text-[12px]">{contactPhone}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sports Available */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <Trophy className="w-4 h-4" />
            Sports Available
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {sports.map((sport: string, index: number) => (
              <div key={index} className="px-3 py-2 bg-[#E8F5F1] text-[#0A8F58] rounded-[8px] text-[13px] font-medium text-center">
                {sport}
              </div>
            ))}
          </div>
        </div>

        {/* Amenities */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Amenities</h3>
          <div className="space-y-2">
            {amenities.map((amenity: string, index: number) => (
              <div key={index} className="flex items-center gap-2 px-3 py-2 bg-[#F5F6F8] rounded-[8px]">
                <div className="w-1.5 h-1.5 rounded-full bg-[#0A8F58]" />
                <span className="text-[#39434F] text-[13px]">{amenity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Gallery */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <Image className="w-4 h-4" />
            Facility Gallery
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="aspect-video bg-[#F5F6F8] rounded-[8px] flex items-center justify-center">
                <Image className="w-8 h-8 text-[#CBD5E0]" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Facility?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this facility? This action cannot be undone.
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