import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import "remixicon/fonts/remixicon.css";
import './App.css'
import Front from './Openfol/Front'
import Page1 from './Components/Page1.jsx'
import Page2 from './Components/Page2.jsx'
import Page3 from './Components/Page3.jsx'
import Info from './Information/Info.jsx'
import Page5 from './Components/Page5.jsx'
import Page6 from './Components/Page6.jsx'
import Page7 from './Components/Page7.jsx'
import Page8 from './Components/Page8.jsx'
import Footer from './Components/Footer.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Front />
      <Page2 />
      <Page1 />
      <Page3 />
      <Info />
      <Page5 />
      <Page6 />
      <Page7 />
      <Page8 />
      <Footer />
    </>
  )
}

export default App
