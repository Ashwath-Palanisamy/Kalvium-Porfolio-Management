import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import ScrollToTop from './components/ScrollToTop.jsx'
import { GoogleOAuthProvider } from '@react-oauth/google'
import { ThemeProvider } from './components/ThemeProvider.jsx'
import { ToastProvider } from './components/ToastProvider.jsx'

createRoot(document.getElementById('root')).render(
  <ThemeProvider>
    <ToastProvider>
      <BrowserRouter>
        <ScrollToTop />
        <App />
      </BrowserRouter>
    </ToastProvider>
  </ThemeProvider>
)
