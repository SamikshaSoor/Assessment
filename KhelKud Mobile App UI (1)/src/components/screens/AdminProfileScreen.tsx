import { User, Mail, Phone, MapPin, Calendar, Building2, LogOut, ChevronRight, Shield, Settings, Lock, Users, Trophy, Crown, Tag, MapPinned, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import LogoutConfirmation from '../LogoutConfirmation';

interface AdminProfileScreenProps {
  navigate: (screen: string) => void;
  adminData: any;
  onLogout: () => void;
}

export default function AdminProfileScreen({ navigate, adminData, onLogout }: AdminProfileScreenProps) {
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
        <h2 className="text-[#39434F]">Admin Profile</h2>
      </div>

      <div className="px-[18px] pt-5 pb-6">
        {/* Profile Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-full flex items-center justify-center text-white text-[24px] font-semibold">
              {adminData?.name?.split(' ').map((n: string) => n[0]).join('') || 'A'}
            </div>
            <div className="flex-1">
              <h3 className="text-[#39434F] font-semibold mb-1">{adminData?.name || 'Admin'}</h3>
              <div className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-medium bg-gradient-to-r from-[#0A8F58] to-[#1E90FF] text-white">
                <Shield className="w-3 h-3 mr-1" />
                Full Admin Access
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[14px]">
            <div className="flex items-center gap-3 text-[#718096]">
              <User className="w-4 h-4" />
              <span>{adminData?.username || 'admin.user'}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Mail className="w-4 h-4" />
              <span>{adminData?.email || 'admin@khelkud.com'}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Phone className="w-4 h-4" />
              <span>{adminData?.phone || '+91 98765 43210'}</span>
            </div>
            <div className="flex items-center gap-3 text-[#718096]">
              <Building2 className="w-4 h-4" />
              <span>{adminData?.facility_name || 'All'} Branch</span>
            </div>
          </div>
        </div>

        {/* Admin Info Card */}
        <div className="bg-gradient-to-br from-[#0A8F58] to-[#1E90FF] rounded-[16px] p-5 mb-4 text-white">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold mb-1">Administrator Information</h3>
              <p className="text-white/80 text-[13px]">Active • Full Permissions</p>
            </div>
            <Shield className="w-8 h-8" />
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/20">
            <div>
              <div className="text-white/80 text-[12px] mb-1">Admin ID</div>
              <div className="font-semibold">{adminData?.admin_id || 'ADM001'}</div>
            </div>
            <div>
              <div className="text-white/80 text-[12px] mb-1">Role</div>
              <div className="font-semibold">Administrator</div>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Activity Stats</h3>
          
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-[#E8F5F1] rounded-full flex items-center justify-center mx-auto mb-2">
                <Calendar className="w-5 h-5 text-[#0A8F58]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">48</p>
              <p className="text-[#718096] text-[10px]">Bookings Managed</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#FFF7ED] rounded-full flex items-center justify-center mx-auto mb-2">
                <User className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">127</p>
              <p className="text-[#718096] text-[10px]">Users Managed</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-[#EFF6FF] rounded-full flex items-center justify-center mx-auto mb-2">
                <Settings className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <p className="text-[#39434F] font-semibold text-[16px]">34</p>
              <p className="text-[#718096] text-[10px]">System Updates</p>
            </div>
          </div>
        </div>

        {/* Management Options */}
        <div className="bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2] mb-4">
          <div className="px-4 py-3 border-b border-[#ECEFF2] bg-[#F5F6F8]">
            <h3 className="text-[#39434F] font-semibold text-[14px]">Management Modules</h3>
          </div>

          <button 
            onClick={() => navigate('admin-sports')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors border-b border-[#ECEFF2]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#E8F5F1] rounded-[8px] flex items-center justify-center">
                <Trophy className="w-5 h-5 text-[#0A8F58]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Sports</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <button 
            onClick={() => navigate('admin-facilities')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors border-b border-[#ECEFF2]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#FFF7ED] rounded-[8px] flex items-center justify-center">
                <MapPinned className="w-5 h-5 text-[#FF8A00]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Facilities</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <button 
            onClick={() => navigate('admin-membership-plans')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors border-b border-[#ECEFF2]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F3E8FF] rounded-[8px] flex items-center justify-center">
                <Crown className="w-5 h-5 text-[#9333EA]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Membership Plans</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <button 
            onClick={() => navigate('admin-promotions')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors border-b border-[#ECEFF2]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#FEF2F2] rounded-[8px] flex items-center justify-center">
                <Tag className="w-5 h-5 text-[#EF4444]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Promotions & Offers</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <button 
            onClick={() => navigate('admin-employees')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors border-b border-[#ECEFF2]"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#EFF6FF] rounded-[8px] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#1E90FF]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Employees / Admins</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <button 
            onClick={() => navigate('admin-roles')}
            className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-[#F0FDF4] rounded-[8px] flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-[#10B981]" />
              </div>
              <span className="text-[#39434F] text-[14px]">Manage Roles & Access</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>
        </div>

        {/* Account Actions */}
        <div className="bg-white rounded-[16px] overflow-hidden border border-[#ECEFF2] mb-4">
          <button className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors">
            <div className="flex items-center gap-3">
              <Settings className="w-5 h-5 text-[#718096]" />
              <span className="text-[#39434F] text-[14px]">Settings</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <div className="border-t border-[#ECEFF2]" />

          <button className="w-full flex items-center justify-between p-4 hover:bg-[#F5F6F8] transition-colors">
            <div className="flex items-center gap-3">
              <Lock className="w-5 h-5 text-[#718096]" />
              <span className="text-[#39434F] text-[14px]">Change Password</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#718096]" />
          </button>

          <div className="border-t border-[#ECEFF2]" />

          <button
            onClick={() => setShowLogoutDialog(true)}
            className="w-full flex items-center justify-between p-4 hover:bg-[#FEF2F2] transition-colors"
          >
            <div className="flex items-center gap-3">
              <LogOut className="w-5 h-5 text-[#EF4444]" />
              <span className="text-[#EF4444] text-[14px] font-medium">Logout</span>
            </div>
            <ChevronRight className="w-5 h-5 text-[#EF4444]" />
          </button>
        </div>

        {/* App Version */}
        <div className="text-center text-[#CBD5E0] text-[12px]">
          <p>KhelKud Admin v1.0.0</p>
          <p className="mt-1">© 2024 KhelKud. All rights reserved.</p>
        </div>
      </div>

      {/* Logout Confirmation Dialog */}
      <LogoutConfirmation
        isOpen={showLogoutDialog}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutDialog(false)}
        userType="admin"
      />
    </div>
  );
}