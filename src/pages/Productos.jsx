import { useState } from 'react'
import Button from '../components/common/Button'
import InputField from '../components/common/InputField'
import Modal from '../components/common/Modal'
import Table from '../components/common/Table'
import { useProductos } from '../context/ProductosContext'
import { useVentas } from '../context/VentasContext'

const categories = ['Remeras', 'Pantalones', 'Camperas', 'Vestidos', 'Calzado', 'Accesorios']
const sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
const emptyForm = { nombre: '', categoria: '', talla: '', color: '', precio: '', stock: '' }

function validate(form) {
	const errors = {}
	if (!form.nombre.trim()) errors.nombre = 'El nombre es obligatorio.'
	else if (form.nombre.trim().length < 2) errors.nombre = 'Debe tener al menos 2 caracteres.'
	if (!form.categoria) errors.categoria = 'Seleccioná una categoría.'
	if (!form.talla) errors.talla = 'Seleccioná una talla.'
	if (!form.color.trim()) errors.color = 'El color es obligatorio.'
	if (form.precio === '' || Number.isNaN(Number(form.precio)) || Number(form.precio) <= 0) errors.precio = 'Debe ser un número mayor a 0.'
	if (form.stock === '' || !Number.isInteger(Number(form.stock)) || Number(form.stock) < 0) errors.stock = 'Debe ser un entero mayor o igual a 0.'
	return errors
}

function ProductForm({ product, onSave, onCancel }) {
	const [form, setForm] = useState(product || emptyForm)
	const [errors, setErrors] = useState({})
	const updateField = (event) => setForm({ ...form, [event.target.name]: event.target.value })
	const submit = (event) => {
		event.preventDefault()
		const nextErrors = validate(form)
		if (Object.keys(nextErrors).length) { setErrors(nextErrors); return }
		onSave({ ...form, nombre: form.nombre.trim(), color: form.color.trim(), precio: Number(form.precio), stock: Number(form.stock) })
	}

	return <form onSubmit={submit} className="product-form">
		<div className="form-grid"><InputField label="Nombre" id="nombre" name="nombre" value={form.nombre} onChange={updateField} error={errors.nombre} placeholder="Ej: Remera básica" />
			<InputField label="Color" id="color" name="color" value={form.color} onChange={updateField} error={errors.color} placeholder="Ej: Blanco" />
			<label className="field" htmlFor="categoria"><span className="field-label">Categoría</span><select className={`field-input ${errors.categoria ? 'field-input-error' : ''}`} id="categoria" name="categoria" value={form.categoria} onChange={updateField}><option value="">Seleccionar categoría</option>{categories.map((category) => <option key={category}>{category}</option>)}</select>{errors.categoria && <span className="field-error">{errors.categoria}</span>}</label>
			<label className="field" htmlFor="talla"><span className="field-label">Talla</span><select className={`field-input ${errors.talla ? 'field-input-error' : ''}`} id="talla" name="talla" value={form.talla} onChange={updateField}><option value="">Seleccionar talla</option>{sizes.map((size) => <option key={size}>{size}</option>)}</select>{errors.talla && <span className="field-error">{errors.talla}</span>}</label>
			<InputField label="Precio" id="precio" name="precio" type="number" min="0" step="0.01" value={form.precio} onChange={updateField} error={errors.precio} placeholder="0" />
			<InputField label="Stock" id="stock" name="stock" type="number" min="0" step="1" value={form.stock} onChange={updateField} error={errors.stock} placeholder="0" />
		</div><div className="form-actions"><Button variant="secondary" onClick={onCancel}>Cancelar</Button><Button type="submit">Guardar producto</Button></div>
	</form>
}

function Productos() {
	const { products, addProduct, updateProduct, removeProduct } = useProductos()
	const { sales } = useVentas()
	const [search, setSearch] = useState('')
	const [isModalOpen, setIsModalOpen] = useState(false)
	const [editingProduct, setEditingProduct] = useState(null)
	const filteredProducts = products.filter((product) => `${product.nombre} ${product.categoria}`.toLowerCase().includes(search.toLowerCase()))
	const openNew = () => { setEditingProduct(null); setIsModalOpen(true) }
	const openEdit = (product) => { setEditingProduct(product); setIsModalOpen(true) }
	const closeModal = () => setIsModalOpen(false)
	const saveProduct = (product) => { editingProduct ? updateProduct(product) : addProduct(product); closeModal() }
	const deleteProduct = (product) => {
		if (sales.some((sale) => sale.productoId === product.id)) { window.alert('No se puede eliminar un producto que tiene ventas asociadas.'); return }
		if (window.confirm(`¿Eliminar "${product.nombre}"?`)) removeProduct(product.id)
	}
	const columns = [
		{ key: 'nombre', label: 'Producto' }, { key: 'categoria', label: 'Categoría' }, { key: 'talla', label: 'Talla' }, { key: 'color', label: 'Color' },
		{ key: 'precio', label: 'Precio', render: (product) => `$ ${product.precio.toLocaleString('es-AR')}` },
		{ key: 'stock', label: 'Stock', render: (product) => <span className={product.stock < 5 ? 'stock-cell-low' : ''}>{product.stock}{product.stock < 5 && <small className="stock-badge">Stock bajo</small>}</span> },
		{ key: 'actions', label: 'Acciones', render: (product) => <div className="table-actions"><button type="button" className="action-edit" onClick={() => openEdit(product)}>Editar</button><button type="button" className="action-delete" onClick={() => deleteProduct(product)}>Eliminar</button></div> },
	]

	return <section className="products-page"><div className="products-heading"><div><div className="eyebrow">CATÁLOGO</div><h1>Productos</h1><p>Administrá el catálogo de tu tienda.</p></div><Button onClick={openNew}>+ Nuevo producto</Button></div><div className="products-toolbar"><div className="search-box"><span>⌕</span><input aria-label="Buscar productos" value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por nombre o categoría..." /></div><span className="product-count">{filteredProducts.length} productos</span></div><Table columns={columns} rows={filteredProducts} emptyMessage="No se encontraron productos." /><Modal title={editingProduct ? 'Editar producto' : 'Nuevo producto'} isOpen={isModalOpen} onClose={closeModal}><ProductForm product={editingProduct} onSave={saveProduct} onCancel={closeModal} /></Modal></section>
}

export default Productos