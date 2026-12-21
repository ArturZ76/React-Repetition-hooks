import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import Demo from './UseState'
// import DemoUseEffect from './UseEffect';
// import DemoUseMemo from './UseMemo';
// import UseCallbackDemo from './UseCallBackDemo'
// import UseContexDemo from './UseContext'
// import UseRefDemo2 from './UseRefDemo'
// import UseReducerDemo from './UseReducerDemo'
// import UseImperativeDemo from './UseImperativeDemo'
// import UseTransitionDemo from './UseTransitionDemo'
// import UseDeferedValueDemo from './UseDefferValueDemo'
// import UseLayoutEffectDemo from './UseLayoutEffectDemo'
import NewsletterForm from './UseActionStateDemo'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <NewsletterForm />
  </StrictMode>,
)
