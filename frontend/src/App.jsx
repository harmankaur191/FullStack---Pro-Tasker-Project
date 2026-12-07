
import './App.css'
import Homepage from './components/Homepage'
import { Routes } from 'react-router'
import { Route } from 'react-router';
import RegistrationForm from './components/RegistrationForm'
import Login from './components/Login'
import AuthContextProvider from './context/authContext'

function App() {

  return (
    <AuthContextProvider>
    <Routes>
    
        <Route path ="/" element={<Homepage />} />
        <Route path="/register" element={<RegistrationForm/>} />
        <Route path="/login" element={<Login/>}/>
 
    </Routes>
    </AuthContextProvider>
  )
}
export default App
