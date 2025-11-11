import React from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'
import { ToastProvider } from './ui/Toast.jsx'
import ThemeSwitch from './ui/ThemeSwitch.jsx'
import { ClerkProvider } from '@clerk/clerk-react'

const root = createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <ClerkProvider publishableKey={import.meta.env.VITE_CLERK_PUBLISHABLE_KEY}>
      <ToastProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
        <ThemeSwitch />
      </ToastProvider>
    </ClerkProvider>
  </React.StrictMode>
)
