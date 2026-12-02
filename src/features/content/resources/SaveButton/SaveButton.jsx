// Bookmark a resource (FR-12)
import { useEffect, useState } from 'react';
import { useAuth } from '@/features/auth/AuthContext';
import { contentService } from '@/features/content/contentService';
import Icon from '@/components/Icon/Icon';
import './SaveButton.css';

export default function SaveButton({ resourceId, title, initiallySaved = false, onChange }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(initiallySaved);
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    setSaved(initiallySaved);
  }, [initiallySaved]);

  const toggle = async () => {
    setBusy(true);
    const now = await contentService.toggleSaved(user.id, resourceId);
    setSaved(now);
    setBusy(false);
    onChange?.(now);
  };

  return (
    <button
      type="button"
      className={`save-button btn btn-sm ${saved ? 'btn-primary' : 'btn-outline-primary'}`}
      aria-pressed={saved}
      onClick={toggle}
      disabled={busy}
    >
      <Icon name={saved ? 'bookmark' : 'bookmarkOutline'} size={16} /> {saved ? 'Saved' : 'Save'}
      <span className="visually-hidden"> {title}</span>
    </button>
  );
}
