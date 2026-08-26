import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Inicio', icon: '⌂' },
  { to: '/productos', label: 'Productos', icon: '▦' },
  { to: '/ventas', label: 'Ventas', icon: '↗' },
  { to: '/dashboard', label: 'Dashboard', icon: '◒' },
]

function Sidebar({ isOpen, onClose }) {
  return (
    <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
      <div className="sidebar-brand"><span className="brand-mark">T</span><div><strong>MODA<span>+</span></strong><small>Gestión interna</small></div></div>
      <nav className="sidebar-nav" aria-label="Navegación principal">
        <p className="nav-caption">MENÚ PRINCIPAL</p>
        {links.map((link) => <NavLink key={link.to} to={link.to} end={link.to === '/'} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'nav-link-active' : ''}`}><span className="nav-icon">{link.icon}</span>{link.label}</NavLink>)}
      </nav>
      <div className="sidebar-footer"><div className="help-icon">?</div><div><strong>¿Necesitás ayuda?</strong><span>Estamos para ayudarte</span></div></div>
    </aside>
  )
}

export default Sidebar