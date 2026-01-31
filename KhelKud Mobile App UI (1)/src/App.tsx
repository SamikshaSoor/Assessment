import { useState } from 'react';
import HomeScreen from './components/screens/HomeScreen';
import SportsScreen from './components/screens/SportsScreen';
import CategorySportsListScreen from './components/screens/CategorySportsListScreen';
import FacilityListScreen from './components/screens/FacilityListScreen';
import SportDetailScreen from './components/screens/SportDetailScreen';
import BookingScreen from './components/screens/BookingScreen';
import CheckoutScreen from './components/screens/CheckoutScreen';
import BookingsScreen from './components/screens/BookingsScreen';
import BookingDetailScreen from './components/screens/BookingDetailScreen';
import EventsScreen from './components/screens/EventsScreen';
import EventDetailScreen from './components/screens/EventDetailScreen';
import EventRegistrationScreen from './components/screens/EventRegistrationScreen';
import RegisteredEventDetailScreen from './components/screens/RegisteredEventDetailScreen';
import MatchDetailScreen from './components/screens/MatchDetailScreen';
import TeamDetailScreen from './components/screens/TeamDetailScreen';
import PlayerDetailScreen from './components/screens/PlayerDetailScreen';
import GroupDetailScreen from './components/screens/GroupDetailScreen';
import ProfileScreen from './components/screens/ProfileScreen';
import MembershipScreen from './components/screens/MembershipScreen';
import PaymentHistoryScreen from './components/screens/PaymentHistoryScreen';
import HelpSupportScreen from './components/screens/HelpSupportScreen';
import FiltersScreen from './components/screens/FiltersScreen';
import LatestUpdatesScreen from './components/screens/LatestUpdatesScreen';
import UpdateDetailScreen from './components/screens/UpdateDetailScreen';
import BranchesScreen from './components/screens/BranchesScreen';
import BottomNav from './components/BottomNav';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

