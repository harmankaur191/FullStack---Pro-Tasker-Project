
import './App.css'
import Homepage from './components/Homepage'
import { Routes } from 'react-router'
import { Route } from 'react-router';
import RegistrationForm from './components/RegistrationForm'
import Login from './components/Login'
import AuthContextProvider from './context/authContext'
import Dashboard from './components/Dashboard';
import { ProtectedRoute } from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import AddTaskPage from './components/AddTaskPage';
import AddProject from './components/AddProject';
import EditProject from './components/EditProject';
import TaskDetails from './components/TaskDetails';
import EditTask from './components/EditTask';
import { Navigate } from 'react-router';
function App() {

  return (
    <AuthContextProvider>
      <Navbar/>
    <Routes>
    
        <Route path ="/" element={<Navigate to="/login" replace />} />
        <Route path="/register" element={<RegistrationForm/>} />
        <Route path="/login" element={<Login/>}/>
        <Route path="projects/new" element={<AddProject/>} />
        <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>}/>
        <Route path="/projects/:projectId/tasks" element={<AddTaskPage/>}/>
        <Route path="projects/:projectId/edit" element={<EditProject/>}/>
        <Route path="/tasks/:taskId" element={<TaskDetails/>}/>
         <Route path="/tasks/:taskId/edit" element={<EditTask/>}/>

    </Routes>
    </AuthContextProvider>
  )
}
export default App
