import { createContext, useContext, useReducer } from 'react'
import { useProductos } from './ProductosContext'
import { getLocalDate } from '../utils/date'

const today = getLocalDate()

const initialSales = [
  { id: 1, cliente: 'María González', fecha: today, productoId: 1, productoNombre: 'Remera básica', categoria: 'Remeras', cantidad: 2, precioUnitario: 12990, precioTotal: 25980 },
  { id: 2, cliente: 'Lucas Fernández', fecha: today, productoId: 3, productoNombre: 'Campera puffer', categoria: 'Camperas', cantidad: 1, precioUnitario: 64990, precioTotal: 64990 },
  { id: 3, cliente: 'Sofía Rodríguez', fecha: today, productoId: 5, productoNombre: 'Zapatillas urbanas', categoria: 'Calzado', cantidad: 2, precioUnitario: 55990, precioTotal: 111980 },
]

function salesReducer(sales, action) {
  switch (action.type) {
    case 'add':
      return [...sales, { ...action.sale, id: sales.reduce((highestId, sale) => Math.max(highestId, sale.id), 0) + 1 }]
    case 'update':
      return sales.map((sale) => sale.id === action.sale.id ? action.sale : sale)
    case 'remove':
      return sales.filter((sale) => sale.id !== action.id)
    default:
      return sales
  }
}

const VentasContext = createContext(null)

export function VentasProvider({ children }) {
  const { products, adjustStock } = useProductos()
  const [sales, dispatch] = useReducer(salesReducer, initialSales)

  const withProductSnapshot = (sale) => {
    const product = products.find((item) => item.id === sale.productoId)
    return { ...sale, productoNombre: product?.nombre || sale.productoNombre || 'Producto no disponible', categoria: product?.categoria || sale.categoria || 'Sin categoría' }
  }
  const addSale = (sale) => { const nextSale = withProductSnapshot(sale); adjustStock(nextSale.productoId, -nextSale.cantidad); dispatch({ type: 'add', sale: nextSale }) }
  const updateSale = (sale) => {
    const previousSale = sales.find((item) => item.id === sale.id)
    const nextSale = previousSale && previousSale.productoId === sale.productoId
      ? { ...sale, productoNombre: previousSale.productoNombre, categoria: previousSale.categoria }
      : withProductSnapshot(sale)
    if (previousSale) {
      adjustStock(previousSale.productoId, previousSale.cantidad)
      adjustStock(nextSale.productoId, -nextSale.cantidad)
    }
    dispatch({ type: 'update', sale: nextSale })
  }
  const removeSale = (id) => {
    const sale = sales.find((item) => item.id === id)
    if (sale) adjustStock(sale.productoId, sale.cantidad)
    dispatch({ type: 'remove', id })
  }

  return <VentasContext.Provider value={{ sales, products, addSale, updateSale, removeSale }}>{children}</VentasContext.Provider>
}

// El provider y su hook forman una única API de contexto.
// eslint-disable-next-line react-refresh/only-export-components
export function useVentas() {
  const context = useContext(VentasContext)
  if (!context) throw new Error('useVentas debe utilizarse dentro de VentasProvider')
  return context
}