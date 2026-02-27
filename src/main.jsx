import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { App } from "./App.jsx";
import { SimpleForm } from './components/forms/SimpleForm.jsx'
import { Focus } from './components/ui/Focus.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App/>
  </StrictMode>,
)


