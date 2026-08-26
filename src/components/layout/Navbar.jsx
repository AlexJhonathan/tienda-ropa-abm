function Navbar({ onMenuClick }) {
  return (
    <header className="navbar">
      <button className="menu-button" type="button" onClick={onMenuClick} aria-label="Abrir menú">☰</button>
      <div className="navbar-title"><span className="brand-mark">T</span><span>Tienda de Ropa</span></div>
      <div className="user-area"><span className="user-name">Admin</span><span className="avatar">A</span></div>
    </header>
  )
}

export default Navbar