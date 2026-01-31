import { ArrowLeft, Edit, Trash2, ShieldCheck, Users, UserPlus, UserMinus, CheckSquare } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminRoleDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  role?: any;
}

export default function AdminRoleDetailScreen({ navigate, role }: AdminRoleDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showAddEmployeeDialog, setShowAddEmployeeDialog] = useState(false);
  const [permissions, setPermissions] = useState([
    { id: 'booking', name: 'Booking Permissions', enabled: true },
    { id: 'user', name: 'User Permissions', enabled: true },
    { id: 'sports', name: 'Sports Permissions', enabled: true },
    { id: 'facility', name: 'Facility Permissions', enabled: true },
    { id: 'offers', name: 'Offers Permissions', enabled: true },
    { id: 'transactions', name: 'Transactions Permissions', enabled: true },
    { id: 'events', name: 'Events Permissions', enabled: true },
    { id: 'settings', name: 'Settings Permissions', enabled: true },
  ]);

  const roleData = role || {
    id: 'R001',
    name: 'Super Administrator',
    description: 'Full access to all platform features and modules with complete CRUD permissions',
    users: 3,
    createdAt: '2024-10-15',
    updatedAt: '2024-12-01',
  };

  const assignedEmployees = [
    { id: 'E001', name: 'Rajesh Kumar', email: 'rajesh@khelkud.com', role: 'Super Admin', avatar: 'RK' },
    { id: 'E002', name: 'Priya Sharma', email: 'priya@khelkud.com', role: 'Super Admin', avatar: 'PS' },
    { id: 'E003', name: 'Amit Patel', email: 'amit@khelkud.com', role: 'Super Admin', avatar: 'AP' },
  ];

  const availableEmployees = [
    { id: 'E004', name: 'Sneha Singh', email: 'sneha@khelkud.com', role: 'Staff', avatar: 'SS' },
    { id: 'E005', name: 'Vikram Mehta', email: 'vikram@khelkud.com', role: 'Staff', avatar: 'VM' },
    { id: 'E006', name: 'Neha Gupta', email: 'neha@khelkud.com', role: 'Staff', avatar: 'NG' },
  ];

  // Ensure values exist
  if (!roleData.name) roleData.name = 'Unknown Role';
  if (!roleData.users) roleData.users = 0;
  if (!roleData.description) roleData.description = '';

  const handleEdit = () => {
    navigate('admin-edit-role', { role: roleData });
  };

  const handleDelete = () => {
    toast.success('Role deleted successfully!');
    navigate('admin-roles');
  };

  const togglePermission = (id: string) => {
    setPermissions(permissions.map(p => 
      p.id === id ? { ...p, enabled: !p.enabled } : p
    ));
    toast.success('Permission updated');
  };

  const handleAddEmployee = (employee: any) => {
    toast.success(`${employee.name} added to ${roleData.name}`);
    setShowAddEmployeeDialog(false);
  };

  const handleRemoveEmployee = (employee: any) => {
    toast.success(`${employee.name} removed from ${roleData.name}`);
  };

  const enabledPermissions = permissions.filter(p => p.enabled);

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-roles')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Role Details</h2>
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleEdit}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Edit className="w-4 h-4" />
            Edit Role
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

      <div className="px-[18px] py-6">
        {/* Role Info Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-[12px] flex items-center justify-center">
              <ShieldCheck className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">{roleData.name}</h3>
              <p className="text-[#718096] text-[12px]">{roleData.id}</p>
            </div>
          </div>

          {roleData.description && (
            <p className="text-[#718096] text-[13px] leading-relaxed mb-4">{roleData.description}</p>
          )}

          <div className="grid grid-cols-2 gap-3 pt-4 border-t border-[#F5F6F8]">
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Created</p>
              <p className="text-[#39434F] text-[13px] font-medium">{roleData.createdAt || 'N/A'}</p>
            </div>
            <div>
              <p className="text-[#718096] text-[11px] mb-1">Last Updated</p>
              <p className="text-[#39434F] text-[13px] font-medium">{roleData.updatedAt || 'N/A'}</p>
            </div>
          </div>
        </div>

        {/* Permissions Section */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#39434F] font-semibold flex items-center gap-2">
              <CheckSquare className="w-4 h-4" />
              Permissions
            </h3>
            <div className="px-3 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
              {enabledPermissions.length} / {permissions.length} Enabled
            </div>
          </div>

          <div className="space-y-2">
            {permissions.map((perm) => (
              <label
                key={perm.id}
                className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px] cursor-pointer hover:bg-[#E8F5F1] transition-colors"
              >
                <span className={`text-[13px] font-medium ${
                  perm.enabled ? 'text-[#39434F]' : 'text-[#718096]'
                }`}>
                  {perm.name}
                </span>
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={perm.enabled}
                    onChange={() => togglePermission(perm.id)}
                    className="sr-only peer"
                  />
                  <div className={`w-11 h-6 rounded-full transition-colors ${
                    perm.enabled ? 'bg-[#0A8F58]' : 'bg-[#CBD5E0]'
                  }`}>
                    <div className={`absolute top-[2px] left-[2px] w-5 h-5 bg-white rounded-full transition-transform ${
                      perm.enabled ? 'translate-x-5' : 'translate-x-0'
                    }`} />
                  </div>
                </div>
              </label>
            ))}
          </div>

          <div className="mt-4 p-3 bg-[#FFF7ED] rounded-[10px] border border-[#FED7AA]">
            <p className="text-[#C2410C] text-[11px] leading-relaxed">
              <strong>Note:</strong> Changes to permissions will be saved immediately and affect all employees assigned to this role.
            </p>
          </div>
        </div>

        {/* Assigned Employees Section */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[#39434F] font-semibold flex items-center gap-2">
              <Users className="w-4 h-4" />
              Assigned Employees
            </h3>
            <button
              onClick={() => setShowAddEmployeeDialog(true)}
              className="flex items-center gap-1 px-3 py-1.5 bg-[#0A8F58] text-white rounded-[6px] text-[11px] font-medium hover:bg-[#086650] transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Add Employee
            </button>
          </div>

          <div className="space-y-2">
            {assignedEmployees.map((employee) => (
              <div
                key={employee.id}
                className="flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[10px]"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-full flex items-center justify-center">
                    <span className="text-white text-[12px] font-semibold">{employee.avatar}</span>
                  </div>
                  <div>
                    <p className="text-[#39434F] text-[13px] font-medium">{employee.name}</p>
                    <p className="text-[#718096] text-[11px]">{employee.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveEmployee(employee)}
                  className="flex items-center gap-1 px-2 py-1 bg-[#FEF2F2] text-[#EF4444] rounded-[6px] text-[11px] font-medium hover:bg-[#FEE2E2] transition-colors"
                >
                  <UserMinus className="w-3.5 h-3.5" />
                  Remove
                </button>
              </div>
            ))}
          </div>

          {assignedEmployees.length === 0 && (
            <div className="text-center py-8">
              <Users className="w-12 h-12 text-[#CBD5E0] mx-auto mb-3" />
              <p className="text-[#718096] text-[13px]">No employees assigned to this role</p>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Statistics</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#EFF6FF] rounded-[12px] p-4 text-center">
              <p className="text-[#1E90FF] font-semibold text-[24px]">{assignedEmployees.length}</p>
              <p className="text-[#718096] text-[11px]">Assigned Employees</p>
            </div>
            <div className="bg-[#E8F5F1] rounded-[12px] p-4 text-center">
              <p className="text-[#0A8F58] font-semibold text-[24px]">{enabledPermissions.length}</p>
              <p className="text-[#718096] text-[11px]">Active Permissions</p>
            </div>
          </div>
        </div>
      </div>

      {/* Add Employee Dialog */}
      {showAddEmployeeDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[360px] w-full max-h-[500px] overflow-y-auto">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-4">Add Employee to Role</h3>
            
            <div className="space-y-2 mb-6">
              {availableEmployees.map((employee) => (
                <button
                  key={employee.id}
                  onClick={() => handleAddEmployee(employee)}
                  className="w-full flex items-center gap-3 p-3 bg-[#F5F6F8] rounded-[10px] hover:bg-[#E8F5F1] transition-colors text-left"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-[#718096] to-[#4A5568] rounded-full flex items-center justify-center">
                    <span className="text-white text-[12px] font-semibold">{employee.avatar}</span>
                  </div>
                  <div className="flex-1">
                    <p className="text-[#39434F] text-[13px] font-medium">{employee.name}</p>
                    <p className="text-[#718096] text-[11px]">{employee.email}</p>
                  </div>
                  <UserPlus className="w-4 h-4 text-[#0A8F58]" />
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddEmployeeDialog(false)}
              className="w-full px-4 py-2.5 bg-[#F5F6F8] text-[#39434F] rounded-[8px] font-medium hover:bg-[#E5E7EB] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Role?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this role? This action cannot be undone and will affect {assignedEmployees.length} employee(s).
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