// Admin screens (previously Employee screens)
import LoginScreen from './components/screens/LoginScreen';
import AdminDashboardScreen from './components/screens/AdminDashboardScreen';
import AdminBookingsScreen from './components/screens/AdminBookingsScreen';
import AdminAddBookingScreen from './components/screens/AdminAddBookingScreen';
import AdminBookingDetailScreen from './components/screens/AdminBookingDetailScreen';
import AdminUsersScreen from './components/screens/AdminUsersScreen';
import AdminAddUserScreen from './components/screens/AdminAddUserScreen';
import AdminUserDetailScreen from './components/screens/AdminUserDetailScreen';
import AdminSportsScreen from './components/screens/AdminSportsScreen';
import AdminSportAvailabilityScreen from './components/screens/AdminSportAvailabilityScreen';
import AdminTransactionsScreen from './components/screens/AdminTransactionsScreen';
import AdminTransactionDetailScreen from './components/screens/AdminTransactionDetailScreen';
import AdminMembershipPlansScreen from './components/screens/AdminMembershipPlansScreen';
import AdminProfileScreen from './components/screens/AdminProfileScreen';
import AdminFacilitiesScreen from './components/screens/AdminFacilitiesScreen';
import AdminPromotionsScreen from './components/screens/AdminPromotionsScreen';
import AdminEmployeesScreen from './components/screens/AdminEmployeesScreen';
import AdminRolesScreen from './components/screens/AdminRolesScreen';
import AdminCreateBookingScreen from './components/screens/AdminCreateBookingScreen';
import AdminAddSportScreen from './components/screens/AdminAddSportScreen';
import AdminAddFacilityScreen from './components/screens/AdminAddFacilityScreen';
import AdminAddMembershipPlanScreen from './components/screens/AdminAddMembershipPlanScreen';
import AdminAddPromotionScreen from './components/screens/AdminAddPromotionScreen';
import AdminAddEmployeeScreen from './components/screens/AdminAddEmployeeScreen';
import AdminAddRoleScreen from './components/screens/AdminAddRoleScreen';
import AdminSportDetailScreen from './components/screens/AdminSportDetailScreen';
import AdminFacilityDetailScreen from './components/screens/AdminFacilityDetailScreen';
import AdminMembershipPlanDetailScreen from './components/screens/AdminMembershipPlanDetailScreen';
import AdminPromotionDetailScreen from './components/screens/AdminPromotionDetailScreen';
import AdminEmployeeDetailScreen from './components/screens/AdminEmployeeDetailScreen';
import AdminRoleDetailScreen from './components/screens/AdminRoleDetailScreen';
import AdminBottomNav from './components/AdminBottomNav';
import AdminEditUserScreen from './components/screens/AdminEditUserScreen';
import AdminEditSportScreen from './components/screens/AdminEditSportScreen';
import AdminEditFacilityScreen from './components/screens/AdminEditFacilityScreen';
import AdminEditMembershipPlanScreen from './components/screens/AdminEditMembershipPlanScreen';
import AdminEditPromotionScreen from './components/screens/AdminEditPromotionScreen';
import AdminEditEmployeeScreen from './components/screens/AdminEditEmployeeScreen';
import AdminEditRoleScreen from './components/screens/AdminEditRoleScreen';
import AdminEditBookingScreen from './components/screens/AdminEditBookingScreen';
import AdminMemberBookingSearchScreen from './components/screens/AdminMemberBookingSearchScreen';
import AdminGuestBookingInfoScreen from './components/screens/AdminGuestBookingInfoScreen';
import AdminEventsScreen from './components/screens/AdminEventsScreen';
import AdminAddEventScreen from './components/screens/AdminAddEventScreen';
import AdminEventDetailScreen from './components/screens/AdminEventDetailScreen';
import AdminEventRegistrationsScreen from './components/screens/AdminEventRegistrationsScreen';
import AdminEventMatchesScreen from './components/screens/AdminEventMatchesScreen';
import AdminMatchDetailScreen from './components/screens/AdminMatchDetailScreen';
import AdminQRScannerScreen from './components/screens/AdminQRScannerScreen';
import AdminEventLodgingScreen from './components/screens/AdminEventLodgingScreen';
import AdminEventTransportScreen from './components/screens/AdminEventTransportScreen';
import AdminAddRegistrationScreen from './components/screens/AdminAddRegistrationScreen';
import AdminEventGroupsScreen from './components/screens/AdminEventGroupsScreen';
import AdminCreateGroupScreen from './components/screens/AdminCreateGroupScreen';
import AdminScheduleMatchScreen from './components/screens/AdminScheduleMatchScreen';
import CommunityScreen from './components/screens/CommunityScreen';
import CommunityDetailScreen from './components/screens/CommunityDetailScreen';
import CreateCommunityPlayScreen from './components/screens/CreateCommunityPlayScreen';
import JoinCommunityScreen from './components/screens/JoinCommunityScreen';

