// Owner: Sujan. Every route from the sitemap lives here.
import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import MemberLayout from '../layouts/MemberLayout';
import AdminLayout from '../layouts/AdminLayout';

// Public (Yaduraj)
import HomePage from '../features/public/HomePage';
import AboutPage from '../features/public/AboutPage';
import GetInvolvedPage from '../features/public/GetInvolvedPage';
import ContactPage from '../features/public/ContactPage';
import NotFoundPage from '../features/public/NotFoundPage';
import NewsListPage from '../features/news/NewsListPage';
import NewsArticlePage from '../features/news/NewsArticlePage';
import ResourceLibraryPage from '../features/resources/ResourceLibraryPage';
import ResourceDetailPage from '../features/resources/ResourceDetailPage';
// Public (Sujan)
import EventsListPage from '../features/events/EventsListPage';
import EventDetailPage from '../features/events/EventDetailPage';
import DonatePage from '../features/donations/DonatePage';
import CheckoutPage from '../features/donations/CheckoutPage';
import ThankYouPage from '../features/donations/ThankYouPage';
import LoginPage from '../features/auth/LoginPage';
import RegisterPage from '../features/auth/RegisterPage';
import ForgotPasswordPage from '../features/auth/ForgotPasswordPage';
// Member
import DashboardHomePage from '../features/dashboard/DashboardHomePage';
import ProfilePage from '../features/auth/ProfilePage';
import MyEventsPage from '../features/events/MyEventsPage';
import MyDonationsPage from '../features/donations/MyDonationsPage';
import SavedResourcesPage from '../features/resources/SavedResourcesPage';
import InboxPage from '../features/messages/InboxPage';
import NewMessagePage from '../features/messages/NewMessagePage';
import ConversationPage from '../features/messages/ConversationPage';
// Admin
import AdminOverviewPage from '../features/admin-reports/AdminOverviewPage';
import AdminActivityLogPage from '../features/admin-reports/AdminActivityLogPage';
import AdminUsersPage from '../features/admin-users/AdminUsersPage';
import AdminEventsListPage from '../features/admin-events/AdminEventsListPage';
import AdminEventFormPage from '../features/admin-events/AdminEventFormPage';
import AdminAttendeesPage from '../features/admin-events/AdminAttendeesPage';
import AdminNewsListPage from '../features/admin-news/AdminNewsListPage';
import AdminNewsEditorPage from '../features/admin-news/AdminNewsEditorPage';
import AdminResourcesPage from '../features/admin-resources/AdminResourcesPage';
import AdminCategoriesPage from '../features/admin-resources/AdminCategoriesPage';
import AdminFlaggedMessagesPage from '../features/admin-moderation/AdminFlaggedMessagesPage';
import AdminContactSubmissionsPage from '../features/admin-moderation/AdminContactSubmissionsPage';

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public pages: anyone */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/get-involved" element={<GetInvolvedPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/news" element={<NewsListPage />} />
        <Route path="/news/:id" element={<NewsArticlePage />} />
        <Route path="/events" element={<EventsListPage />} />
        <Route path="/events/:id" element={<EventDetailPage />} />
        <Route path="/resources" element={<ResourceLibraryPage />} />
        <Route path="/resources/:id" element={<ResourceDetailPage />} />
        <Route path="/donate" element={<DonatePage />} />
        <Route path="/donate/checkout" element={<CheckoutPage />} />
        <Route path="/donate/thank-you" element={<ThankYouPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* Member area: logged-in members and admins */}
      <Route element={<ProtectedRoute roles={['member', 'admin']} />}>
        <Route path="/dashboard" element={<MemberLayout />}>
          <Route index element={<DashboardHomePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="events" element={<MyEventsPage />} />
          <Route path="donations" element={<MyDonationsPage />} />
          <Route path="saved" element={<SavedResourcesPage />} />
          <Route path="messages" element={<InboxPage />} />
          <Route path="messages/new" element={<NewMessagePage />} />
          <Route path="messages/:id" element={<ConversationPage />} />
        </Route>
      </Route>

      {/* Admin area: admins only */}
      <Route element={<ProtectedRoute roles={['admin']} />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminOverviewPage />} />
          <Route path="activity" element={<AdminActivityLogPage />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="events" element={<AdminEventsListPage />} />
          <Route path="events/new" element={<AdminEventFormPage />} />
          <Route path="events/:id/edit" element={<AdminEventFormPage />} />
          <Route path="events/:id/attendees" element={<AdminAttendeesPage />} />
          <Route path="news" element={<AdminNewsListPage />} />
          <Route path="news/new" element={<AdminNewsEditorPage />} />
          <Route path="news/:id/edit" element={<AdminNewsEditorPage />} />
          <Route path="resources" element={<AdminResourcesPage />} />
          <Route path="categories" element={<AdminCategoriesPage />} />
          <Route path="moderation" element={<AdminFlaggedMessagesPage />} />
          <Route path="contact" element={<AdminContactSubmissionsPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
