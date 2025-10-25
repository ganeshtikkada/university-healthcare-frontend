import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export default function SignupPage() {
  const [form, setForm] = useState({ fullName: '', email: '', password: '', role: 'STUDENT' })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post('http://localhost:8080/api/auth/signup', form)
      alert('Registration successful — please login.')
      navigate('/login')
    } catch (err) {
      alert(err?.response?.data || 'Signup failed. Try a different email.')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold text-center mb-4">Create Account</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <input type="text" placeholder="Full name" value={form.fullName} onChange={e => setForm({...form, fullName: e.target.value})} className="border p-2 rounded" required />
          <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} className="border p-2 rounded" required />
          <input type="password" placeholder="Password" value={form.password} onChange={e => setForm({...form, password: e.target.value})} className="border p-2 rounded" required />
          <select value={form.role} onChange={e => setForm({...form, role: e.target.value})} className="border p-2 rounded">
            <option value="STUDENT">Student</option>
            <option value="DOCTOR">Doctor</option>
            <option value="ADMIN">Admin</option>
          </select>
          <button className="bg-green-600 text-white py-2 rounded">Sign Up</button>
        </form>
        <p className="text-sm text-center mt-3">Already registered? <Link to="/login" className="text-green-600">Login</Link></p>
      </div>
    </div>
  )
}
