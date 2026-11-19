// Dev only: switch between guest / member / admin to test any page.
// Not shown in production builds (see main.jsx).
import { useAuth } from '../context/AuthContext';

export default function DevRoleSwitcher() {
  const { role, login, logout } = useAuth();
  const change = (e) => {
    const v = e.target.value;
    if (v === 'guest') logout();
    else login(v);
  };
  return (
    <div
      className="position-fixed bottom-0 end-0 m-3 p-2 bg-warning rounded shadow small"
      style={{ zIndex: 2000 }}
    >
      <label htmlFor="dev-role" className="me-2 fw-bold">
        Dev role:
      </label>
      <select id="dev-role" value={role} onChange={change}>
        <option value="guest">Guest</option>
        <option value="member">Member</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}
