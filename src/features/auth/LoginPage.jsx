// Owner: Sujan. TEMPORARY: demo login buttons until the real form is built.
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (role) => {
    login(role);
    const fallback = role === 'admin' ? '/admin' : '/dashboard';
    navigate(location.state?.from || fallback, { replace: true });
  };

  return (
    <section style={{ maxWidth: 420 }}>
      <h1 className="h2">Log in</h1>
      <p className="text-muted">Demo login for the frontend phase. The real form comes later.</p>
      <div className="d-grid gap-2">
        <button className="btn btn-primary" onClick={() => handleLogin('member')}>
          Log in as member
        </button>
        <button className="btn btn-outline-primary" onClick={() => handleLogin('admin')}>
          Log in as admin
        </button>
      </div>
    </section>
  );
}
