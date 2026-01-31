# KhelKud Authentication System - Testing Guide

## 🧪 Quick Test Scenarios

### Test 1: Member Login Flow
**Expected Duration:** 1-2 minutes

1. **Access Login Screen**
   - App should start on Login Screen
   - Should see toggle with "Member" and "Employee" tabs
   - "Member" tab should be selected by default

2. **Enter Mobile Number**
   - Click on mobile number field
   - Enter: `9876543210`
   - Should auto-format as you type
   - Demo number hint should be visible

3. **Send OTP**
   - Click "Send OTP" button
   - Should see success toast: "OTP sent to your mobile number"
   - 6-digit OTP input should appear
   - Timer should start at 2:00 and count down
   - Mobile field should be disabled

4. **Enter OTP**
   - Enter: `123456`
   - All 6 digits should fill individual boxes
   - "Verify & Login" button should be enabled

5. **Verify & Login**
   - Click "Verify & Login"
   - Should see success toast: "Welcome back, Gaurav Kumar!"
   - Should redirect to Member Home Screen
   - Bottom navigation should appear
   - Should NOT see employee features

✅ **Success Criteria:**
- Mobile validation works
- OTP timer counts down correctly
- Login redirects to correct dashboard
- Member features are accessible

---

### Test 2: Employee Login Flow
**Expected Duration:** 30 seconds

1. **Switch to Employee Login**
   - Click "Employee" tab
   - UI should switch to username/password form
   - Mobile/OTP fields should disappear
   - Demo credentials should be displayed

2. **Enter Credentials**
   - Username field: `rajesh.sharma`
   - Password field: `emp@123`
   - Click eye icon to toggle password visibility

3. **Login**
   - Click "Login to Dashboard"
   - Should see success toast: "Welcome back, Rajesh Sharma!"
   - Should redirect to Employee Dashboard
   - Bottom navigation should show employee sections
   - Should NOT see member features

✅ **Success Criteria:**
- Tab switch works properly
- Password toggle functions
- Login redirects to employee dashboard
- Employee features are accessible

---

### Test 3: Member Logout
**Expected Duration:** 30 seconds

1. **Navigate to Profile**
   - From Member Home, tap "Profile" in bottom nav
   - Profile screen should load with member data

2. **Scroll to Logout Button**
   - Scroll to bottom of profile
   - Should see red "Logout" button

3. **Initiate Logout**
   - Click "Logout" button
   - Confirmation dialog should appear
   - Dialog shows: "Are you sure you want to logout from your member account?"

4. **Confirm Logout**
   - Click "Yes, Logout" button
   - Should see success toast: "You have been logged out successfully"
   - Should redirect to Login Screen
   - All member data should be cleared

5. **Verify Session Cleared**
   - Try clicking browser back button
   - Should NOT return to member dashboard
   - Should stay on login screen

✅ **Success Criteria:**
- Logout button accessible
- Confirmation dialog appears
- Session data cleared
- Redirects to login
- Back navigation prevented

---

### Test 4: Employee Logout
**Expected Duration:** 30 seconds

1. **Navigate to Employee Profile**
   - From Employee Dashboard, tap "Profile" in bottom nav
   - Employee profile screen should load

2. **Click Logout**
   - Should see red "Logout" button at bottom
   - Click the button

3. **Confirm Logout**
   - Confirmation dialog appears
   - Dialog shows: "Are you sure you want to logout from your employee account?"
   - Click "Yes, Logout"

4. **Verify Logout**
   - Success toast appears
   - Redirects to Login Screen
   - Employee session cleared
   - Back navigation prevented

✅ **Success Criteria:**
- Employee logout works independently
- Confirmation shows correct user type
- All employee data cleared
- Proper redirect occurs

---

### Test 5: OTP Timer & Resend
**Expected Duration:** 2-3 minutes

1. **Send Initial OTP**
   - Member login: `9876543210`
   - Click "Send OTP"
   - Timer starts at 2:00

2. **Watch Timer Countdown**
   - Timer should count: 2:00 → 1:59 → 1:58...
   - Green dot should pulse
   - "Resend OTP" button should be disabled

3. **Wait for Timer Expiry**
   - Wait for timer to reach 0:00
   - "Resend OTP" button should become enabled
   - Should be clickable and green

4. **Resend OTP**
   - Click "Resend OTP"
   - Success toast: "OTP resent successfully"
   - Timer should reset to 2:00
   - OTP field should clear
   - Resend button disabled again

✅ **Success Criteria:**
- Timer counts down accurately
- Resend enabled after expiry
- Resend resets everything
- UI updates correctly

---

### Test 6: Change Mobile Number
**Expected Duration:** 30 seconds

1. **Send OTP**
   - Enter mobile: `9876543210`
   - Click "Send OTP"
   - OTP screen appears

2. **Change Number**
   - Click "Change Number" link
   - Should return to mobile input screen
   - Mobile field should be cleared
   - Timer should reset
   - OTP field should clear

