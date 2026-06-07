import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

//  import Assignment from './Components/Day3Assign.jsx'
import Day4Assignment from './Components/Day4Assign.jsx';
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
   
   
   <Day4Assignment/>
  </StrictMode>,
)
