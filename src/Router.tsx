import { createBrowserRouter, Outlet } from "react-router-dom";
import ErrorBoundary from "./ErrorBoundary";
import Layout from "./Layout";

import Login from "./pages/Auth/Login";
import Profile from "./pages/Common/Profile";
import SupportPage from "./pages/Common/SupportPage";
import NotificationsPage from "./pages/Common/NotificationsPage";
import ChatPage from "./pages/Common/ChatPage";
import ProtectedRoute from "./ProtectedRoute";
import UserLiveFeed from "./pages/Customer/UserLiveFeed";
import ProviderLiveFeed from "./pages/Provider/ProviderLiveFeed";
import ServiceManagement from "./pages/Provider/ServiceManagement";
import PaymentManagement from "./pages/Admin/PaymentManagement";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import CategoryManagement from "./pages/Admin/CategoryManagement";
import ProviderVerification from "./pages/Admin/ProviderVerification";
import Reports from "./pages/Admin/Reports";
import CustomerManagement from "./pages/Admin/CustomerManagement";
import ServiceManagementAdmin from "./pages/Admin/ServiceManagement";
import AdminNotifications from "./pages/Admin/AdminNotifications";
import SupportManagement from "./pages/Admin/SupportManagement";
import ProviderManagement from "./pages/Admin/ProviderManagement";
import AdminSettings from "./pages/Admin/AdminSettings";
import Booking from "./pages/Common/Booking";
import ProviderDashboard from "./pages/Provider/ProviderDashboard";
import EarningsPage from "./pages/Provider/EarningsPage";
import ReviewsPage from "./pages/Provider/ReviewsPage";
import RegistrationPage from "./pages/Provider/RegistrationPage";
import BookingHistoryPage from "./pages/Common/BookingHistoryPage";
import FavouritePage from "./pages/Common/FavouritePage";
import AIAssistantPage from "./pages/Common/AIAssistantPage";
import ServiceProvidersPage from "./pages/Customer/ServiceProvidersPage";
import ProviderProfilePage from "./pages/Common/ProviderProfilePage";
import SettingsPage from "./pages/Common/SettingsPage";
import BecomeProviderPage from "./pages/Customer/BecomeProviderPage";
import PublicRoute from "./PublicRoute";
import ServiceListingDetailPage from "./pages/Customer/ServiceListingDetailPage";
import ContentManagement from "./pages/Admin/ContentManagement";
import AuditLogsPage from "./pages/Admin/AuditLogsPage";
import AdminBookingsPage from "./pages/Admin/AdminBookingsPage";
import ServiceAreasPage from "./pages/Admin/ServiceAreasPage";
import AdminPayoutsPage from "./pages/Admin/AdminPayoutsPage";
import AdminCouponsPage from "./pages/Admin/AdminCouponsPage";
import AdminReviewsPage from "./pages/Admin/AdminReviewsPage";
import AdminRolesPage from "./pages/Admin/AdminRolesPage";

//eslint-disable-next-line
const AppLayout = () => {
  return (
    <ErrorBoundary>
      <Layout>
        <Outlet />
      </Layout>
    </ErrorBoundary>
  );
};

import NotFound from "./pages/Common/NotFound";
const router = createBrowserRouter([
  {
    element: <PublicRoute />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
    ],
  },

  // ======USER
  {
    element: <ProtectedRoute allowedRoles={["CUSTOMER"]} />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <UserLiveFeed />,
          },
          {
            path: "provider-profile/:id",
            element: <ProviderProfilePage />,
          },
          {
            path: "providerProfile/:id",
            element: <ProviderProfilePage />,
          },
          {
            path: "service-providers",
            element: <ServiceProvidersPage />,
          },
          {
            path: "service-listing/:id",
            element: <ServiceListingDetailPage />,
          },
          {
            path: "become-provider",
            element: <BecomeProviderPage />,
          },
          {
            path: "favourite-page",
            element: <FavouritePage />,
          },
        ],
      },
    ],
  },

  // ======PROVIDER
  {
    element: <ProtectedRoute allowedRoles={["PROVIDER"]} />,
    children: [
      {
        path: "/provider",
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <ProviderDashboard />,
          },
          {
            path: "notifications",
            element: <NotificationsPage />,
          },
          {
            path: "provider-feed",
            element: <ProviderLiveFeed />,
          },
          {
            path: "earnings",
            element: <EarningsPage />,
          },
          {
            path: "reviews",
            element: <ReviewsPage />,
          },
          {
            path: "registeration",
            element: <RegistrationPage />,
          },
          {
            path: "registration",
            element: <RegistrationPage />,
          },
          {
            path: "service-management",
            element: <ServiceManagement />,
          },
        ],
      },
    ],
  },

  // ======ADMIN
  {
    element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [
      {
        path: "/admin",
        element: <AppLayout />,
        children: [
          {
            index: true,
            element: <AdminDashboard />,
          },
          {
            path: "bookings",
            element: <AdminBookingsPage mode="bookings" />,
          },
          {
            path: "dispatch",
            element: <AdminBookingsPage mode="dispatch" />,
          },
          {
            path: "disputes",
            element: <SupportManagement disputesOnly />,
          },
          {
            path: "payments",
            element: <PaymentManagement />,
          },
          {
            path: "service-management",
            element: <ServiceManagementAdmin />,
          },
          {
            path: "support",
            element: <SupportManagement />,
          },
          {
            path: "areas",
            element: <ServiceAreasPage />,
          },
          {
            path: "providers",
            element: <ProviderManagement />,
          },
          {
            path: "payouts",
            element: <AdminPayoutsPage />,
          },
          {
            path: "coupons",
            element: <AdminCouponsPage />,
          },
          {
            path: "reviews",
            element: <AdminReviewsPage />,
          },
          {
            path: "content",
            element: <ContentManagement />,
          },
          {
            path: "roles",
            element: <AdminRolesPage />,
          },
          {
            path: "audit-logs",
            element: <AuditLogsPage />,
          },
          {
            path: "settings",
            element: <AdminSettings />,
          },
          {
            path: "category-management",
            element: <CategoryManagement />,
          },
          { path: "customer-management", element: <CustomerManagement /> },
          {
            path: "provider-verification",
            element: <ProviderVerification />,
          },
          {
            path: "reports",
            element: <Reports />,
          },
          {
            path: "notifications",
            element: <AdminNotifications />,
          },
        ],
      },
    ],
  },

  {
    element: <ProtectedRoute allowedRoles={["CUSTOMER", "PROVIDER"]} />,
    children: [
      {
        path: "/",
        element: <AppLayout />,
        children: [
          {
            path: "chat",
            element: <ChatPage />,
          },
          {
            path: "profile",
            element: <Profile />,
          },
          {
            path: "support",
            element: <SupportPage />,
          },
          {
            path: "bookings",
            element: <Booking />,
          },
          {
            path: "ai-assistant",
            element: <AIAssistantPage />,
          },
          {
            path: "favourite",
            element: <FavouritePage />,
          },
          {
            path: "notifications",
            element: <NotificationsPage />,
          },
          { path: "booking-history", element: <BookingHistoryPage /> },
          { path: "settings", element: <SettingsPage /> },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);

export default router;
