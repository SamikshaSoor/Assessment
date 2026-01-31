import { ArrowLeft, User, Phone, Mail, Calendar, CreditCard, MapPin, Edit2, Trash2, ShoppingBag, Wallet, Crown, Activity } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner@2.0.3';

interface AdminUserDetailScreenProps {
  navigate: (screen: string, data?: any) => void;
  user?: any;
}

export default function AdminUserDetailScreen({ navigate, user }: AdminUserDetailScreenProps) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const userData = user || {
    id: 'U001',
    name: 'Gaurav Kumar',
    mobile: '+91 98765 43210',
    email: 'gaurav.kumar@example.com',
    userType: 'Premium Member',
    membershipStatus: 'Active',
    membershipPlan: 'Gold Membership',
    membershipExpiry: '2025-06-15',
    bookingsCount: 24,
    upcomingBookings: 3,
    completedBookings: 21,
    walletBalance: 450,
    totalSpent: 12500,
    dateJoined: '2024-01-15',
    lastLogin: '2024-12-05',
    age: 28,
    gender: 'Male',
    address: '123, Civil Lines, Nagpur, Maharashtra - 440001',
  };

  const handleDelete = () => {
    toast.success('User deleted successfully!');
    setShowDeleteDialog(false);
    navigate('admin-users');
  };

  const recentBookings = [
    { id: 'BK4528', sport: 'Badminton', date: '2024-12-08', status: 'Confirmed', amount: 500 },
    { id: 'BK4512', sport: 'Tennis', date: '2024-12-10', status: 'Confirmed', amount: 800 },
    { id: 'BK4495', sport: 'Squash', date: '2024-11-28', status: 'Completed', amount: 600 },
  ];

  const recentTransactions = [
    { id: 'TXN89451', type: 'Booking Payment', date: '2024-12-04', amount: 590, status: 'completed' },
    { id: 'TXN89432', type: 'Wallet Recharge', date: '2024-12-01', amount: 1000, status: 'completed' },
    { id: 'TXN89401', type: 'Membership Renewal', date: '2024-11-25', amount: 3000, status: 'completed' },
  ];

  return (
    <div className="h-full overflow-y-auto bg-[#F5F6F8]" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
      {/* Header */}
      <div className="bg-white px-[18px] py-4 border-b border-[#ECEFF2]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate('admin-users')}
              className="w-8 h-8 flex items-center justify-center rounded-[8px] hover:bg-[#F5F6F8] transition-colors"
            >
              <ArrowLeft className="w-5 h-5 text-[#39434F]" />
            </button>
            <h2 className="text-[#39434F]">User Details</h2>
          </div>
          <div className={`px-3 py-1 rounded-full text-[11px] font-medium ${
            userData.membershipStatus === 'Active'
              ? 'bg-[#E8F5F1] text-[#0A8F58]'
              : 'bg-[#FEF2F2] text-[#EF4444]'
          }`}>
            {userData.membershipStatus}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => navigate('admin-edit-user', { user: userData })}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A8F58] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#086650] transition-colors"
          >
            <Edit2 className="w-4 h-4" />
            Edit User
          </button>
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#DC2626] transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete User
          </button>
        </div>
      </div>

      <div className="px-[18px] py-6">
        {/* User Profile Card */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-[#0A8F58] to-[#086650] rounded-full flex items-center justify-center">
              <span className="text-white text-[22px] font-semibold">{userData.name.charAt(0)}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-[#39434F] font-semibold text-[18px] mb-1">{userData.name}</h3>
              <p className="text-[#718096] text-[12px]">User ID: {userData.id}</p>
              <div className={`inline-flex items-center gap-1.5 mt-2 px-2.5 py-1 rounded-[6px] text-[11px] font-medium ${
                userData.userType.includes('Premium')
                  ? 'bg-[#FFF7ED] text-[#FF8A00]'
                  : 'bg-[#F5F6F8] text-[#718096]'
              }`}>
                {userData.userType.includes('Premium') && <Crown className="w-3.5 h-3.5" />}
                {userData.userType}
              </div>
            </div>
          </div>
        </div>

        {/* Personal Information */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Personal Information</h3>
          
          <div className="space-y-3">
            <div className="flex items-start gap-3 py-2">
              <Phone className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Mobile Number</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.mobile}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Mail className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Email Address</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.email}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <User className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Age & Gender</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.age} years • {userData.gender}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <MapPin className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Address</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Calendar className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Date Joined</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.dateJoined}</p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-2">
              <Activity className="w-4 h-4 text-[#718096] mt-0.5 flex-shrink-0" />
              <div className="flex-1">
                <p className="text-[#718096] text-[11px] mb-0.5">Last Login</p>
                <p className="text-[#39434F] text-[14px] font-medium">{userData.lastLogin}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Membership Information */}
        {userData.membershipPlan && (
          <div className="bg-gradient-to-br from-[#FFF7ED] to-[#FFEDD5] rounded-[16px] p-5 mb-4 border border-[#FDBA74]">
            <div className="flex items-center gap-2 mb-4">
              <Crown className="w-5 h-5 text-[#FF8A00]" />
              <h3 className="text-[#39434F] font-semibold">Membership Information</h3>
            </div>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between py-2">
                <span className="text-[#718096] text-[13px]">Current Plan</span>
                <span className="text-[#39434F] text-[14px] font-semibold">{userData.membershipPlan}</span>
              </div>

              <div className="flex items-center justify-between py-2">
                <span className="text-[#718096] text-[13px]">Expiry Date</span>
                <span className="text-[#39434F] text-[14px] font-medium">{userData.membershipExpiry}</span>
              </div>

              <button
                onClick={() => navigate('admin-membership-plans')}
                className="w-full mt-2 px-4 py-2.5 bg-[#FF8A00] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#E67A00] transition-colors"
              >
                Renew Membership
              </button>
            </div>
          </div>
        )}

        {/* Wallet & Financial */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Wallet & Financial</h3>
          
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-[#E8F5F1] rounded-[10px]">
              <div className="flex items-center gap-2 mb-1">
                <Wallet className="w-4 h-4 text-[#0A8F58]" />
                <p className="text-[#718096] text-[11px]">Wallet Balance</p>
              </div>
              <p className="text-[#0A8F58] text-[18px] font-semibold">₹{userData.walletBalance}</p>
            </div>

            <div className="p-3 bg-[#EFF6FF] rounded-[10px]">
              <div className="flex items-center gap-2 mb-1">
                <CreditCard className="w-4 h-4 text-[#1E90FF]" />
                <p className="text-[#718096] text-[11px]">Total Spent</p>
              </div>
              <p className="text-[#1E90FF] text-[18px] font-semibold">₹{userData.totalSpent.toLocaleString()}</p>
            </div>
          </div>
        </div>

        {/* Booking Summary */}
        <div className="bg-white rounded-[16px] p-5 mb-4 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Booking Summary</h3>
          
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="p-3 bg-[#F5F6F8] rounded-[10px] text-center">
              <p className="text-[#718096] text-[11px] mb-1">Total</p>
              <p className="text-[#39434F] text-[20px] font-semibold">{userData.bookingsCount}</p>
            </div>

            <div className="p-3 bg-[#FFF7ED] rounded-[10px] text-center">
              <p className="text-[#718096] text-[11px] mb-1">Upcoming</p>
              <p className="text-[#FF8A00] text-[20px] font-semibold">{userData.upcomingBookings}</p>
            </div>

            <div className="p-3 bg-[#E8F5F1] rounded-[10px] text-center">
              <p className="text-[#718096] text-[11px] mb-1">Completed</p>
              <p className="text-[#0A8F58] text-[20px] font-semibold">{userData.completedBookings}</p>
            </div>
          </div>

          <div className="space-y-2 mb-4">
            <p className="text-[#718096] text-[12px] font-medium mb-2">Recent Bookings</p>
            {recentBookings.map((booking) => (
              <button
                key={booking.id}
                onClick={() => navigate('admin-booking-detail', { bookingId: booking.id })}
                className="w-full flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[8px] hover:bg-[#ECEFF2] transition-colors"
              >
                <div className="text-left">
                  <p className="text-[#39434F] text-[13px] font-medium">#{booking.id} • {booking.sport}</p>
                  <p className="text-[#718096] text-[11px]">{booking.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#39434F] text-[13px] font-medium">₹{booking.amount}</p>
                  <p className={`text-[10px] font-medium ${
                    booking.status === 'Confirmed' ? 'text-[#FF8A00]' : 'text-[#0A8F58]'
                  }`}>
                    {booking.status}
                  </p>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate('admin-bookings')}
            className="w-full px-4 py-2.5 bg-[#E8F5F1] text-[#0A8F58] rounded-[8px] text-[13px] font-medium hover:bg-[#D1F0E4] transition-colors"
          >
            View All Bookings
          </button>
        </div>

        {/* Transaction Summary */}
        <div className="bg-white rounded-[16px] p-5 border border-[#ECEFF2]">
          <h3 className="text-[#39434F] font-semibold mb-4">Transaction Summary</h3>
          
          <div className="space-y-2 mb-4">
            <p className="text-[#718096] text-[12px] font-medium mb-2">Recent Transactions</p>
            {recentTransactions.map((transaction) => (
              <button
                key={transaction.id}
                onClick={() => navigate('admin-transaction-detail', { transactionId: transaction.id })}
                className="w-full flex items-center justify-between p-3 bg-[#F5F6F8] rounded-[8px] hover:bg-[#ECEFF2] transition-colors"
              >
                <div className="text-left">
                  <p className="text-[#39434F] text-[13px] font-medium">#{transaction.id}</p>
                  <p className="text-[#718096] text-[11px]">{transaction.type} • {transaction.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-[#0A8F58] text-[14px] font-semibold">₹{transaction.amount}</p>
                </div>
              </button>
            ))}
          </div>

          <button
            onClick={() => navigate('admin-transactions')}
            className="w-full px-4 py-2.5 bg-[#EFF6FF] text-[#1E90FF] rounded-[8px] text-[13px] font-medium hover:bg-[#DBEAFE] transition-colors"
          >
            View All Transactions
          </button>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      {showDeleteDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-[16px] p-6 max-w-[340px] w-full">
            <h3 className="text-[#39434F] font-semibold text-[18px] mb-2">Delete User?</h3>
            <p className="text-[#718096] text-[14px] mb-4">
              Are you sure you want to delete {userData.name}? This action cannot be undone.
            </p>
            <div className="bg-[#FEF2F2] rounded-[8px] p-3 mb-6">
              <p className="text-[#EF4444] text-[11px] leading-relaxed">
                <strong>Warning:</strong> All user data including bookings, transactions, and membership information will be permanently deleted.
              </p>
            </div>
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
                Delete User
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
