import { useState } from 'react'
import Button from '../components/common/Button'
import InputField from '../components/common/InputField'
import Modal from '../components/common/Modal'
import Table from '../components/common/Table'
import { useVentas } from '../context/VentasContext'
import { getLocalDate } from '../utils/date'

function createEmptyForm() {
	return { cliente: '', fecha: getLocalDate(), productoId: '', cantidad: '' }
}

function validate(form, products, sale) {
	const errors = {}
	const product = products.find((item) => item.id === Number(form.productoId))
	if (!form.cliente.trim()) errors.cliente = 'El cliente es obligatorio.'
	if (!form.fecha) errors.fecha = 'La fecha es obligatoria.'
	else if (form.fecha > getLocalDate()) errors.fecha = 'La fecha no puede ser futura.'
	if (!form.productoId) errors.productoId = 'Seleccioná un producto.'
	if (form.cantidad === '' || !Number.isInteger(Number(form.cantidad)) || Number(form.cantidad) <= 0) errors.cantidad = 'Debe ser un entero mayor a 0.'
	else if (product) {
		const availableStock = product.stock + (sale?.productoId === product.id ? sale.cantidad : 0)
		if (Number(form.cantidad) > availableStock) errors.cantidad = `Stock insuficiente. Disponible: ${availableStock}.`
	}
	return errors
}

function SaleForm({ sale, products, onSave, onCancel }) {
	const [form, setForm] = useState(() => sale ? { cliente: sale.cliente, fecha: sale.fecha, productoId: String(sale.productoId), cantidad: String(sale.cantidad) } : createEmptyForm())
	const [errors, setErrors] = useState({})
	const product = products.find((item) => item.id === Number(form.productoId))
	const keepsOriginalProduct = sale && Number(form.productoId) === sale.productoId
	const price = keepsOriginalProduct ? sale.precioUnitario : product?.precio || 0
	const total = price * (Number(form.cantidad) || 0)
	const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value })
	const submit = (event) => {
		event.preventDefault()
		const nextErrors = validate(form, products, sale)
		if (Object.keys(nextErrors).length) { setErrors(nextErrors); return }
		onSave({ ...(sale || {}), cliente: form.cliente.trim(), fecha: form.fecha, productoId: Number(form.productoId), cantidad: Number(form.cantidad), precioUnitario: price, precioTotal: total })
	}

	return <form onSubmit={submit} className="product-form"><div className="form-grid">
		<InputField label="Cliente" id="cliente" name="cliente" value={form.cliente} onChange={updateField} error={errors.cliente} placeholder="Nombre del cliente" />
		<InputField label="Fecha" id="fecha" name="fecha" type="date" max={getLocalDate()} value={form.fecha} onChange={updateField} error={errors.fecha} />
		<label className="field" htmlFor="productoId"><span className="field-label">Producto</span><select className={`field-input ${errors.productoId ? 'field-input-error' : ''}`} id="productoId" name="productoId" value={form.productoId} onChange={updateField}><option value="">Seleccionar producto</option>{products.map((item) => <option key={item.id} value={item.id} disabled={item.stock === 0}>{item.nombre} ({item.stock === 0 ? 'Sin stock' : `stock: ${item.stock}`})</option>)}</select>{errors.productoId && <span className="field-error">{errors.productoId}</span>}</label>
		<InputField label="Cantidad" id="cantidad" name="cantidad" type="number" min="1" step="1" value={form.cantidad} onChange={updateField} error={errors.cantidad} placeholder="1" />
	</div><div className="sale-summary"><div><span>Precio unitario</span><strong>$ {price.toLocaleString('es-AR')}</strong></div><div><span>Total de venta</span><strong>$ {total.toLocaleString('es-AR')}</strong></div></div><div className="form-actions"><Button variant="secondary" onClick={onCancel}>Cancelar</Button><Button type="submit">Guardar venta</Button></div></form>
}

function Ventas() {
	const { sales, products, addSale, updateSale, removeSale } = useVentas()
	const [search, setSearch] = useState('')
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [editingSale, setEditingSale] = useState(null)
	const filteredSales = sales.filter((sale) => sale.cliente.toLowerCase().includes(search.toLowerCase()))
	const productName = (sale) => sale.productoNombre || products.find((product) => product.id === sale.productoId)?.nombre || 'Producto no disponible'
	const openNew = () => { setEditingSale(null); setIsModalOpen(true) }
	const openEdit = (sale) => { setEditingSale(sale); setIsModalOpen(true) }
	const closeModal = () => setIsModalOpen(false)
	const saveSale = (sale) => { editingSale ? updateSale(sale) : addSale(sale); closeModal() }
	const deleteSale = (sale) => { if (window.confirm(`¿Eliminar la venta de ${sale.cliente}?`)) removeSale(sale.id) }
	const columns = [
		{ key: 'cliente', label: 'Cliente' }, { key: 'fecha', label: 'Fecha' }, { key: 'productoId', label: 'Producto vendido', render: (sale) => productName(sale) }, { key: 'cantidad', label: 'Cantidad' },
		{ key: 'precioUnitario', label: 'Precio unitario', render: (sale) => `$ ${sale.precioUnitario.toLocaleString('es-AR')}` }, { key: 'precioTotal', label: 'Precio total', render: (sale) => <strong>$ {sale.precioTotal.toLocaleString('es-AR')}</strong> },
		{ key: 'actions', label: 'Acciones', render: (sale) => <div className="table-actions"><button type="button" className="action-edit" onClick={() => openEdit(sale)}>Editar</button><button type="button" className="action-delete" onClick={() => deleteSale(sale)}>Eliminar</button></div> },
	]

	return <section className="products-page"><div className="products-heading"><div><div className="eyebrow">OPERACIONES</div><h1>Ventas</h1><p>Registrá y administrá las ventas de tu tienda.</p></div><Button onClick={openNew}>+ Nueva venta</Button></div><div className="products-toolbar"><div className="search-box"><span>⌕</span><input aria-label="Buscar ventas por cliente" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por cliente..." /></div><span className="product-count">{filteredSales.length} ventas</span></div><Table columns={columns} rows={filteredSales} emptyMessage="No se encontraron ventas." /><Modal title={editingSale ? 'Editar venta' : 'Nueva venta'} isOpen={isModalOpen} onClose={closeModal}><SaleForm sale={editingSale} products={products} onSave={saveSale} onCancel={closeModal} /></Modal></section>
}

export default Ventas