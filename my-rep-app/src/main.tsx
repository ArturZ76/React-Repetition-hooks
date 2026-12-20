import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Demo from './UseState'
// import DemoUseEffect from './UseEffect';
import DemoUseMemo from './UseMemo';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <DemoUseMemo />
  </StrictMode>,
)