export default function App() {
  // Auth state
  const [userType, setUserType] = useState<'guest' | 'user' | 'admin'>('guest');
  const [userData, setUserData] = useState<any>(null);
  
  const [currentScreen, setCurrentScreen] = useState('login');
  const [previousScreen, setPreviousScreen] = useState('login');
  const [isUser, setIsUser] = useState(true);
  const [selectedSport, setSelectedSport] = useState<any>(null);
  const [selectedFacility, setSelectedFacility] = useState<any>(null);
  const [selectedEvent, setSelectedEvent] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedBooking, setSelectedBooking] = useState<any>(null);
  const [selectedUpdate, setSelectedUpdate] = useState<any>(null);
  const [filterType, setFilterType] = useState<'sports' | 'facilities' | 'events'>('sports');
  
  // Event viewing state
  const [selectedMatch, setSelectedMatch] = useState<any>(null);
  const [selectedTeam, setSelectedTeam] = useState<any>(null);
  const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
  const [selectedGroup, setSelectedGroup] = useState<any>(null);
  
  // Admin-specific state
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  
  // Community state
  const [selectedCommunityPlay, setSelectedCommunityPlay] = useState<any>(null);
  const [communityUserRole, setCommunityUserRole] = useState<'discover' | 'hosting' | 'joined'>('discover');

  const handleLogin = (type: 'user' | 'admin', data: any) => {
    setUserType(type);
    setUserData(data);
    
    // Store in session storage for persistence
    sessionStorage.setItem('userType', type);
    sessionStorage.setItem('userData', JSON.stringify(data));
    sessionStorage.setItem('token', data.token);
    
    if (type === 'user') {
      setIsUser(data.isUser);
      sessionStorage.setItem('isUser', data.isUser.toString());
    }
  };

  const handleLogout = () => {
    // Clear all session data
    sessionStorage.removeItem('userType');
    sessionStorage.removeItem('userData');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('isUser');
    
    // Reset state
    setUserType('guest');
    setUserData(null);
    setIsUser(false);
    setCurrentScreen('login');
    setPreviousScreen('login');
    
    // Clear all selections
    setSelectedSport(null);
    setSelectedFacility(null);
    setSelectedEvent(null);
    setSelectedBooking(null);
    setSelectedUpdate(null);
    setSelectedUser(null);
    setSelectedTransaction(null);
    
    // Show logout success message
    toast.success('You have been logged out successfully');
    
    // Prevent browser back navigation
    window.history.pushState(null, '', window.location.href);
  };

  const navigate = (screen: string, data?: any) => {
    if (screen === 'back') {
      setCurrentScreen(previousScreen);
    } else {
      setPreviousScreen(currentScreen);
      setCurrentScreen(screen);
      if (data?.sport) setSelectedSport(data.sport);
      if (data?.facility) setSelectedFacility(data.facility);
      if (data?.event) setSelectedEvent(data.event);
      if (data?.category) setSelectedCategory(data.category);
      if (data?.booking) setSelectedBooking(data.booking);
      if (data?.update) setSelectedUpdate(data.update);
      if (data?.filterType) setFilterType(data.filterType);
      if (data?.user) setSelectedUser(data.user);
      if (data?.transaction) setSelectedTransaction(data.transaction);
      if (data?.match) setSelectedMatch(data.match);
      if (data?.matchId) setSelectedMatch({ ...selectedMatch, id: data.matchId });
      if (data?.team) setSelectedTeam(data.team);
      if (data?.teamId) setSelectedTeam({ ...selectedTeam, id: data.teamId });
      if (data?.player) setSelectedPlayer(data.player);
      if (data?.playerId) setSelectedPlayer({ ...selectedPlayer, id: data.playerId });
      if (data?.group) setSelectedGroup(data.group);
      if (data?.groupId) setSelectedGroup({ ...selectedGroup, id: data.groupId });
      if (data?.play) setSelectedCommunityPlay(data.play);
      if (data?.role) setCommunityUserRole(data.role);
      if (data?.userRole) setCommunityUserRole(data.userRole);
    }
  };

  const renderScreen = () => {
    // Login screen
    if (currentScreen === 'login') {
      return <LoginScreen navigate={navigate} onLogin={handleLogin} />;
    }

    // Admin screens (previously Employee screens)
    if (userType === 'admin') {
      switch (currentScreen) {
        case 'admin-dashboard':
          return <AdminDashboardScreen navigate={navigate} adminData={userData} />;
        case 'admin-bookings':
          return <AdminBookingsScreen navigate={navigate} />;
        case 'admin-add-booking':
          return <AdminAddBookingScreen navigate={navigate} />;
        case 'admin-booking-detail':
          return <AdminBookingDetailScreen navigate={navigate} booking={selectedBooking} />;
        case 'admin-users':
          return <AdminUsersScreen navigate={navigate} />;
        case 'admin-add-user':
          return <AdminAddUserScreen navigate={navigate} />;
        case 'admin-user-detail':
          return <AdminUserDetailScreen navigate={navigate} user={selectedUser} />;
        case 'admin-sports':
          return <AdminSportsScreen navigate={navigate} />;
        case 'admin-sport-availability':
          return <AdminSportAvailabilityScreen navigate={navigate} sport={selectedSport} />;
        case 'admin-transactions':
          return <AdminTransactionsScreen navigate={navigate} />;
        case 'admin-transaction-detail':
          return <AdminTransactionDetailScreen navigate={navigate} transaction={selectedTransaction} />;
        case 'admin-membership-plans':
          return <AdminMembershipPlansScreen navigate={navigate} />;
        case 'admin-profile':
          return <AdminProfileScreen navigate={navigate} adminData={userData} onLogout={handleLogout} />;
        case 'admin-facilities':
          return <AdminFacilitiesScreen navigate={navigate} />;
        case 'admin-promotions':
          return <AdminPromotionsScreen navigate={navigate} />;
        case 'admin-employees':
          return <AdminEmployeesScreen navigate={navigate} />;
        case 'admin-roles':
          return <AdminRolesScreen navigate={navigate} />;
        case 'admin-create-booking':
          return <AdminCreateBookingScreen navigate={navigate} />;
        case 'admin-add-sport':
          return <AdminAddSportScreen navigate={navigate} />;
        case 'admin-add-facility':
          return <AdminAddFacilityScreen navigate={navigate} />;
        case 'admin-add-membership-plan':
          return <AdminAddMembershipPlanScreen navigate={navigate} />;
        case 'admin-add-promotion':
          return <AdminAddPromotionScreen navigate={navigate} />;
        case 'admin-add-employee':
          return <AdminAddEmployeeScreen navigate={navigate} />;
        case 'admin-add-role':
          return <AdminAddRoleScreen navigate={navigate} />;
        case 'admin-sport-detail':
          return <AdminSportDetailScreen navigate={navigate} sport={selectedSport} />;
        case 'admin-facility-detail':
          return <AdminFacilityDetailScreen navigate={navigate} facility={selectedFacility} />;
        case 'admin-membership-plan-detail':
          return <AdminMembershipPlanDetailScreen navigate={navigate} membershipPlan={selectedUpdate} />;
        case 'admin-promotion-detail':
          return <AdminPromotionDetailScreen navigate={navigate} promotion={selectedUpdate} />;
        case 'admin-employee-detail':
          return <AdminEmployeeDetailScreen navigate={navigate} employee={selectedUser} />;
        case 'admin-role-detail':
          return <AdminRoleDetailScreen navigate={navigate} role={selectedUser} />;
        case 'admin-edit-user':
          return <AdminEditUserScreen navigate={navigate} user={selectedUser} />;
        case 'admin-edit-sport':
          return <AdminEditSportScreen navigate={navigate} sport={selectedSport} />;
        case 'admin-edit-facility':
          return <AdminEditFacilityScreen navigate={navigate} facility={selectedFacility} />;
        case 'admin-edit-membership-plan':
          return <AdminEditMembershipPlanScreen navigate={navigate} membershipPlan={selectedUpdate} />;
        case 'admin-edit-promotion':
          return <AdminEditPromotionScreen navigate={navigate} promotion={selectedUpdate} />;
        case 'admin-edit-employee':
          return <AdminEditEmployeeScreen navigate={navigate} employee={selectedUser} />;
        case 'admin-edit-role':
          return <AdminEditRoleScreen navigate={navigate} role={selectedUser} />;
        case 'admin-edit-booking':
          return <AdminEditBookingScreen navigate={navigate} booking={selectedBooking} />;
        case 'admin-member-booking-search':
          return <AdminMemberBookingSearchScreen navigate={navigate} />;
        case 'admin-guest-booking-info':
          return <AdminGuestBookingInfoScreen navigate={navigate} />;
        case 'admin-events':
          return <AdminEventsScreen navigate={navigate} />;
        case 'admin-add-event':
          return <AdminAddEventScreen navigate={navigate} />;
        case 'admin-event-detail':
          return <AdminEventDetailScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-event-registrations':
          return <AdminEventRegistrationsScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-event-matches':
          return <AdminEventMatchesScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-match-detail':
          return <AdminMatchDetailScreen navigate={navigate} match={selectedMatch} event={selectedEvent} />;
        case 'admin-qr-scanner':
          return <AdminQRScannerScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-event-lodging':
          return <AdminEventLodgingScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-event-transport':
          return <AdminEventTransportScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-add-registration':
          return <AdminAddRegistrationScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-event-groups':
          return <AdminEventGroupsScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-create-group':
          return <AdminCreateGroupScreen navigate={navigate} event={selectedEvent} />;
        case 'admin-schedule-match':
          return <AdminScheduleMatchScreen navigate={navigate} event={selectedEvent} />;
        default:
          return <AdminDashboardScreen navigate={navigate} adminData={userData} />;
      }
    }

    // User/Guest screens (previously Member/Guest screens)
    switch (currentScreen) {
      case 'home':
        return <HomeScreen navigate={navigate} isUser={isUser} />;
      case 'branches':
        return <BranchesScreen navigate={navigate} />;
      case 'sports':
        return <SportsScreen navigate={navigate} />;
      case 'category-sports':
        return <CategorySportsListScreen navigate={navigate} category={selectedCategory} />;
      case 'facilities':
        return <FacilityListScreen navigate={navigate} sport={selectedSport} />;
      case 'sport-detail':
        return <SportDetailScreen navigate={navigate} sport={selectedSport} facility={selectedFacility} isUser={isUser} />;
      case 'booking':
        return <BookingScreen navigate={navigate} sport={selectedSport} facility={selectedFacility} isUser={isUser} />;
      case 'checkout':
        return <CheckoutScreen navigate={navigate} isUser={isUser} />;
      case 'bookings':
        return <BookingsScreen navigate={navigate} />;
      case 'booking-detail':
        return <BookingDetailScreen navigate={navigate} booking={selectedBooking} />;
      case 'events':
        return <EventsScreen navigate={navigate} />;
      case 'event-detail':
        return <EventDetailScreen navigate={navigate} event={selectedEvent} />;
      case 'event-registration':
        return <EventRegistrationScreen navigate={navigate} event={selectedEvent} />;
      case 'registered-event-detail':
        return <RegisteredEventDetailScreen navigate={navigate} event={selectedEvent} />;
      case 'match-detail':
        return <MatchDetailScreen navigate={navigate} matchId={selectedMatch?.id || ''} match={selectedMatch} />;
      case 'team-detail':
        return <TeamDetailScreen navigate={navigate} teamId={selectedTeam?.id || ''} team={selectedTeam} />;
      case 'player-detail':
        return <PlayerDetailScreen navigate={navigate} playerId={selectedPlayer?.id || ''} player={selectedPlayer} />;
      case 'group-detail':
        return <GroupDetailScreen navigate={navigate} groupId={selectedGroup?.id || ''} group={selectedGroup} />;
      case 'profile':
        return <ProfileScreen navigate={navigate} isUser={isUser} setIsUser={setIsUser} onLogout={handleLogout} />;
      case 'membership':
        return <MembershipScreen navigate={navigate} setIsUser={setIsUser} />;
      case 'payment-history':
        return <PaymentHistoryScreen navigate={navigate} isUser={isUser} />;
      case 'help':
        return <HelpSupportScreen navigate={navigate} />;
      case 'filters':
        return <FiltersScreen navigate={navigate} filterType={filterType} />;
      case 'latest-updates':
        return <LatestUpdatesScreen navigate={navigate} />;
      case 'update-detail':
        return <UpdateDetailScreen navigate={navigate} update={selectedUpdate} />;
      case 'community':
        return <CommunityScreen navigate={navigate} />;
      case 'community-detail':
        return <CommunityDetailScreen navigate={navigate} play={selectedCommunityPlay} userRole={communityUserRole} />;
      case 'create-community-play':
        return <CreateCommunityPlayScreen navigate={navigate} booking={selectedBooking} />;
      case 'join-community':
        return <JoinCommunityScreen navigate={navigate} play={selectedCommunityPlay} />;
      default:
        return <HomeScreen navigate={navigate} isUser={isUser} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#F5F7FA] to-[#E8EBF0] flex items-center justify-center p-8">
      <Toaster position="top-center" />
      
      {/* iPhone 16 Pro Mockup */}
      <div className="relative">
        {/* iPhone Frame */}
        <div className="relative w-[402px] h-[874px] bg-black rounded-[60px] p-[12px] shadow-2xl">
          {/* Screen */}
          <div className="w-full h-full bg-white rounded-[48px] overflow-hidden relative">
            {/* Dynamic Island */}
            <div className="absolute top-[20px] left-1/2 -translate-x-1/2 w-[120px] h-[37px] bg-black rounded-full z-50" />

            {/* Screen Content */}
            <div className="h-full pb-[74px] pt-[44px] overflow-hidden">
              {renderScreen()}
            </div>

            {/* Bottom Navigation */}
            {userType === 'admin' && currentScreen !== 'login' ? (
              <AdminBottomNav currentScreen={currentScreen} navigate={navigate} />
            ) : userType === 'user' && currentScreen !== 'login' && !['community-detail', 'create-community-play', 'join-community'].includes(currentScreen) ? (
              <BottomNav currentScreen={currentScreen} navigate={navigate} />
            ) : null}

            {/* Home Indicator */}
            <div className="absolute bottom-[8px] left-1/2 -translate-x-1/2 w-[134px] h-[5px] bg-[#1C1C1E] rounded-full" />
          </div>
        </div>
      </div>
    </div>
  );
}