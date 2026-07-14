import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './components/navbar'
import Sidebar from './components/Sidebar/sidebar'
import NightMode from './components/nightMode'
import Hero from './components/hero'
import Proyectos from './components/proyectos'
import Trayectoria from './components/trayectoria'

function App() {

  return (
    <>
      <div className='pl-90 mr-20 bg-white dark:bg-[#262335]'>
        <Sidebar/>
        <Hero/>
        <Trayectoria/>
        <Proyectos/>
      </div>
    </>
  )
}

export default App