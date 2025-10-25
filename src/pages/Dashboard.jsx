import Navbar from '../components/Navbar'
import { useEffect, useState } from 'react'
import axios from 'axios'

export default function Dashboard() {
  const [message, setMessage] = useState('')
  const role = localStorage.getItem('role') || 'STUDENT'

  useEffect(() => {
    const fetchMsg = async () => {
      try {
        const token = localStorage.getItem('token')
        const res = await axios.get('http://localhost:8080/api/hello', { headers: { Authorization: `Bearer ${token}` } })
        setMessage(res.data)
      } catch (err) {
        setMessage('Welcome to the University Health Care Portal!')
      }
    }
    fetchMsg()
  }, [])

  return (
    <div>
      <Navbar />
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-2">Welcome, {role === 'DOCTOR' ? 'Doctor' : role === 'ADMIN' ? 'Administrator' : 'Student'}</h1>
        <p className="text-gray-700 mb-6">{message}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {role === 'STUDENT' && (
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold mb-2">Book Appointment</h3>
              <p>Find doctors and schedule an appointment (placeholder).</p>
            </div>
          )}

          {role === 'DOCTOR' && (
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold mb-2">Manage Appointments</h3>
              <p>View and update patient appointments (placeholder).</p>
            </div>
          )}

          {role === 'ADMIN' && (
            <div className="p-6 bg-white rounded shadow">
              <h3 className="font-semibold mb-2">Admin Panel</h3>
              <p>Manage users, doctors and appointments (placeholder).</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
