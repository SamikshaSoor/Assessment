# KhelKud Authentication Flow Diagrams

## 🔄 Complete Authentication Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    KhelKud Application                       │
│                                                               │
│  ┌───────────────────────────────────────────────────────┐  │
│  │              LOGIN SCREEN (Initial)                    │  │
│  │                                                         │  │
│  │  ┌─────────────────┐  ┌─────────────────┐            │  │
│  │  │  MEMBER LOGIN   │  │ EMPLOYEE LOGIN  │            │  │
│  │  │   (Selected)     │  │  (Unselected)   │            │  │
│  │  └─────────────────┘  └─────────────────┘            │  │
│  │                                                         │  │
│  │  Mobile + OTP Flow     Username + Password Flow       │  │
│  └───────────────────────────────────────────────────────┘  │
│                            │                                  │
│                    ┌───────┴────────┐                        │
│                    │   AUTHENTICATE  │                        │
│                    └───────┬────────┘                        │
│                            │                                  │
│              ┌─────────────┴─────────────┐                   │
│              │                           │                   │
│              ▼                           ▼                   │
│    ┌──────────────────┐       ┌──────────────────┐         │
│    │ MEMBER DASHBOARD │       │EMPLOYEE DASHBOARD│         │
│    │  (Home Screen)   │       │                  │         │
│    └──────────────────┘       └──────────────────┘         │
│              │                           │                   │
│              │                           │                   │
│    ┌─────────┴─────────┐      ┌─────────┴─────────┐        │
│    │  Member Features  │      │ Employee Features │        │
│    │  • Home           │      │ • Dashboard       │        │
│    │  • Sports         │      │ • Bookings        │        │
│    │  • Events         │      │ • Members         │        │
│    │  • Bookings       │      │ • Sports          │        │
│    │  • Profile        │      │ • Transactions    │        │
│    └───────────────────┘      │ • Plans           │        │
│                               │ • Profile         │        │
│                               └───────────────────┘        │
└─────────────────────────────────────────────────────────────┘
```

---

## 📱 Member Login Flow (Mobile + OTP)

```
┌─────────────────────────────────────────────────────────────┐
│                     MEMBER LOGIN FLOW                         │
└─────────────────────────────────────────────────────────────┘

Step 1: Select Member Tab
    │
    ▼
┌───────────────────────┐
│  Enter Mobile Number  │  ← User Input: 9876543210
│  (10-digit validation)│
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│   Click "Send OTP"    │
└───────────┬───────────┘
            │
            ▼
┌───────────────────────────────────┐
│  VALIDATION                       │
│  • Is 10 digits?                  │
│  • All numbers?                   │
│  • Exists in database?            │
└───────────┬───────────────────────┘
            │
    ┌───────┴────────┐
    │                │
    ▼                ▼
┌─────────┐    ┌─────────────┐
│ INVALID │    │   VALID     │
│  ERROR  │    │ Generate OTP│
└─────────┘    └──────┬──────┘
                      │
                      ▼
            ┌──────────────────┐
            │   Send OTP       │
            │   (Mock: 123456) │
            └────────┬─────────┘
                     │
                     ▼
            ┌──────────────────────┐
            │  Show OTP Input      │
            │  • 6 individual boxes│
            │  • Timer: 2:00       │
            │  • Resend (disabled) │
            └────────┬─────────────┘
                     │
                     ▼
            ┌──────────────────┐
            │  User Enters OTP │ ← 1 2 3 4 5 6
            └────────┬─────────┘
                     │
                     ▼
            ┌──────────────────────┐
            │  Verify OTP          │
            │  • Correct?          │
            │  • Not expired?      │
            └────────┬─────────────┘
                     │
            ┌────────┴────────┐
            │                 │
            ▼                 ▼
       ┌─────────┐      ┌──────────┐
       │ INVALID │      │  VALID   │
       │  ERROR  │      │  LOGIN   │
       └─────────┘      └────┬─────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Generate Token  │
                    │ Store Session   │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ SUCCESS TOAST   │
                    │ "Welcome back!" │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ MEMBER DASHBOARD│
                    │  (Home Screen)  │
                    └─────────────────┘
```

---

## 👔 Employee Login Flow (Username + Password)

```
┌─────────────────────────────────────────────────────────────┐
│                   EMPLOYEE LOGIN FLOW                         │
└─────────────────────────────────────────────────────────────┘

