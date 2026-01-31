import { ArrowLeft, Edit, Trash2, User, Mail, Phone, MapPin, Shield, Calendar } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminEmployeeDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  employee?: any;
}

export default function AdminEmployeeDetailScreen({ navigate, employee }: AdminEmployeeDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const employeeData = employee || {
    id: 'ADM001',
    name: 'Rajesh Sharma',
    username: 'rajesh.sharma',
    email: 'rajesh@khelkud.com',
    mobile: '+91 98765 43210',
    role: 'Super Administrator',
    facility: 'Dharampeth Sports Complex',
    status: 'active',
    permissions: 'full',
    joinedDate: '2024-01-15',
    lastActive: '2 hours ago',
  };

  // Ensure values exist
  if (!employeeData.name) employeeData.name = 'Unknown';
  if (!employeeData.username) employeeData.username = 'N/A';
  if (!employeeData.email) employeeData.email = 'N/A';
  if (!employeeData.mobile) employeeData.mobile = 'N/A';
  if (!employeeData.role) employeeData.role = 'N/A';
  if (!employeeData.facility) employeeData.facility = 'N/A';
  if (!employeeData.permissions) employeeData.permissions = 'N/A';
  if (!employeeData.joinedDate) employeeData.joinedDate = new Date().toISOString();
  if (!employeeData.lastActive) employeeData.lastActive = 'Unknown';

  const handleEdit = () => {
    navigate('admin-edit-employee', { employee: employeeData });
  };

  const handleDelete = () => {
    toast.success('Admin deleted successfully!');
    navigate('admin-employees');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-employees')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">Admin Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            employeeData.status === 'active' ? 'bg-[#E8F5F1] text-[#0A8F58]' : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {employeeData.status}
          </div>
        </div>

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

      <div className="px-[18px] py-6">
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-full flex items-center justify-center text-white text-[24px] font-semibold">
              {employeeData.name.split(' ').map((n: string) => n[0]).join('')}
            </div>
            <div>
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">{employeeData.name}</h3>
              <p className="text-[#718096] text-[12px]">{employeeData.id} • {employeeData.role}</p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-3 py-2">
              <User className="w-4 h-4 text-[#718096] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Username</p>
                <p className="text-[#39434F] text-[13px]">{employeeData.username}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2 border-t border-[#F5F6F8]">
              <Mail className="w-4 h-4 text-[#718096] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Email</p>
                <p className="text-[#39434F] text-[13px]">{employeeData.email}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2 border-t border-[#F5F6F8]">
              <Phone className="w-4 h-4 text-[#718096] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Mobile</p>
                <p className="text-[#39434F] text-[13px]">{employeeData.mobile}</p>
              </div>
            </div>

            <div className="flex items-center gap-3 py-2 border-t border-[#F5F6F8]">
              <MapPin className="w-4 h-4 text-[#718096] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Assigned Facility</p>
                <p className="text-[#39434F] text-[13px]">{employeeData.facility}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4" />
            Role & Permissions
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[#718096] text-[13px]">Role</span>
              <span className="text-[#39434F] text-[14px] font-medium">{employeeData.role}</span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-[#F5F6F8]">
              <span className="text-[#718096] text-[13px]">Access Level</span>
              <div className="px-3 py-1 bg-[#E8F5F1] text-[#0A8F58] rounded-full text-[11px] font-medium">
                {employeeData.permissions} CRUD
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Activity</h3>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <Calendar className="w-4 h-4 text-[#718096]" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px]">Joined Date</p>
                <p className="text-[#39434F] text-[13px]">{new Date(employeeData.joinedDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 pt-2 border-t border-[#F5F6F8]">
              <div className="w-2 h-2 rounded-full bg-[#0A8F58]" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px]">Last Active</p>
                <p className="text-[#39434F] text-[13px]">{employeeData.lastActive}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete Admin?</h3>
            <p className="text-[#718096] text-[14px] mb-6">
              Are you sure you want to delete this admin? This action cannot be undone.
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