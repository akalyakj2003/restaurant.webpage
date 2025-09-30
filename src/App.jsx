import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './Components/Nav'
import Home from './Pages/Home'
import First from './Pages/First'
import Second from './Pages/Second'
import Ex from './Pages/ex'
import Third from './Pages/Third'
import Four from './Pages/Four'
import Five from './Pages/Five'
import Six from './Pages/Six'
import Seven from './Pages/Seven'
import Footer from './Components/Footer'
import Nav1 from './Components/Nav1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
      {/* <Nav /> */}
      <Nav1 />
      <Home />
      <First />
      <Second />
      <Third />
      <Four />
     <Five />
      <Six />
      <Seven />
       <Footer />
      </div>
    
    </>
  )
}

export default App