3. **Enter New Number**
   - Enter different number: `9876543211`
   - Click "Send OTP"
   - Process should restart

✅ **Success Criteria:**
- Change number works
- All fields reset properly
- Can enter new number
- Process restarts correctly

---

### Test 7: Validation Testing
**Expected Duration:** 2 minutes

#### Member Login Validations:

1. **Empty Mobile**
   - Leave mobile empty, click "Send OTP"
   - Error toast: "Please enter a valid 10-digit mobile number"

2. **Invalid Mobile (Less than 10 digits)**
   - Enter: `98765`
   - Click "Send OTP"
   - Error toast: "Please enter a valid 10-digit mobile number"

3. **Invalid Mobile (Non-existent)**
   - Enter: `0000000000`
   - Click "Send OTP"
   - Error toast: "Mobile number not registered. Please contact support."

4. **Incomplete OTP**
   - Send OTP successfully
   - Enter only 3 digits: `123`
   - Click "Verify & Login"
   - Error toast: "Please enter complete 6-digit OTP"

5. **Wrong OTP**
   - Send OTP successfully
   - Enter wrong OTP: `000000`
   - Click "Verify & Login"
   - Error toast: "Invalid OTP. Please try again."

#### Employee Login Validations:

1. **Empty Username**
   - Leave username empty
   - Enter password: `emp@123`
   - Click "Login to Dashboard"
   - Error toast: "Please enter username"

2. **Empty Password**
   - Enter username: `rajesh.sharma`
   - Leave password empty
   - Click "Login to Dashboard"
   - Error toast: "Please enter password"

3. **Wrong Credentials**
   - Username: `rajesh.sharma`
   - Password: `wrong123`
   - Click "Login to Dashboard"
   - Error toast: "Invalid username or password"

✅ **Success Criteria:**
- All validations trigger correctly
- Error messages are clear
- No crashes or bugs
- UI remains stable

---

### Test 8: Session Persistence
**Expected Duration:** 1 minute

1. **Login as Member**
   - Complete member login
   - Navigate to Home screen

2. **Check SessionStorage**
   - Open browser DevTools (F12)
   - Go to Application → Session Storage
   - Verify keys exist:
     - `userType`: "member"
     - `userData`: JSON object
     - `token`: Token string
     - `isMember`: "true"

3. **Login as Employee**
   - Logout first
   - Login as employee
   - Check SessionStorage again
   - Verify keys:
     - `userType`: "employee"
     - `userData`: JSON with employee data
     - `token`: Employee token

4. **Logout**
   - Perform logout
   - Check SessionStorage
   - All keys should be removed

✅ **Success Criteria:**
- Session data stored correctly
- Different data for different users
- Data cleared on logout

---

## 🎯 All Demo Credentials

### Members:
| Name | Mobile |
|------|--------|
| Gaurav Kumar | 9876543210 |
| Priya Sharma | 9876543211 |
| Rahul Verma | 9876543212 |

**OTP for all:** `123456`

### Employees:
| Name | Username | Password | Facility |
|------|----------|----------|----------|
| Rajesh Sharma | rajesh.sharma | emp@123 | Dharampeth |
| Priya Singh | priya.singh | emp@456 | Manish Nagar |
| Amit Patel | amit.patel | emp@789 | Mankapur |

---

## 📋 Checklist for Complete Testing

- [ ] Member login with valid mobile
- [ ] Member login with invalid mobile
- [ ] OTP validation (correct/incorrect)
- [ ] OTP timer countdown
- [ ] OTP resend functionality
- [ ] Change mobile number
- [ ] Employee login with valid credentials
- [ ] Employee login with invalid credentials
- [ ] Password visibility toggle
- [ ] Member logout with confirmation
- [ ] Employee logout with confirmation
- [ ] Session storage persistence
- [ ] Session clearing on logout
- [ ] Back navigation prevention
- [ ] Different dashboards for different users
- [ ] Bottom navigation (member vs employee)
- [ ] All validation error messages
- [ ] Success toast messages
- [ ] Tab switching (Member ↔ Employee)
- [ ] UI responsiveness

---

## 🐛 Common Issues & Solutions

### Issue: OTP field not accepting input
**Solution:** Click directly on individual OTP boxes

### Issue: Timer not counting down
**Solution:** Refresh page and try again

### Issue: Logout not clearing session
**Solution:** Check browser console for errors, ensure sessionStorage is enabled

### Issue: Can navigate back after logout
**Solution:** This is handled by `window.history.pushState`, may vary by browser

### Issue: Toast notifications not appearing
**Solution:** Check if Toaster component is mounted in App.tsx

---

## ✅ Expected Final State

After all tests pass:
- ✅ Member login works perfectly with OTP
- ✅ Employee login works perfectly with credentials
- ✅ Both logout flows function correctly
- ✅ All validations trigger appropriately
- ✅ Session management is robust
- ✅ No security vulnerabilities
- ✅ UI is clean and intuitive
- ✅ Error handling is comprehensive

---

**Happy Testing! 🎉**
