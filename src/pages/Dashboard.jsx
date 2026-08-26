import Table from '../components/common/Table'
import { useProductos } from '../context/ProductosContext'
import { useVentas } from '../context/VentasContext'

const money = (value) => `$ ${value.toLocaleString('es-AR')}`

function Dashboard() {
	const { products } = useProductos()
	const { sales } = useVentas()
	const lowStockProducts = products.filter((product) => product.stock < 5)
	const totalRevenue = sales.reduce((total, sale) => total + sale.precioTotal, 0)
	const productById = Object.fromEntries(products.map((product) => [product.id, product]))
	const soldByProduct = Object.values(sales.reduce((summary, sale) => {
		const product = productById[sale.productoId]
		const key = sale.productoId
		const current = summary[key] || { id: key, nombre: sale.productoNombre || product?.nombre || 'Producto no disponible', categoria: sale.categoria || product?.categoria || 'Sin categoría', sold: 0 }
		current.sold += sale.cantidad
		summary[key] = current
		return summary
	}, {})).sort((first, second) => second.sold - first.sold).slice(0, 5)
	const categoryTotals = sales.reduce((totals, sale) => {
		const category = sale.categoria || productById[sale.productoId]?.categoria || 'Sin categoría'
		totals[category] = (totals[category] || 0) + sale.cantidad
		return totals
	}, {})
	const categoryEntries = Object.entries(categoryTotals).sort((first, second) => second[1] - first[1])
	const highestCategoryTotal = Math.max(...categoryEntries.map((entry) => entry[1]), 1)
	const productColumns = [{ key: 'nombre', label: 'Producto' }, { key: 'categoria', label: 'Categoría' }, { key: 'sold', label: 'Unidades vendidas' }]

	return <section className="dashboard-page"><div className="eyebrow">RESUMEN</div><h1>Dashboard</h1><p className="dashboard-lead">Una vista general del rendimiento de tu tienda.</p><div className="dashboard-cards"><div className="dashboard-card"><span className="dashboard-card-icon green">▦</span><span>Productos</span><strong>{products.length}</strong><small>en catálogo</small></div><div className="dashboard-card"><span className="dashboard-card-icon orange">↗</span><span>Ventas realizadas</span><strong>{sales.length}</strong><small>operaciones registradas</small></div><div className="dashboard-card"><span className="dashboard-card-icon blue">$</span><span>Ingresos totales</span><strong>{money(totalRevenue)}</strong><small>acumulado</small></div><div className="dashboard-card"><span className="dashboard-card-icon red">!</span><span>Stock bajo</span><strong>{lowStockProducts.length}</strong><small>productos para revisar</small></div></div><div className="dashboard-grid"><section className="dashboard-section"><div className="section-heading"><div><h2>Top 5 productos más vendidos</h2><p>Unidades vendidas por producto</p></div></div><Table columns={productColumns} rows={soldByProduct} emptyMessage="Todavía no hay ventas registradas." /></section><section className="dashboard-section"><div className="section-heading"><div><h2>Ventas por categoría</h2><p>Distribución de unidades vendidas</p></div></div><div className="category-chart">{categoryEntries.map(([category, total]) => <div className="category-row" key={category}><div className="category-label"><span>{category}</span><strong>{total}</strong></div><div className="category-track"><span style={{ width: `${(total / highestCategoryTotal) * 100}%` }} /></div></div>)}</div></section></div><section className="dashboard-section alerts-section"><div className="section-heading"><div><h2>Alertas de stock</h2><p>Productos con menos de 5 unidades disponibles</p></div><span className="alert-count">{lowStockProducts.length} alertas</span></div>{lowStockProducts.length ? <div className="alert-list">{lowStockProducts.map((product) => <div className="alert-item" key={product.id}><span className="alert-dot">!</span><div><strong>{product.nombre}</strong><span>{product.categoria}</span></div><b>{product.stock} {product.stock === 1 ? 'unidad' : 'unidades'}</b></div>)}</div> : <p className="empty-alerts">No hay productos con stock bajo.</p>}</section></section>
}

export default Dashboard