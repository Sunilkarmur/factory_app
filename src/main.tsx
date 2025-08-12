import { Provider } from "react-redux";
import { store } from './store';
import ThemeProvider from "./ThemeProvider";
import { createRoot } from 'react-dom/client';
import CssBaseline from '@mui/material/CssBaseline';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from 'contexts/AuthContext';
import App from './App';

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <ThemeProvider>
      <CssBaseline />
      <AuthProvider>
        <App />
      </AuthProvider>
      <Toaster position="top-right" />
    </ThemeProvider>
  </Provider>
);