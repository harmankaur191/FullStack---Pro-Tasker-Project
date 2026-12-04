import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Homepage from './components/Homepage'
import { Routes } from 'react-router'
import { Route } from 'react-router';
import RegistrationForm from './components/RegistrationForm'

function App() {
  return (
    <Routes>
      <div>
        <Route path ="/" element={<Homepage />} />
        <Route path="/register" element={<RegistrationForm/>} />
      </div>
    </Routes>
  )
}
export default App
