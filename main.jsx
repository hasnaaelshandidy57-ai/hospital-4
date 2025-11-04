import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import "@fortawesome/fontawesome-free/css/all.min.css"
import {HeroUIProvider} from "@heroui/react";

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
       <HeroUIProvider>
<App />
       </HeroUIProvider> 
    
  </StrictMode>,
)