Step 1: Select Employee Tab
    │
    ▼
┌───────────────────────┐
│   Enter Username      │  ← User Input: rajesh.sharma
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│   Enter Password      │  ← User Input: emp@123
│   (with toggle)       │
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│ Click "Login to       │
│      Dashboard"       │
└───────────┬───────────┘
            │
            ▼
┌──────────────────────────────────┐
│  VALIDATION                      │
│  • Username not empty?           │
│  • Password not empty?           │
└───────────┬──────────────────────┘
            │
    ┌───────┴────────┐
    │                │
    ▼                ▼
┌─────────┐    ┌──────────────────┐
│ EMPTY   │    │  CREDENTIALS OK  │
│ ERROR   │    │  Verify with DB  │
└─────────┘    └────────┬─────────┘
                        │
                        ▼
               ┌────────────────────┐
               │  Check Credentials │
               │  • Username match? │
               │  • Password match? │
               │  • Status active?  │
               └────────┬───────────┘
                        │
               ┌────────┴────────┐
               │                 │
               ▼                 ▼
          ┌─────────┐      ┌──────────┐
          │ INVALID │      │  VALID   │
          │  ERROR  │      │  LOGIN   │
          └─────────┘      └────┬─────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │ Generate Token   │
                       │ Get Facility ID  │
                       │ Store Session    │
                       └────────┬─────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │  SUCCESS TOAST   │
                       │  "Welcome back!" │
                       └────────┬─────────┘
                                │
                                ▼
                       ┌──────────────────┐
                       │EMPLOYEE DASHBOARD│
                       └──────────────────┘
```

---

## 🚪 Logout Flow (Both User Types)

```
┌─────────────────────────────────────────────────────────────┐
│                      LOGOUT FLOW                              │
└─────────────────────────────────────────────────────────────┘

User in Dashboard (Member or Employee)
    │
    ▼
┌───────────────────────┐
│  Navigate to Profile  │
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│  Scroll to Bottom     │
└───────────┬───────────┘
            │
            ▼
┌───────────────────────┐
│  Click "Logout"       │
│  Button (Red)         │
└───────────┬───────────┘
            │
            ▼
┌────────────────────────────────────┐
│   CONFIRMATION DIALOG              │
│   ┌──────────────────────────┐    │
│   │  🚪 Logout Confirmation  │    │
│   │                          │    │
│   │  Are you sure you want   │    │
│   │  to logout?              │    │
│   │                          │    │
│   │  [Cancel] [Yes, Logout]  │    │
│   └──────────────────────────┘    │
└────────────────┬───────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
        ▼                 ▼
   ┌─────────┐      ┌────────────┐
   │ CANCEL  │      │  CONFIRM   │
   │ (Close) │      │            │
   └─────────┘      └─────┬──────┘
                          │
                          ▼
                 ┌────────────────────┐
                 │ CLEAR SESSION DATA │
                 │ • userType         │
                 │ • userData         │
                 │ • token            │
                 │ • isMember         │
                 │ • All selections   │
                 └─────────┬──────────┘
                           │
                           ▼
                 ┌─────────────────────┐
                 │ RESET STATE         │
                 │ • userType = 'guest'│
                 │ • userData = null   │
                 │ • Clear all vars    │
                 └─────────┬───────────┘
                           │
                           ▼
                 ┌─────────────────────┐
                 │  SUCCESS TOAST      │
                 │  "Logged out        │
                 │   successfully"     │
                 └─────────┬───────────┘
                           │
                           ▼
                 ┌─────────────────────┐
                 │  REDIRECT TO        │
                 │  LOGIN SCREEN       │
                 └─────────┬───────────┘
                           │
                           ▼
                 ┌─────────────────────┐
                 │ PREVENT BACK NAV    │
                 │ window.history.     │
                 │ pushState()         │
                 └─────────────────────┘
                           │
                           ▼
                 ┌─────────────────────┐
                 │   LOGIN SCREEN      │
                 │   (Fresh State)     │
                 └─────────────────────┘
