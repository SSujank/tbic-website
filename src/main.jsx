import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/theme.scss';
import { AuthProvider } from './context/AuthContext';
import AppRoutes from './routes/AppRoutes';
import DevRoleSwitcher from './components/DevRoleSwitcher';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
        {import.meta.env.DEV && <DevRoleSwitcher />}
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
