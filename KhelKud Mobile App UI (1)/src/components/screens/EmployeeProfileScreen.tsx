import { User, Mail, Phone, MapPin, Calendar, Building2, LogOut, ChevronRight, Shield } from 'lucide-react';
import { useState } from 'react';
import LogoutConfirmation from '../LogoutConfirmation';

interface EmployeeProfileScreenProps {
  navigate: (screen: string) => void;
  employeeData: any;
  onLogout: () => void;
}

export default function EmployeeProfileScreen({ navigate, employeeData, onLogout }: EmployeeProfileScreenProps) {
  const [showLogoutDialog, setShowLogoutDialog] = useState(false);

  const handleLogout = () => {
    setShowLogoutDialog(false);
    onLogout();
    navigate('login');
  };

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <h2 className="text-[#39434F]">Employee Profile</h2>
      </div>

      <div className="px-[18px] pt-5 pb-6">
        {/* Profile Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-full flex items-center justify-center text-white text-[24px] font-semibold">
              {employeeData?.name?.split(' ').map((n: string) => n[0]).join('') || 'E'}
            </div>
            <div className="flex-1">
              <h3 className="text-[#39434F] font-semibold mb-1">{employeeData?.name || 'Employee'}</h3>
              <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-[#0A6659] text-white">
                <Shield className="w-3 h-3 mr-1" />
                Employee Access
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[14px]">
            <div className="flex items-center gap-3 text-[#718096]">
              <Mail className="w-4 h-4" />
              <span>{employeeData?.email || 'employee@khelkud.com'}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Phone className="w-4 h-4" />
              <span>{employeeData?.phone || '+91 98765 43210'}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Building2 className="w-4 h-4" />
              <span>{employeeData?.branch || 'Dharampeth'} Branch</span>
            </div>
          </div>
        </div>

        {/* Employee Info Card */}
        <div className="bg-gradient-to-br from-[#0A6659] to-[#1E90FF] rounded-[16px] p-5 mb-4 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold mb-1">Employee Information</h3>
              <p className="text-white/80 text-[13px]">Active</p>
            </div>
            <Shield className="w-8 h-8" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
            <div>
              <div className="text-white/80 text-[12px] mb-1">Employee ID</div>
              <div className="font-semibold">{employeeData?.id || 'EMP001'}</div>
            </div>
            <div>
              <div className="text-white/80 text-[12px] mb-1">Role</div>
              <div className="font-semibold">Employee</div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Activity Stats</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E8F5F1] rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-[#0A6659]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">48</p>
              <p className="text-[#718096] text-[10px]">Bookings Created</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#FFF7ED] rounded-full flex items-center justify-center mx-auto mb-2">
                <User className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">12</p>
              <p className="text-[#718096] text-[10px]">Members Added</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#EFF6FF] rounded-full flex items-center justify-center mx-auto mb-2">
                <MapPin className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">1</p>
              <p className="text-[#718096] text-[10px]">Branch</p>
            </div>
          </div>
        </div>

        {/* Access & Permissions */}
        {/* <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Access & Permissions</h3>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">View Bookings</span>
              </div>
              <span className="text-[#10B981] text-[11px] font-medium">Allowed</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">Add Bookings</span>
              </div>
              <span className="text-[#10B981] text-[11px] font-medium">Allowed</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#FEF2F2] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#EF4444] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">Edit/Delete Bookings</span>
              </div>
              <span className="text-[#EF4444] text-[11px] font-medium">Restricted</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">View Members</span>
              </div>
              <span className="text-[#10B981] text-[11px] font-medium">Allowed</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">Add Members</span>
              </div>
              <span className="text-[#10B981] text-[11px] font-medium">Allowed</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#FEF2F2] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#EF4444] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">Edit Member Details</span>
              </div>
              <span className="text-[#EF4444] text-[11px] font-medium">Restricted</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#ECFDF5] rounded-[8px] flex items-center justify-center">
                  <div className="w-2 h-2 bg-[#10B981] rounded-full" />
                </div>
                <span className="text-[#39434F] text-[13px]">Manage Sport Availability</span>
              </div>
              <span className="text-[#10B981] text-[11px] font-medium">Allowed</span>
            </div>
          </div>
        </div> */}

        {/* Quick Links */}
        <div className="bg-white rounded-[12px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Quick Links</h3>
          
          <div className="space-y-2">
            <button
              onClick={() => navigate('employee-sports')}
              className="w-full flex items-center justify-between p-3 rounded-[10px] hover:bg-[#F5F6F8] transition-colors"
            >
              <span className="text-[#39434F] text-[13px]">Sports Management</span>
              <ChevronRight className="w-4 h-4 text-[#718096]" />
            </button>
            <button
              onClick={() => navigate('employee-membership-plans')}
              className="w-full flex items-center justify-between p-3 rounded-[10px] hover:bg-[#F5F6F8] transition-colors"
            >
              <span className="text-[#39434F] text-[13px]">View Membership Plans</span>
              <ChevronRight className="w-4 h-4 text-[#718096]" />
            </button>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={() => setShowLogoutDialog(true)}
          className="w-full py-3 bg-[#EF4444] text-white rounded-[10px] font-semibold hover:bg-[#DC2626] transition-colors flex items-center justify-center gap-2 shadow-sm active:scale-[0.98]"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmation 
        open={showLogoutDialog}
        onOpenChange={setShowLogoutDialog}
        onConfirm={handleLogout}
        userType="employee"
      />
    </div>
  );
}