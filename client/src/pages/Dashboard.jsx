import React, { useState } from 'react'
import heroImg from '../assets/heroImg.png'

function Dashboard() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [selectedClass, setSelectedClass] = useState('All')
  const [editingRow, setEditingRow] = useState(null)
  const [students, setStudents] = useState([
    { id: 1, name: 'Student 1', class: '10', fee: '1500', status: 'Unpaid' }
  ])
  const [tempStatus, setTempStatus] = useState('')

  const handleEdit = (id) => {
    if (editingRow === id) {
      // Save changes
      setStudents(students.map(s => s.id === id ? { ...s, status: tempStatus } : s))
      setEditingRow(null)
    } else {
      // Start editing
      const student = students.find(s => s.id === id)
      setTempStatus(student.status)
      setEditingRow(id)
    }
  }

  return (
    <div className="flex flex-col lg:flex-row min-h-screen bg-gray-50">
      {/* Mobile Menu Button */}
      <button 
        onClick={() => setMenuOpen(!menuOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 bg-indigo-600 text-white p-3 rounded-lg"
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {menuOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Sidebar */}
      <aside className={`${menuOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 fixed lg:static w-64 min-h-screen bg-indigo-600 text-white p-6 transition-transform duration-300 z-40`}>
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
        <nav className="space-y-4">
          <a href="#" className="block py-2 px-4 rounded hover:bg-indigo-700">Students</a>
          <a href="#" className="block py-2 px-4 rounded hover:bg-indigo-700">Attendance</a>
          <a href="#" className="block py-2 px-4 rounded hover:bg-indigo-700">About Us</a>
          <a href="#" className="block py-2 px-4 rounded hover:bg-indigo-700 mt-auto">Logout</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {/* Hero Section */}
        <div className="relative h-48 md:h-64 bg-gradient-to-r from-indigo-600 to-purple-600 mb-8">
          <img src={heroImg} alt="Hero" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4">
              <h1 className="text-2xl md:text-4xl font-bold mb-2">Welcome Back!</h1>
              <p className="text-lg md:text-xl">User!</p>
            </div>
          </div>
        </div>

        <div className="px-4 md:px-8">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-lg font-semibold">Total Students</h3>
            <p className="text-4xl font-bold text-gray-800">200</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-lg font-semibold">Paid Students</h3>
            <p className="text-4xl font-bold text-green-600">100</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-gray-600 text-lg font-semibold">Unpaid Students</h3>
            <p className="text-4xl font-bold text-red-600">100</p>
          </div>
        </div>

        {/* Summary Section */}
        <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl md:text-2xl font-bold mb-4">This Month Summary</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-gray-600 text-lg font-semibold">Expected Collection</p>
              <p className="text-3xl font-bold text-gray-800">₹30000</p>
            </div>
            <div>
              <p className="text-gray-600 text-lg font-semibold">Pending Amount</p>
              <p className="text-3xl font-bold text-orange-600">₹18000</p>
            </div>
            <div>
              <p className="text-gray-600 text-lg font-semibold">Collected</p>
              <p className="text-3xl font-bold text-green-600">₹12000</p>
            </div>
          </div>
        </div>

        {/* Unpaid Students Table */}
        <div className="bg-white p-4 md:p-6 rounded-lg shadow mb-8 overflow-x-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-4 gap-4">
            <h2 className="text-lg md:text-xl font-bold">Unpaid Students</h2>
            <div className="flex flex-wrap gap-2 items-center">
              <div className="relative">
                <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
                </svg>
                <select 
                  value={selectedClass} 
                  onChange={(e) => setSelectedClass(e.target.value)}
                  className="pl-9 pr-3 py-2 text-sm border rounded-lg appearance-none bg-white"
                >
                  <option value="All">All Classes</option>
                  <option value="10">Class 10</option>
                  <option value="9">Class 9</option>
                  <option value="8">Class 8</option>
                </select>
              </div>
              <div className="relative">
                <svg className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input type="text" placeholder="Search" className="pl-9 pr-3 py-2 text-sm border rounded-lg" />
              </div>
            </div>
          </div>
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3">Name</th>
                <th className="text-left py-3">Class</th>
                <th className="text-left py-3">MonthlyFee</th>
                <th className="text-left py-3">FeeStatus</th>
                <th className="text-left py-3">Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map(student => (
                <tr key={student.id} className="border-b">
                  <td className="py-3">{student.name}</td>
                  <td className="py-3">{student.class}</td>
                  <td className="py-3">₹{student.fee}</td>
                  <td className="py-3">
                    {editingRow === student.id ? (
                      <select 
                        value={tempStatus} 
                        onChange={(e) => setTempStatus(e.target.value)}
                        className="px-2 py-1 text-sm border rounded"
                      >
                        <option value="Unpaid">Unpaid</option>
                        <option value="Paid">Paid</option>
                      </select>
                    ) : (
                      <span className={student.status === 'Paid' ? 'text-green-600' : 'text-red-600'}>
                        {student.status}
                      </span>
                    )}
                  </td>
                  <td className="py-3">
                    <button 
                      onClick={() => handleEdit(student.id)}
                      className="px-3 py-1 bg-indigo-600 text-white text-sm rounded hover:bg-indigo-700"
                    >
                      {editingRow === student.id ? 'Save' : 'Edit'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Quick Access */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-4">Quick Access</h3>
            <button className="w-full bg-indigo-600 text-white py-2 rounded mb-2">Add Student</button>
            <button className="w-full bg-indigo-600 text-white py-2 rounded mb-2">Mark Attendance</button>
            <button className="w-full bg-indigo-600 text-white py-2 rounded">View Unpaid</button>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-4">Today's Attendance</h3>
            <p className="text-gray-600">Present: <span className="font-bold">18</span></p>
            <p className="text-gray-600">Absent: <span className="font-bold">10</span></p>
            <p className="text-gray-600">Not Mark: <span className="font-bold">03</span></p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="font-bold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              <div>
                <p className="font-semibold">Rahul Roy</p>
                <p className="text-sm text-gray-600">Just Now - Present</p>
              </div>
              <div>
                <p className="font-semibold">Amit Pani</p>
                <p className="text-sm text-gray-600">new added - Paid</p>
              </div>
            </div>
          </div>
        </div>
        </div>
      </main>
    </div>
  )
}

export default Dashboard
