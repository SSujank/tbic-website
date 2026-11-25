import { Route, Routes } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import PublicLayout from '../layouts/PublicLayout';
import MemberLayout from '../layouts/MemberLayout';
import AdminLayout from '../layouts/AdminLayout';

import HomePage from '../pages/public/HomePage';
import AboutPage from '../pages/public/AboutPage';
import WhatIsBrainInjuryPage from '../pages/public/WhatIsBrainInjuryPage';
import EventsPage from '../pages/public/EventsPage';
import EventDetailPage from '../pages/public/EventDetailPage';
import WorkshopsPage from '../pages/public/WorkshopsPage';
import GetInvolvedPage from '../pages/public/GetInvolvedPage';
import NewsPage from '../pages/public/NewsPage';
import NewsArticlePage from '../pages/public/NewsArticlePage';
import ResourcesPage from '../pages/public/ResourcesPage';
import ResourceDetailPage from '../pages/public/ResourceDetailPage';
import ContactPage from '../pages/public/ContactPage';
import DonatePage from '../pages/public/DonatePage';
import ThankYouPage from '../pages/public/ThankYouPage';
import LoginPage from '../pages/public/LoginPage';
import ForgotPasswordPage from '../pages/public/ForgotPasswordPage';
import SearchPage from '../pages/public/SearchPage';
import PrivacyPage from '../pages/public/PrivacyPage';
import NotFoundPage from '../pages/public/NotFoundPage';

import DashboardPage from '../pages/member/DashboardPage';
import MyEventsPage from '../pages/member/MyEventsPage';
import SavedResourcesPage from '../pages/member/SavedResourcesPage';
import MessagesPage from '../pages/member/MessagesPage';
import ConversationPage from '../pages/member/ConversationPage';
import NewMessagePage from '../pages/member/NewMessagePage';
import MyDonationsPage from '../pages/member/MyDonationsPage';
import ProfilePage from '../pages/member/ProfilePage';
import CommunityPage from '../pages/member/CommunityPage';
import PostPage from '../pages/member/PostPage';

import AdminOverviewPage from '../pages/admin/AdminOverviewPage';
import AdminUsersPage from '../pages/admin/AdminUsersPage';
import AdminContentPage from '../pages/admin/AdminContentPage';
import AdminContentEditorPage from '../pages/admin/AdminContentEditorPage';
import AdminEventsPage from '../pages/admin/AdminEventsPage';
import AdminEventFormPage from '../pages/admin/AdminEventFormPage';
import AdminAttendeesPage from '../pages/admin/AdminAttendeesPage';
import AdminDonationsPage from '../pages/admin/AdminDonationsPage';
import AdminForumPage from '../pages/admin/AdminForumPage';
import AdminEnquiriesPage from '../pages/admin/AdminEnquiriesPage';
import AdminActivityPage from '../pages/admin/AdminActivityPage';

export default function AppRoutes() {
  return (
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
  );
}
