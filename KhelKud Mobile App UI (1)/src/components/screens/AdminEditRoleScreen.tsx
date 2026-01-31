import { ArrowLeft, Shield } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEditRoleScreenProps {
  navigate: (screen: string, data?: any) => void;
  role?: any;
}

export default function AdminEditRoleScreen({ navigate, role }: AdminEditRoleScreenProps) {
  const [formData, setFormData] = useState({
    name: role?.name || '',
    description: role?.description || '',
    permissions: role?.permissions || [],
  });

  const allPermissions = [
    { id: 'bookings-view', label: 'View Bookings', category: 'Bookings' },
    { id: 'bookings-create', label: 'Create Bookings', category: 'Bookings' },
    { id: 'bookings-edit', label: 'Edit Bookings', category: 'Bookings' },
    { id: 'bookings-delete', label: 'Delete Bookings', category: 'Bookings' },
    { id: 'users-view', label: 'View Users', category: 'Users' },
    { id: 'users-create', label: 'Create Users', category: 'Users' },
    { id: 'users-edit', label: 'Edit Users', category: 'Users' },
    { id: 'users-delete', label: 'Delete Users', category: 'Users' },
    { id: 'sports-manage', label: 'Manage Sports', category: 'Sports' },
    { id: 'facilities-manage', label: 'Manage Facilities', category: 'Facilities' },
    { id: 'transactions-view', label: 'View Transactions', category: 'Transactions' },
    { id: 'promotions-manage', label: 'Manage Promotions', category: 'Promotions' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Role updated successfully!');
    navigate('admin-role-detail', { roleId: role?.id });
  };

  const handleCancel = () => {
    navigate('admin-role-detail', { roleId: role?.id });
  };

  const togglePermission = (permissionId: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permissionId)
        ? prev.permissions.filter((p: string) => p !== permissionId)
        : [...prev.permissions, permissionId]
    }));
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center gap-3">
          <button onClick={handleCancel} className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors">
            <ArrowLeft className="w-5 h-5 text-[#39434F]" />
          </button>
          <h2 className="text-[#39434F]">Edit Role</h2>
        </div>
      </div>

      <div className="px-[18px] py-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Role Name <span className="text-[#EF4444]">*</span>
            </label>
            <div className="relative">
              <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#718096]" />
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full pl-10 pr-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <label className="block text-[#39434F] text-[13px] font-medium mb-2">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={3}
              className="w-full px-4 py-2.5 bg-[#F5F6F8] border border-[#ECEFF2] rounded-[10px] text-[14px] text-[#39434F] focus:outline-none focus:ring-2 focus:ring-[#0A8F58] focus:border-transparent resize-none"
            />
          </div>

          <div className="bg-white rounded-[12px] p-4 border border-[#ECEFF2]">
            <h3 className="text-[#39434F] font-semibold mb-3">Permissions</h3>
            <div className="space-y-2">
              {allPermissions.map(permission => (
                <label key={permission.id} className="flex items-center gap-3 p-2.5 rounded-[8px] hover:bg-[#F5F6F8] cursor-pointer transition-colors">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(permission.id)}
                    onChange={() => togglePermission(permission.id)}
                    className="w-4 h-4 text-[#0A8F58] border-[#ECEFF2] rounded focus:ring-2 focus:ring-[#0A8F58]"
                  />
                  <span className="text-[#39434F] text-[13px]">{permission.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-4 py-3 bg-white border border-[#ECEFF2] text-[#39434F] rounded-[10px] font-medium hover:bg-[#F5F6F8] transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-3 bg-[#0A8F58] text-white rounded-[10px] font-medium hover:bg-[#086650] transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