```

---

## ⏱️ OTP Timer & Resend Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  OTP TIMER & RESEND FLOW                      │
└─────────────────────────────────────────────────────────────┘

OTP Sent
    │
    ▼
┌──────────────────────┐
│  Start Timer: 2:00   │  ← 120 seconds
│  Resend: DISABLED    │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│  Timer Counts Down   │
│  2:00 → 1:59 → 1:58  │
│  ... → 0:01 → 0:00   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────────────┐
│  Timer Reaches 0:00          │
│  Resend: ENABLED (Green)     │
└──────────┬───────────────────┘
           │
    ┌──────┴──────┐
    │             │
    ▼             ▼
┌─────────┐  ┌────────────────┐
│ WAIT    │  │ Click "Resend  │
│ (User   │  │     OTP"       │
│ action) │  └────────┬───────┘
└─────────┘           │
                      ▼
             ┌────────────────┐
             │ Generate New   │
             │ OTP (123456)   │
             └────────┬───────┘
                      │
                      ▼
             ┌────────────────┐
             │ Success Toast  │
             │ "OTP Resent"   │
             └────────┬───────┘
                      │
                      ▼
             ┌────────────────┐
             │ RESET          │
             │ • Timer: 2:00  │
             │ • OTP: Clear   │
             │ • Resend: OFF  │
             └────────────────┘
```

---

## 🔄 Change Mobile Number Flow

```
┌─────────────────────────────────────────────────────────────┐
│                  CHANGE MOBILE NUMBER FLOW                    │
└─────────────────────────────────────────────────────────────┘

OTP Screen Showing
    │
    ▼
┌──────────────────────┐
│ Click "Change Number"│
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ RESET TO INITIAL     │
│ • Mobile: Clear      │
│ • OTP: Clear         │
│ • Timer: Reset       │
│ • Show Mobile Input  │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Enter New Number     │
│ (e.g., 9876543211)   │
└──────────┬───────────┘
           │
           ▼
┌──────────────────────┐
│ Click "Send OTP"     │
│ (Starts fresh flow)  │
└──────────────────────┘
```

---

## 📊 Session Storage Structure

```
┌─────────────────────────────────────────────────────────────┐
│                   SESSION STORAGE DATA                        │
└─────────────────────────────────────────────────────────────┘

MEMBER SESSION:
┌─────────────────────────────────────────┐
│ sessionStorage                          │
│ ├─ userType: "member"                   │
│ ├─ token: "member_token_mem001_12345"   │
│ ├─ isMember: "true"                     │
│ └─ userData: {                          │
│     id: "mem001",                       │
│     name: "Gaurav Kumar",               │
│     mobile: "9876543210",               │
│     user_type: "member"                 │
│   }                                     │
└─────────────────────────────────────────┘

EMPLOYEE SESSION:
┌─────────────────────────────────────────┐
│ sessionStorage                          │
│ ├─ userType: "employee"                 │
│ ├─ token: "employee_token_emp001_12345" │
│ └─ userData: {                          │
│     id: "emp001",                       │
│     name: "Rajesh Sharma",              │
│     username: "rajesh.sharma",          │
│     facility_id: "facility_001",        │
│     facility_name: "Dharampeth",        │
│     user_type: "employee"               │
│   }                                     │
└─────────────────────────────────────────┘

AFTER LOGOUT:
┌─────────────────────────────────────────┐
│ sessionStorage                          │
│ (EMPTY - All keys removed)              │
└─────────────────────────────────────────┘
```

---

## 🎯 State Management Flow

```
┌──────────────────────────────────────────────��──────────────┐
│                    APP STATE MANAGEMENT                       │
└─────────────────────────────────────────────────────────────┘

Initial State:
┌──────────────────────┐
│ userType: 'guest'    │
│ userData: null       │
│ currentScreen: login │
└──────────────────────┘
           │
           ▼
    LOGIN SUCCESS
           │
           ▼
After Member Login:
┌──────────────────────┐
│ userType: 'member'   │
│ userData: {data}     │
│ currentScreen: home  │
│ isMember: true       │
└──────────────────────┘

After Employee Login:
┌──────────────────────┐
│ userType: 'employee' │
│ userData: {data}     │
│ currentScreen:       │
│   employee-dashboard │
└──────────────────────┘
           │
           ▼
     LOGOUT TRIGGERED
           │
           ▼
After Logout:
┌──────────────────────┐
│ userType: 'guest'    │
│ userData: null       │
│ currentScreen: login │
│ (All state reset)    │
└──────────────────────┘
```

---

**Visual Flow Diagrams**  
**Version:** 1.0.0  
**Last Updated:** December 4, 2024
