import SidebarLayout from './SidebarLayout';

const links = [
  { to: '/dashboard', label: 'Dashboard', end: true },
  { to: '/dashboard/profile', label: 'My profile' },
  { to: '/dashboard/events', label: 'My events' },
  { to: '/dashboard/donations', label: 'My donations' },
  { to: '/dashboard/saved', label: 'Saved resources' },
  { to: '/dashboard/messages', label: 'Messages' },
];

export default function MemberLayout() {
  return <SidebarLayout title="Member area" links={links} />;
}
