import { ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminAddRoleScreenProps {
  navigate: (screen: string) => void;
}

export default function AdminAddRoleScreen({ navigate }: AdminAddRoleScreenProps) {
  const [formData, setFormData] = useState({
    roleName: '',
    description: '',
    platformType: 'dashboard',
  });

  const [permissions, setPermissions] = useState({
    users: false,
    bookings: false,
    sports: false,
    events: false,
    facilities: false,
    transactions: false,
    membershipPlans: false,
    promotions: false,
    employees: false,
    roles: false,
    reports: false,
    settings: false,
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const togglePermission = (permission: string) => {
    setPermissions({ ...permissions, [permission]: !permissions[permission as keyof typeof permissions] });
  };

  const handleSubmit = () => {
    if (!formData.roleName) {
      toast.error('Please enter role name');
      return;
    }
    toast.success('Role added successfully!');
    navigate('admin-roles');
  };

  const permissionsList = [
    { key: 'users', label: 'Users Module' },
    { key: 'bookings', label: 'Bookings Module' },
    { key: 'sports', label: 'Sports Module' },
    { key: 'events', label: 'Events Module' },
    { key: 'facilities', label: 'Facilities Module' },
    { key: 'transactions', label: 'Transactions Module' },
    { key: 'membershipPlans', label: 'Membership Plans' },
    { key: 'promotions', label: 'Promotions & Offers' },
    { key: 'employees', label: 'Employee Management' },
    { key: 'roles', label: 'Roles & Access' },
    { key: 'reports', label: 'Reports & Analytics' },
    { key: 'settings', label: 'System Settings' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => navigate('admin-roles')}
            className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Add New Role</h2>
        </div>
      </div>

      {/* Form */}
      <div className="px-[18px] py-6 pb-24">
        <div className="space-y-4">
          {/* Role Name */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Role Name <span className="text-[#EF4444]">*</span>
            </label>
            <input
              type="text"
              placeholder="e.g., Facility Manager"
              value={formData.roleName}
              onChange={(e) => handleInputChange('roleName', e.target.value)}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Description
            </label>
            <textarea
              placeholder="Enter role description"
              value={formData.description}
              onChange={(e) => handleInputChange('description', e.target.value)}
              rows={3}
              className="w-full px-4 py-2.5 bg-white border border-[#ECEFF2] rounded-[8px] text-[14px] focus:outline-none focus:border-[#0A8F58] focus:ring-1 focus:ring-[#0A8F58] resize-none"
            />
          </div>

          {/* Platform Type */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Platform Type
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => handleInputChange('platformType', 'dashboard')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.platformType === 'dashboard'
                    ? 'bg-[#0A8F58] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Dashboard Access
              </button>
              <button
                onClick={() => handleInputChange('platformType', 'mobile')}
                className={`flex-1 px-4 py-2.5 rounded-[8px] text-[14px] font-medium transition-all ${
                  formData.platformType === 'mobile'
                    ? 'bg-[#1E90FF] text-white'
                    : 'bg-white text-[#39434F] border border-[#ECEFF2]'
                }`}
              >
                Mobile Access
              </button>
            </div>
          </div>

          {/* Permissions */}
          <div>
            <label className="block text-[#39434F] text-[13px] font-medium mb-3">
              Permissions
            </label>
            <div className="bg-white rounded-[12px] border border-[#ECEFF2] p-4">
              <div className="grid grid-cols-2 gap-3">
                {permissionsList.map((perm) => (
                  <button
                    key={perm.key}
                    onClick={() => togglePermission(perm.key)}
                    className={`px-3 py-2.5 rounded-[8px] text-[12px] font-medium transition-all text-left ${
                      permissions[perm.key as keyof typeof permissions]
                        ? 'bg-[#E8F5F1] text-[#0A8F58] border-2 border-[#0A8F58]'
                        : 'bg-[#F5F6F8] text-[#718096] border border-[#ECEFF2]'
                    }`}
                  >
                    {perm.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Selected Permissions Summary */}
          <div className="bg-[#E8F5F1] rounded-[12px] p-4">
            <p className="text-[#39434F] text-[13px] font-semibold mb-2">Selected Permissions</p>
            <p className="text-[#0A8F58] text-[12px]">
              {Object.values(permissions).filter(Boolean).length} of {permissionsList.length} modules selected
            </p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-[74px] left-0 right-0 bg-white border-t border-[#ECEFF2] px-[18px] py-4">
        <div className="max-w-[402px] mx-auto flex gap-3">
          <button
            onClick={() => navigate('admin-roles')}
            className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[8px] font-medium hover:bg-[#F5F6F8] transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[8px] font-medium hover:bg-[#086650] transition-colors"
          >
            Add Role
          </button>
        </div>
      </div>
    </div>
  );
}
