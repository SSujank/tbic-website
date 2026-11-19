import SidebarLayout from './SidebarLayout';

const links = [
  { to: '/admin', label: 'Overview', end: true },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/events', label: 'Events' },
  { to: '/admin/news', label: 'News' },
  { to: '/admin/resources', label: 'Resources' },
  { to: '/admin/categories', label: 'Categories' },
  { to: '/admin/moderation', label: 'Moderation' },
  { to: '/admin/contact', label: 'Contact forms' },
  { to: '/admin/activity', label: 'Activity log' },
];

export default function AdminLayout() {
  return <SidebarLayout title="Admin" links={links} />;
}
