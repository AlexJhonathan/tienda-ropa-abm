import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Navbar from './Navbar'
import Sidebar from './Sidebar'

function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return <div className="app-shell"><Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} /><div className="main-shell"><Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} /><main className="page-content"><Outlet /></main><Footer /></div></div>
}

export default Layout