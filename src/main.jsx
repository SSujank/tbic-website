// Starting point: loads the global styles and puts the app on the page.
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/roboto/latin-400.css';
import '@fontsource/roboto/latin-500.css';
import '@fontsource/roboto/latin-700.css';
import '@fontsource/roboto/latin-900.css';
import '@/styles/bootstrap-theme.scss';
import '@/styles/base.css';
import '@/styles/utilities.css';
import '@/styles/print.css';
import App from '@/app/App';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
