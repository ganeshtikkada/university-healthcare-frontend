import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', { email, password })
      localStorage.setItem('token', res.data.token)
      localStorage.setItem('role', res.data.role || 'STUDENT')
      navigate('/dashboard')
    } catch (err) {
      alert(err?.response?.data || 'Login failed. Check credentials and backend.')
    }
  }

  return (
    <div className="flex items-center justify-center min-h-screen">
      <div className="bg-white p-8 rounded shadow w-96">
        <h2 className="text-2xl font-bold text-center mb-4">University Health Care — Login</h2>
        <form onSubmit={handleLogin} className="flex flex-col gap-3">
          <input type="email" placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} className="border p-2 rounded" required />
          <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} className="border p-2 rounded" required />
          <button className="bg-blue-600 text-white py-2 rounded">Login</button>
        </form>
        <p className="text-sm text-center mt-3">No account? <Link to="/signup" className="text-blue-600">Sign up</Link></p>
      </div>
    </div>
  )
}
