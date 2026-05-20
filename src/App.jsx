import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/navbar'
import Sidebar from './components/Sidebar/sidebar'
import NightMode from './components/nightMode'
import Hero from './components/hero'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='flex bg-white dark:bg-[#262335]'>
      <Sidebar/>
    <Hero/>
    </div>
    
    </>
    
  )
}

export default App
