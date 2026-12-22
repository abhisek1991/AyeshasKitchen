import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import App from './App.jsx'
import './styles.css'

document.documentElement.classList.add('js')

hydrateRoot(document.getElementById('root'),
  <StrictMode>
    <App />
  </StrictMode>,
)
