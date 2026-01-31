# Remaining Admin Screens to Create

## ✅ COMPLETED SCREENS:
1. ✅ `/components/AdminBottomNav.tsx`
2. ✅ `/components/screens/AdminDashboardScreen.tsx`
3. ✅ `/components/screens/AdminUsersScreen.tsx`
4. ✅ `/components/screens/AdminAddUserScreen.tsx`
5. ✅ `/components/screens/AdminProfileScreen.tsx`

## 🔄 SCREENS STILL NEEDED (8 files):

### 1. AdminUserDetailScreen.tsx
**Copy from:** `EmployeeMemberDetailScreen.tsx`
**Changes:**
- `EmployeeMemberDetailScreen` → `AdminUserDetailScreen`
- `member` prop → `user` prop
- Remove "View Only" warning banner
- Add Edit/Delete buttons in header
- Change `'employee-members'` → `'admin-users'`
- Update UI labels: "Member" → "User"

### 2. AdminBookingsScreen.tsx
**Copy from:** `EmployeeBookingsScreen.tsx`
**Changes:**
- `EmployeeBookingsScreen` → `AdminBookingsScreen`
- `'employee-xxx'` → `'admin-xxx'` for all routes
- Add Edit/Delete buttons on each booking card
- Enable all status filters

### 3. AdminAddBookingScreen.tsx
**Copy from:** `EmployeeAddBookingScreen.tsx`
**Changes:**
- `EmployeeAddBookingScreen` → `AdminAddBookingScreen`
- Update navigation routes to `'admin-xxx'`
- No restrictions on creating bookings

### 4. AdminBookingDetailScreen.tsx
**Copy from:** `EmployeeBookingDetailScreen.tsx`
**Changes:**
- `EmployeeBookingDetailScreen` → `AdminBookingDetailScreen`
- Add Edit Booking, Cancel Booking, Delete Booking buttons
- Remove any read-only warnings
- Update routes to `'admin-xxx'`

### 5. AdminSportsScreen.tsx
**Copy from:** `EmployeeSportsScreen.tsx`
**Changes:**
- `EmployeeSportsScreen` → `AdminSportsScreen`
- Add "Add Sport" button in header
- Add Edit/Delete buttons on each sport card
- Update routes to `'admin-xxx'`

### 6. AdminSportAvailabilityScreen.tsx
**Copy from:** `EmployeeSportAvailabilityScreen.tsx`
**Changes:**
- `EmployeeSportAvailabilityScreen` → `AdminSportAvailabilityScreen`
- Enable editing availability slots
- Add Delete slot buttons
- Update routes to `'admin-xxx'`

### 7. AdminTransactionsScreen.tsx
**Copy from:** `EmployeeTransactionsScreen.tsx`
**Changes:**
- `EmployeeTransactionsScreen` → `AdminTransactionsScreen`
- Add View Detail/Issue Refund buttons
- Update routes to `'admin-xxx'`

### 8. AdminTransactionDetailScreen.tsx
**Copy from:** `EmployeeTransactionDetailScreen.tsx`
**Changes:**
- `EmployeeTransactionDetailScreen` → `AdminTransactionDetailScreen`
- Add "Issue Refund", "Mark as Void" buttons
- Update routes to `'admin-xxx'`

### 9. AdminMembershipPlansScreen.tsx
**Copy from:** `EmployeeMembershipPlansScreen.tsx`
**Changes:**
- `EmployeeMembershipPlansScreen` → `AdminMembershipPlansScreen`
- Add "Add Plan" button in header
- Add Edit/Delete/Activate/Deactivate buttons on each plan
- Update routes to `'admin-xxx'`

---

## 🔧 SIMPLE FIND & REPLACE GUIDE:

For each Employee screen file, apply these replacements:

### File Names:
- `EmployeeXXXScreen.tsx` → `AdminXXXScreen.tsx`
- `EmployeeMembers` → `AdminUsers`
- `EmployeeMember` → `AdminUser`
- `EmployeeAddMember` → `AdminAddUser`

### Inside Files:

#### 1. Interfaces:
```typescript
// FIND:
interface EmployeeXXXScreenProps
// REPLACE:
interface AdminXXXScreenProps
```

#### 2. Function Names:
```typescript
// FIND:
export default function EmployeeXXXScreen
// REPLACE:
export default function AdminXXXScreen
```

#### 3. Props:
```typescript
// FIND:
employeeData
// REPLACE:
adminData

// FIND:
member
// REPLACE:
user

// FIND:
members
// REPLACE:
users
```

#### 4. Navigation Routes:
```typescript
// FIND:
'employee-dashboard'
// REPLACE:
'admin-dashboard'

// FIND:
'employee-bookings'
// REPLACE:
'admin-bookings'

// FIND:
'employee-members'
// REPLACE:
'admin-users'

// FIND:
'employee-add-member'
// REPLACE:
'admin-add-user'

// FIND:
'employee-member-detail'
// REPLACE:
'admin-user-detail'

// FIND:
'employee-sports'
// REPLACE:
'admin-sports'

// FIND:
'employee-sport-availability'
// REPLACE:
'admin-sport-availability'

// FIND:
'employee-transactions'
// REPLACE:
'admin-transactions'

// FIND:
'employee-transaction-detail'
// REPLACE:
'admin-transaction-detail'

// FIND:
'employee-membership-plans'
// REPLACE:
'admin-membership-plans'

// FIND:
'employee-add-booking'
// REPLACE:
'admin-add-booking'

// FIND:
'employee-booking-detail'
// REPLACE:
'admin-booking-detail'

// FIND:
'employee-profile'
// REPLACE:
'admin-profile'
```

