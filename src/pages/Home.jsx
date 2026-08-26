import Button from '../components/common/Button'

function Home() {
  return <section className="home-page"><div className="eyebrow">PANEL DE CONTROL</div><h1>Hola, Admin <span>👋</span></h1><p className="page-lead">Todo lo que necesitás para gestionar tu tienda, en un solo lugar.</p><div className="welcome-panel"><div><span className="panel-kicker">TU ESPACIO DE TRABAJO</span><h2>Empezá a organizar tu negocio</h2><p>Administrá tus productos, registrá ventas y conocé el estado de tu tienda.</p><Button>Explorar productos <span>→</span></Button></div><div className="panel-shape" aria-hidden="true"><span>+</span></div></div><div className="quick-grid"><div><span className="quick-icon green">▦</span><strong>Productos</strong><p>Gestioná tu catálogo</p></div><div><span className="quick-icon orange">↗</span><strong>Ventas</strong><p>Registrá tus operaciones</p></div><div><span className="quick-icon blue">◒</span><strong>Dashboard</strong><p>Visualizá tus métricas</p></div></div></section>
}

export default Home