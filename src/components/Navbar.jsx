import { useNavigate, Link } from 'react-router-dom'

export default function Navbar() {
  const navigate = useNavigate()
  const role = localStorage.getItem('role') || 'STUDENT'

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('role')
    navigate('/login')
  }

  return (
    <nav className="bg-blue-600 text-white px-6 py-3 flex justify-between items-center shadow">
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-bold">🏥 University Health Care</h1>
        <Link to="/dashboard" className="text-sm hover:underline">Dashboard</Link>
        <Link to="/appointments" className="text-sm hover:underline">Appointments</Link>
        {role === 'DOCTOR' && <Link to="/doctors" className="text-sm hover:underline">Doctor Mgmt</Link>}
      </div>
      <div>
        <button onClick={handleLogout} className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 text-sm">Logout</button>
      </div>
    </nav>
  )
}
