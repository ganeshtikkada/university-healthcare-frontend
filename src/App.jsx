import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import Dashboard from './pages/Dashboard'
import Appointments from './pages/Appointments'
import DoctorManagement from './pages/DoctorManagement'

export default function App() {
  const token = localStorage.getItem('token')
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to='/login' />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to='/login' />} />
        <Route path="/appointments" element={token ? <Appointments /> : <Navigate to='/login' />} />
        <Route path="/doctors" element={token ? <DoctorManagement /> : <Navigate to='/login' />} />
      </Routes>
    </BrowserRouter>
  )
}
