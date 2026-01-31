# KhelKud - Complete Functional Specification Document
**Sports Booking & Community Management Platform**

**Version:** 2.0  
**Date:** January 30, 2026  
**Document Type:** Complete Feature Specification  
**Platform:** Mobile Application (iOS/Android)

---

## 📋 Table of Contents

1. [Application Overview](#1-application-overview)
2. [User Roles & Access Control](#2-user-roles--access-control)
3. [User Application - Complete Features](#3-user-application---complete-features)
4. [Admin Application - Complete Features](#4-admin-application---complete-features)
5. [Data Models & Structures](#5-data-models--structures)
6. [Navigation & User Flows](#6-navigation--user-flows)
7. [Business Logic & Rules](#7-business-logic--rules)
8. [Technical Requirements](#8-technical-requirements)

---

## 1. Application Overview

### 1.1 Platform Purpose
KhelKud is a comprehensive sports facility booking and community management platform that enables:
- **Users** to book sports facilities, join community plays, and manage memberships
- **Admins** to manage facilities, bookings, users, and all platform operations with full CRUD permissions

### 1.2 Core Modules
1. **Sports Booking System** - Book sports facilities across multiple branches
2. **Community Plays** - Create and join community sports sessions (FREE, cost-splitting)
3. **Membership Management** - Annual/monthly memberships with benefits
4. **Branch Management** - Multiple location support
5. **Admin Management System** - Full CRUD operations for all entities
6. **Payment & Transaction Tracking** - Payment history for members
7. **Promotions & Updates** - Latest updates and promotional offers

### 1.3 Key Differentiators
- **Community-First Approach** - Community plays are completely FREE
- **Multi-Branch Support** - Dharampeth, Manish Nagar, Mankapur, Ayodhya Nagar
- **Membership Benefits** - Members get FREE facility bookings
- **QR Code System** - Check-in/attendance via QR codes
- **Comprehensive Admin Panel** - Full control over all operations

---

## 2. User Roles & Access Control

### 2.1 User Role
**Access Level:** Standard User
**Capabilities:**
- Browse sports and facilities
- Book sports facilities (FREE for members)
- Join/create community plays
- View bookings and history
- Purchase memberships
- View payment history
- Manage profile
- View latest updates

### 2.2 Admin Role
**Access Level:** Full System Administrator
**Capabilities:**
- All User capabilities PLUS:
- Full CRUD on Bookings
- Full CRUD on Users
- Full CRUD on Sports & Facilities
- Full CRUD on Membership Plans
- Full CRUD on Promotions
- Full CRUD on Employees
- Full CRUD on Roles & Permissions
- View all transactions
- QR code scanning for check-ins
- Dashboard analytics
- Search and filter all data

### 2.3 Authentication
- **Login Screen** - Email/Password based authentication
- **User Type Toggle** - Switch between User and Admin modes
- **Session Management** - Persistent login state

---

## 3. User Application - Complete Features

### 3.1 Home Screen
**Purpose:** Primary landing screen with personalized content

**Layout Sections:**
1. **Location Header**
   - Current location display (e.g., "Nagpur")
   - Location picker dropdown
   - Branch access button
   - Membership status indicator (Crown icon)

2. **Search Bar**
   - Global search for sports and branches
   - Filter icon for advanced filtering

3. **Category Pills** (Horizontal Scroll)
   - All
   - Outdoor
   - Indoor
   - Racquet
   - Ball Sports
   - Water
   - Each category has unique color coding

4. **Featured Banner**
   - New Year Special (50% OFF membership)
   - Dynamic promotional content
   - Call-to-action button

5. **Popular Sports** (Full-width cards)
   - Top 3 sports displayed
   - Each card shows:
     - Sport name and icon
     - Rating (stars)
     - Number of venues
     - Background gradient
     - Click to view facilities

6. **Community Plays Banner**
   - Promotional banner for community feature
   - "Join Community Plays - Find players & split costs"

7. **Community Plays Carousel**
   - Ongoing community plays
   - Each card shows:
     - Sport name and icon
     - Date
     - Branch location
     - Player count (e.g., "6/10")
     - Organizer name
     - Distance from user

8. **What's New Section**
   - Latest facility updates
   - New sports additions
   - Branch openings
   - Tournament announcements
   - Each item shows:
     - Icon
     - Title
     - Description
     - Time posted (e.g., "2 days ago")

**Actions:**
- Navigate to Sports listing
- Navigate to Branches
- Navigate to Membership purchase
- Navigate to Community section
- Navigate to Latest Updates
- Navigate to Payment History

**Data Displayed:**
- Real-time community plays
- Featured sports with ratings
- Latest facility updates
- Current promotions

---

### 3.2 Sports Screen
**Purpose:** Browse all available sports

**Features:**
1. **Header**
   - Back button
   - "All Sports" title
   - Filter button

2. **Search Bar**
   - Search sports by name
   - Real-time filtering

3. **Featured Sports** (Large cards)
   - Top 2 sports with prominent display
   - Featured badge
   - Rating and venue count
   - Full-width hero cards

4. **Category Pills**
   - Same categories as Home
   - Filter sports by category

5. **All Sports Grid**
   - Full list of available sports:
     - Badminton (Indoor, Racquet)
     - Football (Outdoor, Ball Sports)
     - Cricket (Outdoor, Ball Sports)
     - Tennis (Outdoor, Racquet)
     - Swimming (Indoor, Water)
     - Basketball (Indoor, Ball Sports)
     - Volleyball (Outdoor, Ball Sports)
     - Table Tennis (Indoor, Racquet)
     - Squash (Indoor, Racquet)
     - Baseball (Outdoor, Ball Sports)
     - Hockey (Outdoor, Ball Sports)
     - Gym (Indoor, Fitness)

**Each Sport Card Shows:**
- Sport name and icon
- Type (Indoor/Outdoor)
- Rating
- Number of venues
- Gradient background

**Actions:**
- Click any sport to view facilities
- Filter by category
- Search sports

---

### 3.3 Facility List Screen
**Purpose:** View all facilities for a selected sport

**Data Passed:**
- Selected sport name

**Features:**
1. **Header**
   - Back button
   - Sport name as title
   - Filter button

2. **Facility Cards**
   Each facility shows:
   - Facility image
   - Sport name
   - Branch/location name
   - Rating (stars)
   - Available time slots
   - Price (FREE for members)
   - Amenities icons
   - Distance from user

3. **Filter Options**
   - By branch
   - By time availability
   - By price
   - By rating

**Actions:**
- Click facility to view details
- Apply filters
- Navigate back to sports

---

### 3.4 Sport Detail Screen
**Purpose:** Detailed view of a specific facility

**Sections:**
1. **Hero Image**
   - Large facility image
   - Back button
   - Favorite/bookmark button

2. **Facility Information**
   - Sport name (large heading)
   - Branch name
   - Rating with review count
   - Address with map icon

3. **Time Slots Section**
   - Available time slots (grid view)
   - Each slot shows:
     - Time (e.g., "6:00 PM - 7:00 PM")
     - Availability status
     - Price (FREE for members)
   - Select time slot

4. **Amenities**
   - Changing rooms
   - Parking
   - Equipment rental
   - Shower facilities
   - Locker facilities

5. **Description**
   - Detailed facility description
   - Rules and regulations
   - Capacity information

6. **Reviews Section**
   - User reviews with ratings
   - Review text
   - Reviewer name and date

**Actions:**
- Select time slot
- Proceed to booking
- Add to favorites
- View on map
- Share facility

---

### 3.5 Booking Screen
**Purpose:** Create a new sports facility booking

**Data Passed:**
- Sport details
- Selected time slot
- Facility information

**Form Fields:**
1. **Booking Summary**
   - Sport name
   - Branch
   - Date picker (calendar view)
   - Selected time slot
   - Duration

2. **Player Details**
   - Number of players
   - Add friends option (search users)
   - Friend list display

3. **Additional Information**
   - Special requests (text area)
   - Equipment rental needs
   - Notes

4. **Pricing**
   - Base price
   - Member discount (100% for members)
   - Total amount: **FREE for members**

**Actions:**
- Select date
- Add/remove friends
- Proceed to checkout
- Cancel booking

**Validation:**
- Date must be future date
- Time slot must be available
- Maximum player limit per sport

---

### 3.6 Checkout Screen
**Purpose:** Confirm booking details

**Sections:**
1. **Booking Summary**
   - All booking details review
   - Date, time, sport, branch
   - Friends list
   - Total players

2. **Member Status**
   - Display if user is member
   - Show "FREE Booking" badge for members
   - Show pricing for non-members

3. **Terms & Conditions**
   - Checkbox to accept
   - Link to view full terms

**Actions:**
- Confirm booking
- Edit booking details
- Cancel and go back

**Post-Booking:**
- Generate booking ID
- Save to user's bookings
- Show confirmation message
- Navigate to booking detail

---

### 3.7 Bookings Screen
**Purpose:** View all user bookings (sports and community)

**Features:**
1. **Tab Navigation**
   - Sports Bookings tab
   - Community tab

2. **Sports Bookings Tab**
   Shows all facility bookings with filters:
   - **Upcoming Bookings**
     - Booking ID
     - Sport name and icon
     - Facility/branch
     - Date and time
     - Status badge (Upcoming, green)
     - Number of friends
     - Amount paid (FREE)
   
   - **Completed Bookings**
     - Same details as upcoming
     - Status badge (Completed, gray)
     - Option to rebook

3. **Community Tab**
   Shows community play participations:
   - **Hosting** (plays user created)
   - **Joined** (plays user joined)
   - Each shows:
     - Community play name
     - Sport icon
     - Facility
     - Date and time
     - Player count (e.g., "6/10")
     - Status badge
     - Organizer name

4. **Empty States**
   - "No Bookings Yet" message
   - Call-to-action buttons

**Actions:**
- Click booking to view details
- Filter by status
- Switch between tabs
- Navigate to create new booking

---

### 3.8 Booking Detail Screen
**Purpose:** View full details of a sports booking

**Data Passed:**
- Booking ID
- All booking information

**Sections:**
1. **Booking Header**
   - Booking ID (large, prominent)
   - Status badge
   - Sport icon and name

2. **Booking Information**
   - Sport name
   - Branch/facility name
   - Date (formatted)
   - Time slot
   - Duration
   - Court/field number

3. **Player Information**
   - Main booker details
   - Friends list with avatars
   - Total player count

4. **QR Code Section**
   - Large QR code for check-in
   - "Show this QR at facility" message
   - Booking ID below QR

5. **Payment Information**
   - Amount paid: FREE
   - Membership status
   - Payment method (if applicable)

6. **Actions Section**
   - Cancel booking button (if upcoming)
   - Reschedule button
   - Share booking
   - Contact support

**Business Rules:**
- Can only cancel upcoming bookings
- Cancellation may have time restrictions
- Cannot cancel within 2 hours of booking time

---

### 3.9 Community Screen
**Purpose:** Discover, create, and manage community plays

**Features:**
1. **Header**
   - Back button
   - "Community" title
   - Create button (+ icon)

2. **Search Bar**
   - Search by sport
   - Search by facility
   - Search by date

3. **Tab Navigation**
   - **Discover** - Browse all available plays
   - **Hosting (X)** - Plays you created
   - **Joined (X)** - Plays you joined
   - Count displayed in parentheses

4. **Discover Tab**
   Shows all open community plays:
   - Sport name and icon
   - Facility/branch
   - Date and time
   - Player slots (e.g., "6/10")
   - Status badge (Open/Full)
   - Organizer name
   - Distance from user
   - Progress bar showing filled slots
   - Note/description

5. **Hosting Tab**
   - Same card format
   - Shows only user-created plays
   - Additional options:
     - Edit play
     - Cancel play
     - View participants
     - Send notifications

6. **Joined Tab**
   - Same card format
   - Shows plays user has joined
   - Option to leave play

7. **Empty States**
   - Custom messages for each tab
   - Call-to-action buttons

**Actions:**
- Click play to view details
- Create new community play
- Join available plays
- Leave joined plays
- Edit hosted plays

**Key Points:**
- Community plays are **completely FREE**
- No payment fields
- Focus on cost-splitting among participants
- Players share facility booking cost

---

### 3.10 Community Detail Screen
**Purpose:** View full details and join a community play

**Data Passed:**
- Community play ID
- User role (hosting/joined/discover)

**Sections:**
1. **Hero Section**
   - Sport icon (large)
   - Sport name
   - Status badge
   - Player count progress

2. **Play Information**
   - Facility name and branch
   - Date (formatted)
   - Time slot
   - Duration
   - Skill level (if applicable)
   - Description/notes from organizer

3. **Organizer Section**
   - Organizer name
   - Organizer avatar
   - Contact button (for joined participants)

4. **Participants List**
   - All joined players
   - Player names and avatars
   - Join date
   - Total count display

5. **Cost Breakdown**
   - Facility cost
   - Cost per player
   - Your share
   - Payment method (split at facility)

6. **Location & Directions**
   - Branch address
   - Map view
   - Get directions button
   - Distance from user

7. **Action Buttons** (context-dependent)
   
   **For Discover:**
   - Join Play (primary button)
   - Share play
   
   **For Hosting:**
   - Edit Play
   - Cancel Play
   - Send Message to All
   - Share Play
   - View QR Code
   
   **For Joined:**
   - Leave Play
   - Share Play
   - View QR Code
   - Contact Organizer

**QR Code Section** (for hosting/joined)
- QR code for facility check-in
- Play ID
- Participant verification

**Business Rules:**
- Cannot join full plays
- Cannot leave play within 2 hours of start time
- Organizer cannot leave their own play
- Must cancel entire play if organizer wants out

---

### 3.11 Create Community Play Screen
**Purpose:** Create a new community sports session

**Form Sections:**
1. **Sport Selection**
   - Dropdown or grid to select sport
   - Icon display

2. **Facility Selection**
   - Select branch
   - Select sport facility
   - Shows available time slots

3. **Date & Time**
   - Date picker
   - Time slot selection
   - Duration (auto-calculated or selectable)

4. **Player Requirements**
   - Required number of players
   - Skill level (optional)
     - Beginner
     - Intermediate
     - Advanced
     - All levels

5. **Description**
   - Play description
   - Special notes
   - What to bring
   - Rules or preferences

6. **Cost Information** (informational only)
   - Estimated facility cost
   - Cost per player (after split)
   - Note: "Payment handled at facility"

7. **Privacy Settings**
   - Public (anyone can join)
   - Friends only
   - Invite only

**Actions:**
- Create play
- Save as draft
- Cancel

**Validation:**
- All required fields filled
- Date must be future
- Time slot must be available
- Minimum 2 players required

**Post-Creation:**
- Play ID generated
- Visible in Discover feed
- Creator added as first participant
- Navigate to play detail

---

### 3.12 Join Community Screen
**Purpose:** Confirm joining a community play

**Data Passed:**
- Community play details

**Sections:**
1. **Play Summary**
   - All play details review
   - Sport, date, time, location
   - Organizer info
   - Current participants

2. **Your Details**
   - Name (pre-filled from profile)
   - Phone number
   - Skill level (select)

3. **Cost Share**
   - Your share of facility cost
   - Payment method (at facility)
   - Note about splitting

4. **Terms**
   - Commitment to attend
   - Cancellation policy
   - Checkbox to accept

**Actions:**
- Confirm join
- Cancel

**Post-Join:**
- Added to participants list
- Play moves to "Joined" tab
- Organizer notified
- Navigate to play detail

---

### 3.13 Profile Screen
**Purpose:** User account and settings management

**Sections:**
1. **Profile Header**
   - User avatar
   - User name
   - Email
   - Phone number
   - Edit profile button

2. **Membership Status**
   - Current membership plan
   - Expiry date
   - Benefits summary
   - Renew/Upgrade button

3. **Statistics**
   - Total bookings made
   - Community plays joined
   - Community plays hosted
   - Favorite sports

4. **Preferences**
   - Favorite branch
   - Preferred sports
   - Notification settings

5. **Account Settings**
   - Personal information
   - Change password
   - Email preferences
   - Privacy settings

6. **Menu Options**
   - My Bookings
   - Payment History
   - Membership
   - Help & Support
   - About KhelKud
   - Terms & Conditions
   - Privacy Policy
   - Logout

**Actions:**
- Edit profile information
- Upload/change avatar
- Update preferences
- Navigate to sub-sections
- Logout

---

### 3.14 Membership Screen
**Purpose:** View and purchase membership plans

**Features:**
1. **Header**
   - "Membership Plans" title
   - Back button

2. **Current Membership** (if applicable)
   - Plan name
   - Status (Active/Expired)
   - Expiry date
   - Benefits being used

3. **Available Plans**
   Each plan card shows:
   - Plan name (e.g., "Annual Gold")
   - Price (e.g., "₹5,999/year")
   - Discount badge (if offer active)
   - Benefits list:
     - Unlimited facility bookings
     - FREE sports booking
     - Priority booking
     - Guest passes
     - Exclusive events access
     - Equipment discounts
   - Validity period
   - "Choose Plan" button

4. **Plan Comparison**
   - Table comparing all plans
   - Feature-by-feature comparison

5. **Benefits Section**
   - Detailed benefits explanation
   - Member testimonials
   - FAQs

**Available Plans:**
1. **Monthly Basic**
   - 1 month validity
   - Limited bookings
   - Standard pricing

2. **Monthly Premium**
   - 1 month validity
   - Unlimited bookings
   - Premium pricing

3. **Annual Gold** (Most Popular)
   - 12 months validity
   - Unlimited bookings
   - Best value
   - Guest passes included

4. **Annual Platinum**
   - 12 months validity
   - All premium benefits
   - Personal trainer access
   - Exclusive tournaments

**Actions:**
- Select plan
- Proceed to payment
- Compare plans
- View terms

**Payment Flow:**
- Shows mock payment screen
- In real app: integrate payment gateway
- Post-payment: activate membership

---

### 3.15 Payment History Screen
**Purpose:** View all payment transactions

**Features:**
1. **Header**
   - "Payment History" title
   - Back button
   - Filter button

2. **Summary Cards**
   - Total spent
   - Active memberships
   - Pending payments

3. **Transaction List**
   Each transaction shows:
   - Transaction ID
   - Date and time
   - Description (Membership, Booking, etc.)
   - Amount
   - Payment method
   - Status (Success/Pending/Failed)
   - Download receipt button

4. **Filters**
   - Date range
   - Transaction type
   - Status
   - Amount range

5. **Empty State**
   - "No transactions yet"
   - Explore facilities button

**Actions:**
- View transaction details
- Download receipt
- Apply filters
- Contact support for issues

---

### 3.16 Help & Support Screen
**Purpose:** User support and assistance

**Features:**
1. **FAQs Section**
   - Expandable FAQ items
   - Categories:
     - Booking related
     - Membership related
     - Community plays
     - Payments
     - Account

2. **Contact Options**
   - Call support (phone number)
   - Email support
   - WhatsApp chat
   - In-app chat (mock)

3. **Support Tickets** (if applicable)
   - View open tickets
   - Create new ticket

4. **Resources**
   - How to book guide
   - How to use community
   - Video tutorials
   - Terms & Conditions
   - Privacy Policy

**Actions:**
- Read FAQs
- Contact support
- Submit ticket
- Watch tutorials

---

### 3.17 Branches Screen
**Purpose:** View all KhelKud branches

**Features:**
1. **Header**
   - "Our Branches" title
   - Back button
   - Location filter

2. **Branch Cards**
   Each branch shows:
   - Branch name (e.g., "Dharampeth Branch")
   - Address
   - Distance from user
   - Contact number
   - Available sports (icon grid)
   - Operating hours
   - Rating
   - Images carousel

3. **Map View Toggle**
   - List view (default)
   - Map view showing all branches

4. **Branch Details**
   Click to expand:
   - Full address
   - Detailed sports list
   - Amenities
   - Parking info
   - Photos gallery
   - Reviews
   - Get directions

**Branches:**
1. **Dharampeth Branch**
   - Sports: Badminton, Cricket, Tennis, Swimming
   - Address: [Full address]
   - Hours: 6 AM - 11 PM

2. **Manish Nagar Branch**
   - Sports: Badminton, Football, Basketball
   - Address: [Full address]
   - Hours: 6 AM - 10 PM

3. **Mankapur Branch**
   - Sports: Cricket, Football, Gym
   - Address: [Full address]
   - Hours: 5 AM - 11 PM

4. **Ayodhya Nagar Branch**
   - Sports: Basketball, Tennis, Table Tennis
   - Address: [Full address]
   - Hours: 6 AM - 10 PM

**Actions:**
- View branch details
- Get directions
- Call branch
- View sports at branch
- Book at specific branch

---

### 3.18 Latest Updates Screen
**Purpose:** View all facility updates and news

**Features:**
1. **Header**
   - "What's New" title
   - Back button
   - Filter by type

2. **Update Types**
   - New Sports Added
   - Branch Openings
   - Tournaments
   - Facility Upgrades
   - Promotions
   - Announcements

3. **Update Cards**
   Each update shows:
   - Update icon
   - Title
   - Description
   - Branch (if applicable)
   - Date posted
   - Category badge
   - Images (if available)

4. **Categories Filter**
   - All Updates
   - New Sports
   - Events
   - Branch News
   - Promotions

**Actions:**
- Click to view full details
- Filter by category
- Share update
- Mark as read

---

### 3.19 Update Detail Screen
**Purpose:** Full details of a specific update

**Sections:**
1. **Hero Image** (if available)
2. **Update Title**
3. **Category Badge**
4. **Date Posted**
5. **Full Description**
6. **Related Information**
   - Affected branches
   - Applicable sports
   - Pricing changes
7. **Call-to-Action**
   - Book now
   - Learn more
   - Share

**Actions:**
- Share update
- Take action (book, explore, etc.)
- Navigate back

---

### 3.20 Filters Screen
**Purpose:** Advanced filtering for sports and facilities

**Filter Options:**
1. **Location**
   - Select branch(es)
   - Distance radius

2. **Sport Type**
   - Indoor
   - Outdoor
   - Water sports
   - Racquet sports
   - Ball sports

3. **Price Range**
   - Free (for members)
   - Price slider

4. **Availability**
   - Date range picker
   - Time slots

5. **Amenities**
   - Parking
   - Changing rooms
   - Equipment rental
   - Showers
   - Lockers

6. **Rating**
   - Minimum rating filter

**Actions:**
- Apply filters
- Reset all filters
- Save filter preset

---

### 3.21 Category Sports List Screen
**Purpose:** View sports filtered by category

**Data Passed:**
- Category name (Outdoor/Indoor/etc.)

**Features:**
- Similar to Sports Screen
- Pre-filtered by category
- Same card layout
- Category name in header

---

## 4. Admin Application - Complete Features

### 4.1 Admin Login Screen
**Purpose:** Authenticate admin users

**Features:**
1. **Login Form**
   - Email field
   - Password field (masked)
   - "Remember me" checkbox
   - Login button

2. **User Type Toggle**
   - Switch between User and Admin
   - Different color schemes

3. **Forgot Password**
   - Password recovery link

**Mock Credentials:**
- Email: admin@khelkud.com
- Password: admin123

**Actions:**
- Login as admin
- Switch to user mode
- Reset password

---

### 4.2 Admin Dashboard Screen
**Purpose:** Overview of all platform operations

**Sections:**
1. **Stats Overview** (Cards)
   - Total Bookings (count, trend)
   - Total Users (count, trend)
   - Active Memberships (count, trend)
   - Revenue This Month (amount, trend)
   - Facility Occupancy Rate
   - Community Plays Active

2. **Quick Stats Grid**
   - Today's bookings
   - This week's revenue
   - Pending approvals
   - Active users today

3. **Recent Activity Feed**
   Shows last 10 activities:
   - New bookings
   - New user registrations
   - Membership purchases
   - Cancellations
   - Community play creations
   - Each with:
     - Activity type icon
     - Description
     - User name
     - Timestamp
     - Action button

4. **Quick Actions**
   - Add Booking
   - Add User
   - Add Sport
   - View Transactions
   - Manage Facilities
   - View Reports

5. **Charts & Analytics**
   - Bookings trend (line chart)
   - Revenue by sport (pie chart)
   - Branch performance (bar chart)
   - Popular time slots (heat map)

6. **Alerts & Notifications**
   - Low facility availability
   - Membership expiring soon
   - Pending cancellations
   - System alerts

**Actions:**
- Navigate to any management section
- View detailed analytics
- Respond to alerts
- Quick create actions

---

### 4.3 Admin Bookings Screen
**Purpose:** Manage all sports facility bookings

**Features:**
1. **Header**
   - "Bookings Management" title
   - Add booking button (+)
   - QR scanner button

2. **Search & Filter**
   - Search by booking ID
   - Search by user name
   - Search by phone
   - Filter by:
     - Status (All, Upcoming, Completed, Cancelled)
     - Date range
     - Branch
     - Sport
     - Payment status

3. **Booking List**
   Each booking card shows:
   - Booking ID
   - User name and phone
   - Sport and facility
   - Branch
   - Date and time
   - Status badge
   - Number of players
   - Amount (FREE for members)
   - Action buttons (Edit, Cancel, Details)

4. **Status Categories**
   - **Upcoming** - Green badge
   - **Completed** - Gray badge
   - **Cancelled** - Red badge
   - **No Show** - Orange badge

5. **Bulk Actions**
   - Select multiple bookings
   - Bulk cancel
   - Bulk export

**Actions:**
- View booking details
- Edit booking
- Cancel booking
- Add new booking
- Scan QR code for check-in
- Export booking data

---

### 4.4 Admin Add Booking Screen
**Purpose:** Create booking for walk-in customers

**Features:**
1. **User Selection**
   - **Option 1: Existing Member**
     - Search by phone/email/name
     - Auto-fill user details
     - Show membership status
   
   - **Option 2: Guest Booking**
     - Manual entry of details
     - Name, phone, email
     - No membership benefits

2. **Booking Details**
   - Select sport
   - Select branch
   - Select facility
   - Select date (calendar)
   - Select time slot
   - Select duration

3. **Player Information**
   - Number of players
   - Add additional players

4. **Payment**
   - Show pricing
   - Apply membership discount
   - Payment method:
     - Cash
     - Card
     - UPI
     - Member account (FREE)
   - Amount collected

5. **Notes**
   - Special requests
   - Admin notes

**Actions:**
- Search member
- Create guest booking
- Confirm booking
- Process payment
- Print/share booking confirmation

**Validation:**
- Phone number format
- Slot availability check
- Membership verification

---

### 4.5 Admin Booking Detail Screen
**Purpose:** View and manage specific booking

**Sections:**
1. **Booking Header**
   - Booking ID (large)
   - Status badge
   - QR code display

2. **Customer Information**
   - Name
   - Phone number
   - Email
   - Membership status
   - Member ID (if applicable)

3. **Booking Details**
   - Sport name
   - Facility/court
   - Branch
   - Date
   - Time slot
   - Duration
   - Number of players

4. **Player List** (if multiple)
   - Names of all players
   - Friend bookings linked

5. **Payment Information**
   - Amount paid
   - Payment method
   - Transaction ID
   - Payment date
   - Receipt download

6. **Status History**
   - Created timestamp
   - Confirmed timestamp
   - Check-in timestamp (if completed)
   - Cancelled timestamp (if cancelled)
   - Modified timestamps

7. **Admin Actions**
   - Edit booking
   - Cancel booking
   - Reschedule
   - Mark as completed
   - Mark as no-show
   - Send confirmation email/SMS
   - Print booking

8. **Admin Notes**
   - Internal notes section
   - Add/edit notes

**Actions:**
- Edit any booking detail
- Cancel with reason
- Reschedule
- Update status
- Contact customer
- Print/download

---

### 4.6 Admin Users Screen
**Purpose:** Manage all platform users

**Features:**
1. **Header**
   - "Users Management" title
   - Add user button
   - Export users button

2. **Search & Filter**
   - Search by name/email/phone
   - Filter by:
     - Membership status (All, Active Members, Expired, Non-members)
     - Registration date
     - Activity status (Active, Inactive)
     - Branch preference

3. **User Statistics**
   - Total users count
   - Active members count
   - New users this month
   - Churn rate

4. **User List**
   Each user card shows:
   - User avatar
   - Full name
   - Email
   - Phone number
   - Membership status badge
   - Registration date
   - Last activity
   - Total bookings count
   - Action buttons (View, Edit, Delete)

5. **Membership Filters**
   - Active members (green)
   - Expired members (orange)
   - Never purchased (gray)

**Actions:**
- View user details
- Edit user
- Delete user (with confirmation)
- Add new user
- Export user data
- Send bulk notifications

---

### 4.7 Admin Add User Screen
**Purpose:** Manually create new user account

**Form Sections:**
1. **Personal Information**
   - First name
   - Last name
   - Email
   - Phone number
   - Date of birth (optional)
   - Gender (optional)

2. **Address**
   - Street address
   - City (default: Nagpur)
   - State
   - PIN code

3. **Preferences**
   - Preferred branch
   - Favorite sports (multi-select)
   - Communication preferences

4. **Membership** (optional)
   - Assign membership plan
   - Start date
   - Payment status

5. **Account Settings**
   - Set temporary password
   - Email verification status
   - Phone verification status

**Actions:**
- Save user
- Save and send welcome email
- Cancel

**Validation:**
- Email format and uniqueness
- Phone number format and uniqueness
- Required fields

---

### 4.8 Admin User Detail Screen
**Purpose:** Comprehensive view of user account

**Sections:**
1. **User Profile**
   - Avatar
   - Name
   - Contact details
   - Member since date
   - User ID

2. **Membership Details**
   - Current plan
   - Start and expiry dates
   - Benefits utilized
   - Renewal history
   - Upgrade/downgrade options

3. **Booking History**
   - All bookings list
   - Total bookings count
   - Favorite sports
   - Preferred branches
   - Booking frequency

4. **Community Activity**
   - Plays hosted count
   - Plays joined count
   - Community reputation/rating

5. **Payment History**
   - All transactions
   - Total spent
   - Payment methods used
   - Outstanding dues (if any)

6. **Activity Log**
   - Login history
   - Last activity
   - Device information
   - Location history

7. **Admin Actions**
   - Edit user details
   - Reset password
   - Suspend account
   - Delete account
   - Assign/modify membership
   - Send notification
   - View as user (impersonate)

**Actions:**
- Edit any user detail
- Manage membership
- View full history
- Contact user
- Account actions

---

### 4.9 Admin Sports Screen
**Purpose:** Manage all sports offerings

**Features:**
1. **Header**
   - "Sports Management" title
   - Add sport button

2. **Sports Grid**
   Each sport card shows:
   - Sport icon/image
   - Sport name
   - Category (Indoor/Outdoor)
   - Number of facilities
   - Active status
   - Action buttons (View, Edit, Availability, Delete)

3. **Sport Statistics**
   - Total sports offered
   - Most booked sport
   - Average bookings per sport

**Available Sports Management:**
- Badminton
- Football
- Cricket
- Tennis
- Swimming
- Basketball
- Volleyball
- Table Tennis
- Squash
- Baseball
- Hockey
- Gym

**Actions:**
- Add new sport
- Edit sport details
- Manage availability
- View sport analytics
- Delete sport (if no bookings)

---

### 4.10 Admin Add/Edit Sport Screen
**Purpose:** Create or modify sport configuration

**Form Sections:**
1. **Basic Information**
   - Sport name
   - Category (Indoor/Outdoor/Water)
   - Sub-category (Ball Sports/Racquet/etc.)
   - Icon/image upload

2. **Specifications**
   - Minimum players
   - Maximum players
   - Duration options (30min, 60min, 90min, etc.)
   - Equipment needed

3. **Pricing** (for non-members)
   - Base price per hour
   - Peak hour pricing
   - Weekend pricing
   - Group discounts

4. **Facility Requirements**
   - Court/field size
   - Equipment provided
   - Safety gear required

5. **Availability**
   - Operating hours
   - Days of week
   - Seasonal availability

**Actions:**
- Save sport
- Save and add facilities
- Cancel
- Preview

---

### 4.11 Admin Sport Detail Screen
**Purpose:** Comprehensive sport information

**Sections:**
1. **Sport Overview**
   - Name and icon
   - Category
   - Statistics (bookings, revenue)

2. **Facilities Offering This Sport**
   - List of all facilities
   - Branch-wise distribution
   - Availability status

3. **Booking Analytics**
   - Total bookings chart
   - Revenue chart
   - Popular time slots
   - Peak days

4. **Availability Calendar**
   - Monthly view
   - All branches
   - Time slot matrix

**Actions:**
- Edit sport
- Manage availability
- View detailed analytics
- Export data

---

### 4.12 Admin Sport Availability Screen
**Purpose:** Manage time slots and availability

**Features:**
1. **Branch Selection**
   - Select branch to manage

2. **Calendar View**
   - Month/week/day view
   - Color-coded availability

3. **Time Slot Grid**
   - Each slot shows:
     - Time range
     - Status (Available/Booked/Blocked)
     - Court/facility number
     - Booking ID (if booked)

4. **Bulk Actions**
   - Block multiple slots
   - Unblock slots
   - Set recurring availability
   - Holiday closures

5. **Slot Configuration**
   - Slot duration
   - Buffer time between slots
   - Maximum bookings per slot

**Actions:**
- Block/unblock slots
- View bookings in slot
- Set recurring patterns
- Save changes

---

### 4.13 Admin Facilities Screen
**Purpose:** Manage all sports facilities across branches

**Features:**
1. **Header**
   - "Facilities Management" title
   - Add facility button

2. **Filter Options**
   - Filter by branch
   - Filter by sport
   - Filter by status

3. **Facility Cards**
   Each facility shows:
   - Facility image
   - Facility name
   - Sport type
   - Branch location
   - Capacity
   - Status (Active/Under Maintenance)
   - Current occupancy
   - Rating
   - Action buttons (View, Edit, Delete)

4. **Facility Statistics**
   - Total facilities
   - Utilization rate
   - Revenue by facility

**Actions:**
- Add new facility
- Edit facility
- View facility details
- Manage availability
- Delete facility
- Export facility data

---

### 4.14 Admin Add/Edit Facility Screen
**Purpose:** Create or modify facility

**Form Sections:**
1. **Basic Information**
   - Facility name
   - Branch location
   - Sport type (dropdown)
   - Facility type (Court, Field, Pool, etc.)
   - Capacity (number of players)

2. **Location**
   - Floor/area in branch
   - Facility number

3. **Images**
   - Upload facility photos
   - Multiple image support
   - Main display image selection

4. **Amenities**
   - Checkboxes:
     - Changing rooms
     - Showers
     - Lockers
     - Equipment rental
     - Seating for spectators
     - Parking nearby
     - First aid
     - Drinking water

5. **Specifications**
   - Dimensions
   - Surface type
   - Lighting type
   - Climate control (if applicable)

6. **Pricing**
   - Standard hourly rate
   - Peak hour rate
   - Weekend rate
   - Member pricing (FREE)

7. **Availability**
   - Operating hours
   - Days available
   - Maintenance schedule

8. **Rules & Guidelines**
   - Facility rules text
   - Booking policies
   - Cancellation terms

**Actions:**
- Save facility
- Save and add another
- Cancel
- Preview

---

### 4.15 Admin Facility Detail Screen
**Purpose:** Complete facility information and analytics

**Sections:**
1. **Facility Profile**
   - Image gallery
   - Name and details
   - Branch and location
   - Sport type
   - Status

2. **Capacity & Utilization**
   - Maximum capacity
   - Current utilization rate
   - Peak usage times
   - Idle periods

3. **Booking Statistics**
   - Total bookings
   - Revenue generated
   - Average booking duration
   - Repeat booking rate

4. **Availability Calendar**
   - Current week/month view
   - Booked vs available slots

5. **Maintenance History**
   - Scheduled maintenance
   - Last maintenance date
   - Issues reported
   - Resolution status

6. **Reviews & Ratings**
   - Average rating
   - User reviews
   - Common feedback

**Actions:**
- Edit facility
- Manage availability
- Schedule maintenance
- View bookings
- Export data

---

### 4.16 Admin Transactions Screen
**Purpose:** View and manage all financial transactions

**Features:**
1. **Header**
   - "Transactions" title
   - Export button
   - Date range filter

2. **Financial Summary**
   - Total revenue (today/week/month/year)
   - Pending payments
   - Refunds issued
   - Net revenue

3. **Transaction List**
   Each transaction shows:
   - Transaction ID
   - Date and time
   - User name
   - Transaction type:
     - Membership Purchase
     - Booking Payment (if applicable)
     - Refund
     - Credit adjustment
   - Amount
   - Payment method
   - Status (Success/Pending/Failed/Refunded)
   - Action buttons (View, Refund, Download Receipt)

4. **Filter Options**
   - Date range
   - Transaction type
   - Status
   - Payment method
   - Amount range
   - Branch

5. **Payment Methods**
   - Cash
   - Card
   - UPI
   - Net Banking
   - Wallet

**Actions:**
- View transaction details
- Process refund
- Download receipt
- Export data
- Filter and search

---

### 4.17 Admin Transaction Detail Screen
**Purpose:** Complete transaction information

**Sections:**
1. **Transaction Header**
   - Transaction ID
   - Status badge
   - Amount (large display)

2. **Transaction Information**
   - Date and time
   - Type
   - Description
   - User details
   - Related booking/membership ID

3. **Payment Details**
   - Payment method
   - Payment gateway reference
   - Card details (masked)
   - UPI ID (if applicable)

4. **Breakdown**
   - Base amount
   - Tax/GST
   - Discount applied
   - Final amount

5. **Status Timeline**
   - Initiated
   - Processing
   - Success/Failed
   - Refunded (if applicable)

6. **Related Information**
   - Linked booking details
   - Membership details
   - Invoice number

**Actions:**
- Download receipt
- Download invoice
- Process refund
- Send receipt email
- Print

---

### 4.18 Admin Membership Plans Screen
**Purpose:** Manage all membership plans

**Features:**
1. **Header**
   - "Membership Plans" title
   - Add plan button

2. **Active Plans Grid**
   Each plan card shows:
   - Plan name
   - Price
   - Validity period
   - Active subscribers count
   - Revenue from plan
   - Benefits summary
   - Status (Active/Inactive)
   - Action buttons (View, Edit, Deactivate)

3. **Plan Statistics**
   - Total active plans
   - Total subscribers
   - Revenue from memberships
   - Most popular plan

**Default Plans:**
1. Monthly Basic
2. Monthly Premium
3. Annual Gold
4. Annual Platinum

**Actions:**
- Add new plan
- Edit plan
- Activate/deactivate plan
- View subscribers
- Clone plan

---

### 4.19 Admin Add/Edit Membership Plan Screen
**Purpose:** Create or modify membership plans

**Form Sections:**
1. **Plan Information**
   - Plan name
   - Display name
   - Description
   - Plan type (Monthly/Annual)

2. **Pricing**
   - Base price
   - Discounted price (if offer)
   - Validity period (days)
   - Renewal price

3. **Benefits** (Checkboxes)
   - Unlimited facility bookings
   - Priority booking
   - Guest passes (number)
   - Equipment rental discount
   - Exclusive events access
   - Personal trainer sessions
   - Diet consultation
   - Merchandise discounts

4. **Limitations** (if any)
   - Bookings per month
   - Advance booking days
   - Cancellation policy

5. **Visibility**
   - Active/Inactive
   - Featured plan toggle
   - Display order

6. **Terms & Conditions**
   - Plan-specific terms
   - Cancellation policy
   - Refund policy

**Actions:**
- Save plan
- Save and activate
- Preview
- Cancel

---

### 4.20 Admin Membership Plan Detail Screen
**Purpose:** Plan analytics and management

**Sections:**
1. **Plan Overview**
   - Plan name and price
   - Active status
   - Benefits list

2. **Subscriber Statistics**
   - Total subscribers (current)
   - New subscribers this month
   - Renewals this month
   - Cancellations
   - Churn rate

3. **Revenue Analytics**
   - Total revenue
   - Monthly recurring revenue
   - Average revenue per user
   - Revenue trend chart

4. **Subscriber List**
   - All active subscribers
   - Expiry dates
   - Renewal likelihood

5. **Performance Metrics**
   - Conversion rate
   - Retention rate
   - Popular among demographics

**Actions:**
- Edit plan
- View all subscribers
- Deactivate plan
- Create offer
- Export data

---

### 4.21 Admin Promotions Screen
**Purpose:** Manage promotional offers and campaigns

**Features:**
1. **Header**
   - "Promotions" title
   - Create promotion button

2. **Active Promotions**
   Each promotion card shows:
   - Promotion name
   - Discount percentage/amount
   - Validity period
   - Usage count
   - Status (Active/Scheduled/Expired)
   - Target audience
   - Action buttons (View, Edit, Duplicate, Delete)

3. **Promotion Categories**
   - Membership offers
   - First-time user discounts
   - Seasonal offers
   - Referral bonuses
   - Festival specials

4. **Statistics**
   - Total active promotions
   - Total redemptions
   - Revenue impact

**Actions:**
- Create promotion
- Edit promotion
- Activate/deactivate
- View analytics
- Duplicate promotion

---

### 4.22 Admin Add/Edit Promotion Screen
**Purpose:** Create promotional campaigns

**Form Sections:**
1. **Promotion Details**
   - Promotion name
   - Description
   - Promotion code (auto-generated or custom)
   - Category/type

2. **Discount Configuration**
   - Discount type:
     - Percentage off
     - Fixed amount off
     - Free benefit
   - Discount value
   - Maximum discount cap

3. **Validity**
   - Start date and time
   - End date and time
   - Usage limit (total)
   - Usage limit per user

4. **Target Audience**
   - All users
   - New users only
   - Existing members
   - Specific user segment

5. **Applicable On**
   - Membership plans (select plans)
   - Bookings (select sports)
   - All services

6. **Terms & Conditions**
   - Minimum purchase amount
   - Specific branches
   - Blackout dates
   - Terms text

**Actions:**
- Save promotion
- Save and activate
- Schedule
- Cancel

---

### 4.23 Admin Promotion Detail Screen
**Purpose:** Promotion performance tracking

**Sections:**
1. **Promotion Overview**
   - Name and code
   - Discount details
   - Validity period
   - Status

2. **Usage Statistics**
   - Total redemptions
   - Unique users
   - Revenue with discount
   - Revenue without discount
   - Discount amount given
   - ROI calculation

3. **Usage Timeline**
   - Daily redemption chart
   - Peak usage times

4. **User List**
   - Users who used promotion
   - Usage date
   - Discount applied
   - Order value

**Actions:**
- Edit promotion
- Extend validity
- Pause promotion
- Duplicate
- Export data

---

### 4.24 Admin Employees Screen
**Purpose:** Manage staff and employees

**Features:**
1. **Header**
   - "Employees" title
   - Add employee button

2. **Employee List**
   Each employee card shows:
   - Photo
   - Name
   - Employee ID
   - Role/Position
   - Branch assigned
   - Phone number
   - Email
   - Status (Active/Inactive)
   - Action buttons (View, Edit, Delete)

3. **Filter Options**
   - By role
   - By branch
   - By status

4. **Employee Roles:**
   - Branch Manager
   - Sports Coordinator
   - Front Desk Staff
   - Maintenance Staff
   - Trainer
   - Security

**Actions:**
- Add employee
- Edit employee
- View details
- Deactivate
- Delete

---

### 4.25 Admin Add/Edit Employee Screen
**Purpose:** Employee management

**Form Sections:**
1. **Personal Information**
   - First name
   - Last name
   - Employee ID (auto-generated)
   - Date of birth
   - Gender
   - Photo upload

2. **Contact Details**
   - Phone number
   - Email
   - Emergency contact
   - Address

3. **Employment Details**
   - Role/Position (dropdown)
   - Branch assigned
   - Department
   - Joining date
   - Employment type (Full-time/Part-time/Contract)
   - Shift timing

4. **Access & Permissions**
   - Login credentials
   - Role-based permissions
   - System access level

5. **Salary & Benefits**
   - Salary amount
   - Payment frequency
   - Benefits assigned

**Actions:**
- Save employee
- Generate credentials
- Cancel

---

### 4.26 Admin Employee Detail Screen
**Purpose:** Employee information and performance

**Sections:**
1. **Employee Profile**
   - Photo and basic details
   - Contact information
   - Role and branch

2. **Performance Metrics**
   - Bookings processed
   - Customer satisfaction
   - Attendance record
   - Tasks completed

3. **Work Schedule**
   - Current shift
   - Weekly schedule
   - Leave balance

4. **Activity Log**
   - Login history
   - Actions performed
   - Bookings handled

**Actions:**
- Edit employee
- Change role
- Assign tasks
- View reports

---

### 4.27 Admin Roles Screen
**Purpose:** Manage system roles and permissions

**Features:**
1. **Header**
   - "Roles & Permissions" title
   - Create role button

2. **Roles List**
   Each role shows:
   - Role name
   - Description
   - Number of users
   - Permission count
   - Action buttons (View, Edit, Delete)

**Default Roles:**
- Super Admin
- Branch Manager
- Front Desk
- Sports Coordinator
- Trainer

**Actions:**
- Create new role
- Edit role
- View permissions
- Delete role

---

### 4.28 Admin Add/Edit Role Screen
**Purpose:** Configure role permissions

**Form Sections:**
1. **Role Information**
   - Role name
   - Display name
   - Description

2. **Permissions Matrix**
   
   **Bookings:**
   - View bookings
   - Create bookings
   - Edit bookings
   - Cancel bookings
   - Delete bookings
   
   **Users:**
   - View users
   - Create users
   - Edit users
   - Delete users
   
   **Sports & Facilities:**
   - View sports
   - Add sports
   - Edit sports
   - Delete sports
   - Manage availability
   
   **Transactions:**
   - View transactions
   - Process payments
   - Issue refunds
   
   **Memberships:**
   - View plans
   - Edit plans
   - Assign memberships
   
   **Reports:**
   - View reports
   - Export data
   
   **Settings:**
   - System settings
   - Branch settings

3. **Access Restrictions**
   - Branch-specific access
   - Time-based access

**Actions:**
- Save role
- Save and assign users
- Cancel

---

### 4.29 Admin Role Detail Screen
**Purpose:** Role permissions and users

**Sections:**
1. **Role Overview**
   - Role name
   - Permissions count
   - Users with this role

2. **Permissions List**
   - All granted permissions
   - Grouped by module

3. **Users with Role**
   - List of all users/employees
   - Assign/remove options

**Actions:**
- Edit role
- View permissions
- Manage users

---

### 4.30 Admin QR Scanner Screen
**Purpose:** Scan user QR codes for check-in

**Features:**
1. **Camera View**
   - Full screen camera
   - QR code scanning overlay
   - Scan guidelines

2. **Scan Result**
   - Booking details display
   - User information
   - Facility details
   - Time slot

3. **Verification**
   - Mark as checked-in
   - Verify booking validity
   - Check membership status

4. **Manual Entry**
   - Enter booking ID manually
   - Search by phone number

**Actions:**
- Scan QR code
- Mark check-in
- Manual search
- Cancel

---

### 4.31 Admin Profile Screen
**Purpose:** Admin account settings

**Sections:**
1. **Admin Profile**
   - Name and photo
   - Email
   - Role
   - Employee ID

2. **Account Settings**
   - Change password
   - Email preferences
   - Notification settings

3. **Activity Log**
   - Recent actions
   - Login history

4. **System Settings** (if super admin)
   - Branch settings
   - System configurations
   - Backup & restore

**Actions:**
- Edit profile
- Change password
- Logout

---

### 4.32 Admin Bottom Navigation
**Menu Items:**
1. **Dashboard** (Home icon)
   - Navigate to Admin Dashboard

2. **Bookings** (Calendar icon)
   - Navigate to Bookings Management

3. **Users** (Users icon)
   - Navigate to Users Management

4. **More** (Grid icon)
   - Opens menu with:
     - Sports
     - Facilities
     - Transactions
     - Memberships
     - Promotions
     - Employees
     - Roles
     - Profile

---

## 5. Data Models & Structures

### 5.1 User Model
```typescript
interface User {
  id: string;                    // Unique user ID
  firstName: string;
  lastName: string;
  email: string;                 // Unique
  phone: string;                 // Unique
  avatar?: string;               // Profile photo URL
  dateOfBirth?: Date;
  gender?: 'Male' | 'Female' | 'Other';
  address: {
    street: string;
    city: string;
    state: string;
    pinCode: string;
  };
  preferences: {
    favoriteBranch?: string;
    favoriteSports: string[];
    notifications: {
      email: boolean;
      sms: boolean;
      push: boolean;
    };
  };
  membership?: {
    planId: string;
    planName: string;
    startDate: Date;
    expiryDate: Date;
    status: 'Active' | 'Expired';
  };
  registrationDate: Date;
  lastActivity: Date;
  isActive: boolean;
  role: 'user' | 'admin';
  stats: {
    totalBookings: number;
    communityPlaysJoined: number;
    communityPlaysHosted: number;
  };
}
```

### 5.2 Booking Model
```typescript
interface Booking {
  id: string;                    // Format: BK-XXXXXX
  userId: string;
  userDetails: {
    name: string;
    phone: string;
    email: string;
    isMember: boolean;
  };
  sport: {
    id: string;
    name: string;
    icon: string;
  };
  facility: {
    id: string;
    name: string;
    branch: string;
    courtNumber?: string;
  };
  dateTime: {
    date: Date;
    startTime: string;           // "18:00"
    endTime: string;             // "19:00"
    duration: number;            // in minutes
  };
  players: {
    count: number;
    friendsAdded: string[];      // Array of user IDs
  };
  payment: {
    amount: number;
    status: 'Free' | 'Paid' | 'Pending';
    method?: 'Cash' | 'Card' | 'UPI' | 'Member';
    transactionId?: string;
  };
  status: 'Upcoming' | 'Completed' | 'Cancelled' | 'NoShow';
  qrCode: string;                // QR code data
  specialRequests?: string;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
  createdBy: string;             // user or admin ID
  statusHistory: {
    status: string;
    timestamp: Date;
    updatedBy: string;
  }[];
}
```

### 5.3 Community Play Model
```typescript
interface CommunityPlay {
  id: string;                    // Format: CP-XXX
  sport: {
    id: string;
    name: string;
    icon: string;
  };
  facility: {
    id: string;
    name: string;
    branch: string;
  };
  dateTime: {
    date: Date;
    startTime: string;
    endTime: string;
    duration: number;
  };
  players: {
    required: number;
    joined: number;
    list: {
      userId: string;
      userName: string;
      avatar?: string;
      joinedAt: Date;
      skillLevel?: string;
    }[];
  };
  organizer: {
    userId: string;
    userName: string;
    avatar?: string;
  };
  details: {
    description: string;
    skillLevel: 'Beginner' | 'Intermediate' | 'Advanced' | 'All';
    rules?: string;
  };
  cost: {
    facilityCost: number;
    perPlayer: number;
    paymentNote: string;         // "Split at facility"
  };
  status: 'Open' | 'Full' | 'Completed' | 'Cancelled';
  privacy: 'Public' | 'FriendsOnly' | 'InviteOnly';
  qrCode: string;
  createdAt: Date;
  updatedAt: Date;
}
```

### 5.4 Sport Model
```typescript
interface Sport {
  id: string;
  name: string;
  icon: string;                  // Emoji or image URL
  category: 'Indoor' | 'Outdoor' | 'Water';
  subCategory: 'Ball Sports' | 'Racquet' | 'Fitness' | 'Other';
  specifications: {
    minPlayers: number;
    maxPlayers: number;
    durationOptions: number[];   // [30, 60, 90]
    equipmentProvided: string[];
  };
  pricing: {
    baseRate: number;            // Per hour
    peakRate?: number;
    weekendRate?: number;
    memberRate: number;          // 0 for FREE
  };
  rating: number;                // 0-5
  totalVenues: number;
  totalBookings: number;
  isActive: boolean;
}
```

### 5.5 Facility Model
```typescript
interface Facility {
  id: string;
  name: string;
  branch: {
    id: string;
    name: string;
    address: string;
  };
  sport: {
    id: string;
    name: string;
  };
  type: 'Court' | 'Field' | 'Pool' | 'Studio' | 'Hall';
  capacity: number;
  images: string[];
  amenities: {
    changingRooms: boolean;
    showers: boolean;
    lockers: boolean;
    equipmentRental: boolean;
    parking: boolean;
    spectatorSeating: boolean;
    firstAid: boolean;
  };
  specifications: {
    dimensions?: string;
    surface?: string;
    lighting?: string;
    climateControl?: boolean;
  };
  availability: {
    operatingHours: {
      start: string;
      end: string;
    };
    daysAvailable: string[];     // ['Mon', 'Tue', ...]
    maintenanceSchedule?: Date[];
  };
  pricing: {
    standard: number;
    peak: number;
    weekend: number;
    member: number;              // 0 for FREE
  };
  rating: number;
  reviews: Review[];
  status: 'Active' | 'UnderMaintenance' | 'Inactive';
  utilization: {
    currentOccupancy: number;
    averageUtilization: number;
  };
}
```

### 5.6 Branch Model
```typescript
interface Branch {
  id: string;
  name: string;
  address: {
    street: string;
    area: string;
    city: string;
    state: string;
    pinCode: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  contact: {
    phone: string;
    email: string;
    whatsapp?: string;
  };
  operatingHours: {
    weekday: { start: string; end: string };
    weekend: { start: string; end: string };
  };
  sports: string[];              // Array of sport IDs
  facilities: string[];          // Array of facility IDs
  amenities: string[];
  images: string[];
  manager: {
    name: string;
    phone: string;
    email: string;
  };
  rating: number;
  isActive: boolean;
}
```

### 5.7 Membership Plan Model
```typescript
interface MembershipPlan {
  id: string;
  name: string;
  displayName: string;
  description: string;
  type: 'Monthly' | 'Annual';
  pricing: {
    basePrice: number;
    discountedPrice?: number;
    renewalPrice?: number;
  };
  validity: {
    days: number;
    months: number;
  };
  benefits: {
    unlimitedBookings: boolean;
    priorityBooking: boolean;
    guestPasses: number;
    equipmentDiscount: number;   // Percentage
    exclusiveEvents: boolean;
    trainerSessions?: number;
    dietConsultation: boolean;
  };
  limitations?: {
    bookingsPerMonth?: number;
    advanceBookingDays?: number;
  };
  terms: string;
  isFeatured: boolean;
  isActive: boolean;
  displayOrder: number;
  subscribers: {
    current: number;
    total: number;
  };
  revenue: {
    total: number;
    monthly: number;
  };
}
```

### 5.8 Transaction Model
```typescript
interface Transaction {
  id: string;                    // Format: TXN-XXXXXX
  userId: string;
  userDetails: {
    name: string;
    email: string;
    phone: string;
  };
  type: 'MembershipPurchase' | 'BookingPayment' | 'Refund' | 'Credit';
  description: string;
  amount: {
    base: number;
    tax: number;
    discount: number;
    final: number;
  };
  payment: {
    method: 'Cash' | 'Card' | 'UPI' | 'NetBanking' | 'Wallet';
    gateway?: string;
    gatewayTxnId?: string;
    cardDetails?: {
      last4: string;
      type: string;
    };
  };
  status: 'Success' | 'Pending' | 'Failed' | 'Refunded';
  relatedTo?: {
    type: 'Booking' | 'Membership';
    id: string;
  };
  invoice: {
    number: string;
    url?: string;
  };
  timeline: {
    initiated: Date;
    completed?: Date;
    failed?: Date;
    refunded?: Date;
  };
  createdAt: Date;
  createdBy: string;
}
```

### 5.9 Promotion Model
```typescript
interface Promotion {
  id: string;
  name: string;
  code: string;                  // Unique promo code
  description: string;
  category: string;
  discount: {
    type: 'Percentage' | 'FixedAmount' | 'FreeBenefit';
    value: number;
    maxDiscount?: number;
  };
  validity: {
    startDate: Date;
    endDate: Date;
  };
  usage: {
    totalLimit: number;
    perUserLimit: number;
    currentUsage: number;
  };
  target: {
    audience: 'All' | 'NewUsers' | 'ExistingMembers' | 'Segment';
    segment?: string;
  };
  applicableOn: {
    memberships: string[];       // Plan IDs
    sports: string[];            // Sport IDs
  };
  terms: {
    minPurchase?: number;
    branches?: string[];
    blackoutDates?: Date[];
    termsText: string;
  };
  status: 'Active' | 'Scheduled' | 'Expired' | 'Paused';
  analytics: {
    redemptions: number;
    revenue: number;
    discountGiven: number;
  };
  createdAt: Date;
  createdBy: string;
}
```

### 5.10 Employee Model
```typescript
interface Employee {
  id: string;
  employeeId: string;            // Format: EMP-XXX
  personalInfo: {
    firstName: string;
    lastName: string;
    photo?: string;
    dateOfBirth: Date;
    gender: string;
  };
  contact: {
    phone: string;
    email: string;
    emergencyContact: {
      name: string;
      phone: string;
      relation: string;
    };
    address: {
      street: string;
      city: string;
      state: string;
      pinCode: string;
    };
  };
  employment: {
    role: string;
    roleId: string;
    department: string;
    branch: string;
    joiningDate: Date;
    type: 'FullTime' | 'PartTime' | 'Contract';
    shift: string;
  };
  access: {
    email: string;
    permissions: string[];
    accessLevel: number;
  };
  salary: {
    amount: number;
    frequency: 'Monthly' | 'Biweekly';
  };
  performance: {
    bookingsProcessed: number;
    satisfaction: number;
    attendance: number;
  };
  status: 'Active' | 'Inactive' | 'OnLeave';
  createdAt: Date;
}
```

### 5.11 Update/News Model
```typescript
interface Update {
  id: string;
  type: 'NewSport' | 'BranchOpening' | 'Tournament' | 'Upgrade' | 'Promotion' | 'Announcement';
  title: string;
  description: string;
  icon: string;
  images?: string[];
  branch?: string;
  sport?: string;
  date: Date;
  category: string;
  isImportant: boolean;
  callToAction?: {
    text: string;
    link: string;
  };
}
```

---

## 6. Navigation & User Flows

### 6.1 User Navigation Structure

```
Login Screen
    ↓
Home Screen
    ├── Sports Screen
    │   └── Sport Detail (Facilities)
    │       └── Booking Screen
    │           └── Checkout Screen
    │               └── Booking Detail Screen
    ├── Community Screen
    │   ├── Community Detail Screen
    │   │   └── Join Community Screen
    │   └── Create Community Play Screen
    ├── Bookings Screen
    │   └── Booking Detail Screen
    ├── Profile Screen
    │   ├── Membership Screen
    │   ├── Payment History Screen
    │   └── Help & Support Screen
    ├── Branches Screen
    ├── Latest Updates Screen
    │   └── Update Detail Screen
    └── Filters Screen
```

### 6.2 Admin Navigation Structure

```
Admin Login
    ↓
Admin Dashboard
    ├── Admin Bookings Screen
    │   ├── Admin Add Booking Screen
    │   │   ├── Member Search Screen
    │   │   └── Guest Info Screen
    │   ├── Admin Edit Booking Screen
    │   ├── Admin Booking Detail Screen
    │   └── QR Scanner Screen
    ├── Admin Users Screen
    │   ├── Admin Add User Screen
    │   ├── Admin Edit User Screen
    │   └── Admin User Detail Screen
    ├── Admin Sports Screen
    │   ├── Admin Add Sport Screen
    │   ├── Admin Edit Sport Screen
    │   ├── Admin Sport Detail Screen
    │   └── Admin Sport Availability Screen
    ├── Admin Facilities Screen
    │   ├── Admin Add Facility Screen
    │   ├── Admin Edit Facility Screen
    │   └── Admin Facility Detail Screen
    ├── Admin Transactions Screen
    │   └── Admin Transaction Detail Screen
    ├── Admin Membership Plans Screen
    │   ├── Admin Add Plan Screen
    │   ├── Admin Edit Plan Screen
    │   └── Admin Plan Detail Screen
    ├── Admin Promotions Screen
    │   ├── Admin Add Promotion Screen
    │   ├── Admin Edit Promotion Screen
    │   └── Admin Promotion Detail Screen
    ├── Admin Employees Screen
    │   ├── Admin Add Employee Screen
    │   ├── Admin Edit Employee Screen
    │   └── Admin Employee Detail Screen
    ├── Admin Roles Screen
    │   ├── Admin Add Role Screen
    │   ├── Admin Edit Role Screen
    │   └── Admin Role Detail Screen
    └── Admin Profile Screen
```

### 6.3 Key User Journeys

#### Journey 1: Book a Sports Facility
1. User logs in
2. Views Home Screen
3. Clicks on a sport (e.g., Badminton)
4. Views list of badminton facilities
5. Selects a facility
6. Views facility details, ratings, amenities
7. Selects date and time slot
8. Adds friends (optional)
9. Proceeds to checkout
10. Reviews booking details
11. Confirms booking (FREE for members)
12. Receives booking confirmation with QR code
13. Views booking in "My Bookings"

#### Journey 2: Join a Community Play
1. User navigates to Community tab
2. Views "Discover" tab with available plays
3. Browses community plays
4. Selects an interesting play
5. Views play details, organizer, participants
6. Clicks "Join Play"
7. Confirms participation
8. Play moves to "Joined" tab
9. Receives play confirmation with details
10. Can view QR code for check-in

#### Journey 3: Create a Community Play
1. User navigates to Community Screen
2. Clicks "Create" button (+)
3. Selects sport
4. Selects facility and branch
5. Chooses date and time
6. Sets required number of players
7. Adds description and notes
8. Sets skill level preference
9. Creates the play
10. Play appears in "Hosting" tab
11. Receives notifications when others join

#### Journey 4: Purchase Membership
1. User views Home Screen
2. Sees membership promotion banner
3. Clicks to view membership plans
4. Compares different plans
5. Selects "Annual Gold" plan
6. Reviews plan benefits
7. Proceeds to payment
8. Completes payment (mock)
9. Membership activated
10. Profile shows active membership
11. Now gets FREE bookings

#### Journey 5: Admin Creates a Booking
1. Admin logs in
2. Views Dashboard
3. Navigates to Bookings Management
4. Clicks "Add Booking"
5. Searches for member by phone
6. Member details auto-fill
7. Selects sport and facility
8. Chooses date and time
9. Confirms booking
10. Booking created with QR code
11. Can print/share confirmation

---

## 7. Business Logic & Rules

### 7.1 Membership Rules
1. **FREE Bookings**
   - Members get 100% FREE sports facility bookings
   - No limit on number of bookings
   - Priority access to time slots

2. **Validity**
   - Memberships auto-expire after validity period
   - Grace period of 7 days for renewal
   - No pro-rata refunds

3. **Benefits**
   - Active from purchase date
   - Guest passes can be shared
   - Cannot be transferred to others

### 7.2 Booking Rules
1. **Time Restrictions**
   - Cannot book past dates
   - Maximum 30 days advance booking
   - Minimum 2 hours before slot for booking

2. **Cancellation**
   - Free cancellation until 2 hours before
   - No cancellation within 2 hours
   - Auto-cancel if no-show

3. **Slot Allocation**
   - One slot per user per time period
   - Maximum capacity enforced
   - Buffer time between slots (15 min)

### 7.3 Community Play Rules
1. **Creation**
   - Minimum 2 players required
   - Must be future date/time
   - Creator automatically joins

2. **Joining**
   - Cannot join full plays
   - Can join until 2 hours before
   - Auto-remove if no-show

3. **Cancellation**
   - Creator can cancel anytime
   - Participants can leave until 2 hours before
   - If creator cancels, all participants notified

4. **Cost Splitting**
   - All costs shown are estimates
   - Payment handled at facility
   - Equal split among participants

### 7.4 Payment Rules
1. **Member Bookings**
   - Always FREE
   - No payment processing needed
   - Track as zero-value transaction

2. **Non-Member Bookings**
   - Standard pricing applies
   - Payment required before confirmation
   - Multiple payment methods supported

3. **Refunds**
   - Processed within 7 business days
   - Return to original payment method
   - Admin can process manually

### 7.5 Admin Permissions
1. **Full CRUD**
   - Create, Read, Update, Delete all entities
   - No restrictions on data access
   - Audit log maintained

2. **Role-Based**
   - Different admins can have different roles
   - Permissions assigned per role
   - Branch-specific access possible

---

## 8. Technical Requirements

### 8.1 Platform
- Mobile-first application
- iOS and Android support
- Responsive design (402×874px mockup)
- Offline capability for viewing bookings

### 8.2 Technology Stack Suggestions
- **Frontend**: React Native / Flutter / React (for web view)
- **Backend**: Node.js / Python / Java
- **Database**: MongoDB / PostgreSQL
- **Authentication**: JWT / OAuth
- **Payment Gateway**: Razorpay / Stripe / PayU
- **Maps**: Google Maps API
- **QR Code**: QR code generation library
- **Push Notifications**: Firebase Cloud Messaging
- **Image Storage**: AWS S3 / Cloudinary

### 8.3 Key Features
1. **Real-time Updates**
   - Live availability updates
   - Instant booking confirmations
   - Real-time community play updates

2. **Search & Filter**
   - Fast search across all entities
   - Multiple filter combinations
   - Sort options (price, rating, distance)

3. **Notifications**
   - Booking reminders
   - Community play updates
   - Membership expiry alerts
   - Promotional offers

4. **Analytics**
   - Admin dashboard analytics
   - Revenue reports
   - Utilization reports
   - User behavior tracking

5. **Security**
   - Secure authentication
   - Data encryption
   - Role-based access control
   - Audit logging

### 8.4 Performance Requirements
- App load time: < 2 seconds
- Search results: < 1 second
- Booking confirmation: < 3 seconds
- Support for 10,000+ concurrent users
- 99.9% uptime

### 8.5 Integration Points
- Payment gateways
- SMS gateway for OTP
- Email service (SendGrid / AWS SES)
- Google Maps
- Analytics (Google Analytics / Mixpanel)
- Customer support chat (Intercom / Zendesk)

---

## 9. Additional Features & Enhancements

### 9.1 Future Enhancements
1. **Social Features**
   - User profiles with activity feed
   - Friend connections
   - Leaderboards
   - Achievements/badges

2. **Advanced Booking**
   - Recurring bookings
   - Group bookings with invites
   - Waitlist for full slots
   - Preferred coach selection

3. **Community Features**
   - Community chat
   - Play reviews and ratings
   - Player reputation system
   - Teams and leagues

4. **Content**
   - Blog/articles
   - Video tutorials
   - Fitness tips
   - Tournament live scores

5. **Gamification**
   - Points and rewards
   - Referral bonuses
   - Streak tracking
   - Challenges

---

## 10. Screens Checklist

### User Screens (22 screens)
- [x] Login Screen
- [x] Home Screen
- [x] Sports Screen
- [x] Category Sports List Screen
- [x] Facility List Screen
- [x] Sport Detail Screen
- [x] Booking Screen
- [x] Checkout Screen
- [x] Bookings Screen
- [x] Booking Detail Screen
- [x] Community Screen
- [x] Community Detail Screen
- [x] Create Community Play Screen
- [x] Join Community Screen
- [x] Profile Screen
- [x] Membership Screen
- [x] Payment History Screen
- [x] Help & Support Screen
- [x] Branches Screen
- [x] Latest Updates Screen
- [x] Update Detail Screen
- [x] Filters Screen

### Admin Screens (42+ screens)
- [x] Admin Dashboard Screen
- [x] Admin Bookings Screen
- [x] Admin Add Booking Screen
- [x] Admin Edit Booking Screen
- [x] Admin Booking Detail Screen
- [x] Admin Create Booking Screen
- [x] Admin Guest Booking Info Screen
- [x] Admin Member Booking Search Screen
- [x] Admin QR Scanner Screen
- [x] Admin Users Screen
- [x] Admin Add User Screen
- [x] Admin Edit User Screen
- [x] Admin User Detail Screen
- [x] Admin Sports Screen
- [x] Admin Add Sport Screen
- [x] Admin Edit Sport Screen
- [x] Admin Sport Detail Screen
- [x] Admin Sport Availability Screen
- [x] Admin Facilities Screen
- [x] Admin Add Facility Screen
- [x] Admin Edit Facility Screen
- [x] Admin Facility Detail Screen
- [x] Admin Transactions Screen
- [x] Admin Transaction Detail Screen
- [x] Admin Membership Plans Screen
- [x] Admin Add Membership Plan Screen
- [x] Admin Edit Membership Plan Screen
- [x] Admin Membership Plan Detail Screen
- [x] Admin Promotions Screen
- [x] Admin Add Promotion Screen
- [x] Admin Edit Promotion Screen
- [x] Admin Promotion Detail Screen
- [x] Admin Employees Screen
- [x] Admin Add Employee Screen
- [x] Admin Edit Employee Screen
- [x] Admin Employee Detail Screen
- [x] Admin Roles Screen
- [x] Admin Add Role Screen
- [x] Admin Edit Role Screen
- [x] Admin Role Detail Screen
- [x] Admin Profile Screen
- [x] Admin Events Screens (Legacy - can be removed)

**Total: 64+ screens**

---

## 11. Summary

### 11.1 Core Value Propositions
1. **For Users:**
   - FREE facility bookings with membership
   - Easy sports facility discovery
   - Community play organization (cost-splitting)
   - Multi-branch access
   - Convenient booking management

2. **For Admins:**
   - Complete operational control
   - Full CRUD on all entities
   - Real-time analytics
   - Efficient booking management
   - User and revenue tracking

### 11.2 Unique Features
- Community plays are completely FREE (no payment integration for community)
- Members get 100% FREE facility bookings
- Multi-branch sports facility network
- QR code-based check-ins
- Comprehensive admin panel with full permissions

### 11.3 Success Metrics
- User registrations
- Active memberships
- Booking conversion rate
- Facility utilization rate
- Community play participation
- Revenue per user
- Customer satisfaction (ratings)

---

## Document End

**This document contains the complete functional specification for replicating the KhelKud application. Every module, every screen, every data structure, and every user flow has been documented in detail.**

**Use this as a blueprint to create an exact replica with different UI design while maintaining 100% functional parity.**

---

**Prepared by:** KhelKud Development Team  
**For:** Complete Application Replication  
**Document Status:** Final and Complete
