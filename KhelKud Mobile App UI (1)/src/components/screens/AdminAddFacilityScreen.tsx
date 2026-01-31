import { ArrowLeft, Upload, Plus, X } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddFacilityScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddFacilityScreen({ navigate }: AdminAddFacilityScreenProps) {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    coordinates: '',
    facilityType: '',
    contactPerson: '',
    contactPhone: '',
    openingTime: '',
    closingTime: '',
    status: 'active',
  });

  const [selectedSports, setSelectedSports] = useState<string[]>([]);
  const [amenities, setAmenities] = useState<string[]>(['Parking']);

  const sports = ['Badminton', 'Cricket', 'Football', 'Tennis', 'Swimming', 'Basketball'];
  const facilityTypes = ['Sports Complex', 'Stadium', 'Arena', 'Court', 'Ground'];

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const toggleSport = (sport: string) => {
    if (selectedSports.includes(sport)) {
      setSelectedSports(selectedSports.filter(s => s !== sport));
    } else {
      setSelectedSports([...selectedSports, sport]);
    }
  };

  const addAmenity = () => {
    setAmenities([...amenities, '']);
  };

  const updateAmenity = (index: number, value: string) => {
    const updated = [...amenities];
    updated[index] = value;
    setAmenities(updated);
  };

  const removeAmenity = (index: number) => {
    setAmenities(amenities.filter((_, i) => i !== index));
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.location || !formData.facilityType || selectedSports.length === 0) {
      toast.error('Please fill all required fields');
      return;
    }
    toast.success('Facility added successfully!');
    navigate('admin-facilities');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-facilities')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add New Facility</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Facility Name */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Facility Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter facility name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Location */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Location <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter location address"
              value={formData.location}
              onChange={(e) => handleInputChange('location', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Coordinates */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Coordinates (Lat, Long)
            </label>
            <input
              type="text"
              placeholder="e.g., 21.1458, 79.0882"
              value={formData.coordinates}
              onChange={(e) => handleInputChange('coordinates', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Facility Type */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Facility Type <span className="text-[#EF4444]">*</span>
            </label>
            <select
              value={formData.facilityType}
              onChange={(e) => handleInputChange('facilityType', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            >
              <option value="">Select facility type</option>
              {facilityTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          {/* Sports Available */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Sports Available <span className="text-[#EF4444]">*</span>
            </label>
            <div className="grid grid-cols-2 gap-2">
              {sports.map((sport) => (
                <button
                  key={sport}
                  onClick={() => toggleSport(sport)}
                  className={`px-3 py-2 rounded-[8px] text-[13px] font-medium transition-all ${
                    selectedSports.includes(sport)
                      ? 'bg-[#0A8F58] text-white'
                      : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                  }`}
                >
                  {sport}
                </button>
              ))}
            </div>
          </div>

          {/* Images */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Facility Images
            </label>
            <div className="border-2 border-dashed border-[#ECEFF2] rounded-[8px] p-6 text-center hover:border-[#0A8F58] transition-colors cursor-pointer">
              <Upload className="w-8 h-8 text-[#718096] mx-auto mb-2" />
              <p className="text-[#718096] text-[13px]">Click to upload images</p>
              <p className="text-[#CBD5E0] text-[11px] mt-1">PNG or JPG (max. 5MB each)</p>
            </div>
          </div>

          {/* Amenities */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Amenities
            </label>
            <div className="space-y-2">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Enter amenity"
                    value={amenity}
                    onChange={(e) => updateAmenity(index, e.target.value)}
                    className="flex-1 px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
                  />
                  <button
                    onClick={() => removeAmenity(index)}
                    className="w-10 h-10 flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] rounded-[8px] hover:bg-[#FEE2E2] transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
              <button
                onClick={addAmenity}
                className="w-full px-4 py-2.5 bg-white border border-dashed border-[#0A8F58] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#E8F5F1] transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Add Amenity
              </button>
            </div>
          </div>

          {/* Operating Hours */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Opening Time
              </label>
              <input
                type="time"
                value={formData.openingTime}
                onChange={(e) => handleInputChange('openingTime', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Closing Time
              </label>
              <input
                type="time"
                value={formData.closingTime}
                onChange={(e) => handleInputChange('closingTime', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
          </div>

          {/* Contact Person */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Contact Person
              </label>
              <input
                type="text"
                placeholder="Name"
                value={formData.contactPerson}
                onChange={(e) => handleInputChange('contactPerson', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
            <div>
              <label className="block text-[#39434F] text-[13px] font-medium mb-2">
                Phone
              </label>
              <input
                type="tel"
                placeholder="Phone number"
                value={formData.contactPhone}
                onChange={(e) => handleInputChange('contactPhone', e.target.value)}
                className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
              />
            </div>
          </div>

          {/* Status */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Status
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => handleInputChange('status', 'active')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.status === 'active'
                    ? 'bg-[#0A8F58] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Active
              </button>
              <button
                onClick={() => handleInputChange('status', 'inactive')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.status === 'inactive'
                    ? 'bg-[#EF4444] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Inactive
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-[74px] left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="max-w-[402px] mx-auto flex gap-3">
          <button
            onClick={() => navigate('admin-facilities')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Facility
          </button>
        </div>
      </div>
    </div>
  );
}
