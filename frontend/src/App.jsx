import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Homepage from './components/Homepage'
import { Routes } from 'react-router'
import { Route } from 'react-router';
import RegistrationForm from './components/RegistrationForm'
import Login from './components/Login'

function App() {
  return (
    <Routes>
    
        <Route path ="/" element={<Homepage />} />
        <Route path="/register" element={<RegistrationForm/>} />
        <Route path="/login" element={<Login/>}/>
 
    </Routes>
  )
}
export default App
