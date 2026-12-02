import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Loading } from '@/components/ui';
import ProtectedRoute from '@/app/ProtectedRoute';
import PublicLayout from '@/layouts/PublicLayout/PublicLayout';
import MemberLayout from '@/layouts/MemberLayout/MemberLayout';
import AdminLayout from '@/layouts/AdminLayout/AdminLayout';

// Each page is loaded only when someone opens it, so the first visit downloads much less.
const HomePage = lazy(() => import('@/features/home/HomePage/HomePage'));
const AboutPage = lazy(() => import('@/features/info/AboutPage/AboutPage'));
const WhatIsBrainInjuryPage = lazy(
  () => import('@/features/info/WhatIsBrainInjuryPage/WhatIsBrainInjuryPage'),
);
const EventsPage = lazy(() => import('@/features/events/EventsPage/EventsPage'));
const EventDetailPage = lazy(() => import('@/features/events/EventDetailPage/EventDetailPage'));
const WorkshopsPage = lazy(() => import('@/features/events/WorkshopsPage/WorkshopsPage'));
const GetInvolvedPage = lazy(() => import('@/features/contact/GetInvolvedPage/GetInvolvedPage'));
const NewsPage = lazy(() => import('@/features/content/news/NewsPage/NewsPage'));
const NewsArticlePage = lazy(
  () => import('@/features/content/news/NewsArticlePage/NewsArticlePage'),
);
const ResourcesPage = lazy(
  () => import('@/features/content/resources/ResourcesPage/ResourcesPage'),
);
const ResourceDetailPage = lazy(
  () => import('@/features/content/resources/ResourceDetailPage/ResourceDetailPage'),
);
const ContactPage = lazy(() => import('@/features/contact/ContactPage/ContactPage'));
const DonatePage = lazy(() => import('@/features/donations/DonatePage/DonatePage'));
const ThankYouPage = lazy(() => import('@/features/donations/ThankYouPage/ThankYouPage'));
const LoginPage = lazy(() => import('@/features/auth/LoginPage/LoginPage'));
const ForgotPasswordPage = lazy(
  () => import('@/features/auth/ForgotPasswordPage/ForgotPasswordPage'),
);
const SearchPage = lazy(() => import('@/features/search/SearchPage/SearchPage'));
const ResearchPage = lazy(() => import('@/features/info/ResearchPage/ResearchPage'));
const PrivacyPage = lazy(() => import('@/features/info/PrivacyPage/PrivacyPage'));
const NotFoundPage = lazy(() => import('@/features/info/NotFoundPage/NotFoundPage'));
const DashboardPage = lazy(() => import('@/features/dashboard/DashboardPage/DashboardPage'));
const MyEventsPage = lazy(() => import('@/features/events/MyEventsPage/MyEventsPage'));
const SavedResourcesPage = lazy(
  () => import('@/features/content/resources/SavedResourcesPage/SavedResourcesPage'),
);
const MessagesPage = lazy(() => import('@/features/messages/MessagesPage/MessagesPage'));
const ConversationPage = lazy(
  () => import('@/features/messages/ConversationPage/ConversationPage'),
);
const NewMessagePage = lazy(() => import('@/features/messages/NewMessagePage/NewMessagePage'));
const MyDonationsPage = lazy(() => import('@/features/donations/MyDonationsPage/MyDonationsPage'));
const ProfilePage = lazy(() => import('@/features/auth/ProfilePage/ProfilePage'));
const CommunityPage = lazy(() => import('@/features/community/CommunityPage/CommunityPage'));
const PostPage = lazy(() => import('@/features/community/PostPage/PostPage'));
const AdminOverviewPage = lazy(
  () => import('@/features/admin/AdminOverviewPage/AdminOverviewPage'),
);
const AdminUsersPage = lazy(() => import('@/features/admin/AdminUsersPage/AdminUsersPage'));
const AdminContentPage = lazy(
  () => import('@/features/content/admin/AdminContentPage/AdminContentPage'),
);
const AdminContentEditorPage = lazy(
  () => import('@/features/content/admin/AdminContentEditorPage/AdminContentEditorPage'),
);
const AdminEventsPage = lazy(
  () => import('@/features/events/admin/AdminEventsPage/AdminEventsPage'),
);
const AdminEventFormPage = lazy(
  () => import('@/features/events/admin/AdminEventFormPage/AdminEventFormPage'),
);
const AdminAttendeesPage = lazy(
  () => import('@/features/events/admin/AdminAttendeesPage/AdminAttendeesPage'),
);
const AdminDonationsPage = lazy(
  () => import('@/features/donations/admin/AdminDonationsPage/AdminDonationsPage'),
);
const AdminForumPage = lazy(
  () => import('@/features/community/admin/AdminForumPage/AdminForumPage'),
);
const AdminEnquiriesPage = lazy(
  () => import('@/features/contact/admin/AdminEnquiriesPage/AdminEnquiriesPage'),
);
const AdminActivityPage = lazy(
  () => import('@/features/admin/AdminActivityPage/AdminActivityPage'),
);

export default function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="container py-5">
          <Loading label="Loading page…" />
        </div>
      }
    >
      <Routes>
        <Route element={<PublicLayout />}>
          {/* Visitors (no account needed) */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/what-is-a-brain-injury" element={<WhatIsBrainInjuryPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events/:id" element={<EventDetailPage />} />
          <Route path="/workshops" element={<WorkshopsPage />} />
          <Route path="/get-involved" element={<GetInvolvedPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:id" element={<NewsArticlePage />} />
          <Route path="/resources" element={<ResourcesPage />} />
          <Route path="/resources/:id" element={<ResourceDetailPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/donate" element={<DonatePage />} />
          <Route path="/donate/thank-you" element={<ThankYouPage />} />
          <Route path="/login" element={<LoginPage key="login" initialTab="login" />} />
          <Route path="/register" element={<LoginPage key="register" initialTab="register" />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />

          {/* Members (and admins) */}
          <Route element={<ProtectedRoute roles={['member', 'admin']} />}>
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/community/:id" element={<PostPage />} />
            <Route path="/dashboard" element={<MemberLayout />}>
              <Route index element={<DashboardPage />} />
              <Route path="events" element={<MyEventsPage />} />
              <Route path="saved" element={<SavedResourcesPage />} />
              <Route path="messages" element={<MessagesPage />} />
              <Route path="messages/new" element={<NewMessagePage />} />
              <Route path="messages/:id" element={<ConversationPage />} />
              <Route path="donations" element={<MyDonationsPage />} />
              <Route path="profile" element={<ProfilePage />} />
            </Route>
          </Route>

          {/* Administrators only */}
          <Route element={<ProtectedRoute roles={['admin']} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminOverviewPage />} />
              <Route path="users" element={<AdminUsersPage />} />
              <Route path="content" element={<AdminContentPage />} />
              <Route path="content/:kind/:id" element={<AdminContentEditorPage />} />
              <Route path="events" element={<AdminEventsPage />} />
              <Route path="events/new" element={<AdminEventFormPage />} />
              <Route path="events/:id/edit" element={<AdminEventFormPage />} />
              <Route path="events/:id/attendees" element={<AdminAttendeesPage />} />
              <Route path="donations" element={<AdminDonationsPage />} />
              <Route path="forum" element={<AdminForumPage />} />
              <Route path="enquiries" element={<AdminEnquiriesPage />} />
              <Route path="activity" element={<AdminActivityPage />} />
            </Route>
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  );
}
