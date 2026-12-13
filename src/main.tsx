import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from '@/hooks/useAuth';
import { SpaDataProvider } from '@/hooks/useSpaData';
import App from './App';
import './index.css';

const routerBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '') || '/';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={routerBase}>
      <AuthProvider>
        <SpaDataProvider>
          <App />
        </SpaDataProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);
