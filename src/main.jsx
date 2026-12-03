import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// Busca el elemento raíz del HTML y monta la aplicación React dentro de él.
createRoot(document.getElementById('root')).render(
  // StrictMode ayuda a detectar problemas potenciales durante el desarrollo.
  <StrictMode>
    <App />
  </StrictMode>,
)
