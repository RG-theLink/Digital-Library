import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.tsx'
import { reportWebVitals, logPerformanceMetrics } from './utils/performance'
import './styles/global.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)

// Report web vitals in development
if (import.meta.env.DEV) {
  reportWebVitals((metric) => {
    console.log(metric);
  });
  
  // Log performance metrics after page load
  window.addEventListener('load', () => {
    setTimeout(logPerformanceMetrics, 0);
  });
}