#### 5. UI Labels:
```typescript
// FIND:
"Employee Dashboard"
// REPLACE:
"Admin Dashboard"

// FIND:
"All Members"
// REPLACE:
"All Users"

// FIND:
"Add Member"
// REPLACE:
"Add User"

// FIND:
"Member Details"
// REPLACE:
"User Details"

// FIND:
"Employee"
// REPLACE:
"Admin"

// FIND:
"member"
// REPLACE:
"user"

// FIND:
"Members"
// REPLACE:
"Users"
```

#### 6. Remove Restrictions:
```typescript
// REMOVE these blocks:
<div className="bg-[#FFF7ED] border border-[#FDBA74] rounded-[12px] p-4 mb-4">
  <div className="flex gap-3">
    <AlertCircle className="w-5 h-5 text-[#FF8A00]" />
    <div>
      <p className="text-[#39434F] text-[13px] font-medium mb-1">View Only</p>
      <p className="text-[#718096] text-[11px]">
        You can view... but cannot edit...
      </p>
    </div>
  </div>
</div>

<div className="bg-[#FFF7ED] border border-[#FDBA74] rounded-[12px] p-4">
  <div className="flex gap-3">
    <AlertCircle className="w-5 h-5 text-[#FF8A00] flex-shrink-0 mt-0.5" />
    <div>
      <p className="text-[#39434F] text-[13px] font-medium mb-1">Employee Access</p>
      <p className="text-[#718096] text-[11px]">
        You have restricted access...
      </p>
    </div>
  </div>
</div>
```

#### 7. Add CRUD Buttons:

**For list screens (UsersScreen, BookingsScreen, etc.):**
```typescript
// Add to each list item:
<div className="flex items-center gap-2">
  <button
    onClick={(e) => handleEdit(item, e)}
    className="p-2 rounded-[8px] bg-[#EFF6FF] text-[#1E90FF] hover:bg-[#1E90FF] hover:text-white transition-all"
    title="Edit"
  >
    <Edit className="w-4 h-4" />
  </button>
  <button
    onClick={(e) => handleDelete(item, e)}
    className="p-2 rounded-[8px] bg-[#FEF2F2] text-[#EF4444] hover:bg-[#EF4444] hover:text-white transition-all"
    title="Delete"
  >
    <Trash2 className="w-4 h-4" />
  </button>
</div>
```

**For detail screens:**
```typescript
// Add to header or action area:
<div className="flex gap-2">
  <button
    onClick={handleEdit}
    className="flex items-center gap-2 px-4 py-2 bg-[#1E90FF] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#1c82e6] transition-colors"
  >
    <Edit className="w-4 h-4" />
    Edit
  </button>
  <button
    onClick={handleDelete}
    className="flex items-center gap-2 px-4 py-2 bg-[#EF4444] text-white rounded-[8px] text-[13px] font-medium hover:bg-[#dc2626] transition-colors"
  >
    <Trash2 className="w-4 h-4" />
    Delete
  </button>
</div>
```

#### 8. Add Handler Functions:
```typescript
// Add these at the top of each component:
import { Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

const handleEdit = (item: any, e?: React.MouseEvent) => {
  e?.stopPropagation();
  toast.success(`Opening edit for ${item.name || item.id}`);
  // Navigate to edit screen or open edit modal
};

const handleDelete = (item: any, e?: React.MouseEvent) => {
  e?.stopPropagation();
  if (confirm(`Are you sure you want to delete this?`)) {
    toast.success(`Deleted successfully`);
    // Perform delete operation
  }
};
```

---

## ✨ SYSTEMATIC APPROACH:

1. **For each Employee screen:**
   - Copy entire file content
   - Create new Admin screen file
   - Run find & replace for all patterns above
   - Add CRUD buttons where appropriate
   - Remove restriction warnings
   - Save file

2. **Import statements to add:**
```typescript
import { Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
```

3. **Test each screen:**
   - Verify navigation works
   - Verify CRUD buttons appear
   - Verify no "View Only" warnings
   - Verify all routes are correct

---

## 📊 PROGRESS TRACKER:

**Total Screens: 14**
- ✅ Created: 5
- ⏳ Remaining: 9

**Completion: ~36%**

**Time Estimate:** ~30 minutes to create all remaining screens systematically

---

## 🎯 PRIORITY ORDER:

1. **HIGH PRIORITY** (User can't use app without these):
   - AdminUserDetailScreen.tsx
   - AdminBookingsScreen.tsx
   - AdminBookingDetailScreen.tsx

2. **MEDIUM PRIORITY** (Important for full functionality):
   - AdminAddBookingScreen.tsx
   - AdminSportsScreen.tsx
   - AdminTransactionsScreen.tsx

3. **LOW PRIORITY** (Nice to have, but app works without):
   - AdminSportAvailabilityScreen.tsx
   - AdminTransactionDetailScreen.tsx
   - AdminMembershipPlansScreen.tsx

---

## 💡 QUICK TIP:

If you want me to create all remaining screens in bulk, I can do that systematically.
Just let me know if you'd like me to proceed with creating all 9 remaining screens!
