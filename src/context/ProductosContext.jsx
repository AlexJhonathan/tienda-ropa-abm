import { createContext, useContext, useReducer } from 'react'

const initialProducts = [
  { id: 1, nombre: 'Remera básica', categoria: 'Remeras', talla: 'M', color: 'Blanco', precio: 12990, stock: 10 },
  { id: 2, nombre: 'Jean recto clásico', categoria: 'Pantalones', talla: 'L', color: 'Azul denim', precio: 38990, stock: 4 },
  { id: 3, nombre: 'Campera puffer', categoria: 'Camperas', talla: 'S', color: 'Verde oliva', precio: 64990, stock: 7 },
  { id: 4, nombre: 'Vestido midi floral', categoria: 'Vestidos', talla: 'M', color: 'Rosa', precio: 42990, stock: 3 },
  { id: 5, nombre: 'Zapatillas urbanas', categoria: 'Calzado', talla: 'XL', color: 'Negro', precio: 55990, stock: 13 },
]

function productsReducer(products, action) {
  switch (action.type) {
    case 'add':
      return [...products, { ...action.product, id: products.reduce((highestId, product) => Math.max(highestId, product.id), 0) + 1 }]
    case 'update':
      return products.map((product) => product.id === action.product.id ? action.product : product)
    case 'remove':
      return products.filter((product) => product.id !== action.id)
    case 'adjustStock':
      return products.map((product) => product.id === action.productId ? { ...product, stock: product.stock + action.delta } : product)
    default:
      return products
  }
}

const ProductosContext = createContext(null)

export function ProductosProvider({ children }) {
  const [products, dispatch] = useReducer(productsReducer, initialProducts)

  const addProduct = (product) => dispatch({ type: 'add', product })
  const updateProduct = (product) => dispatch({ type: 'update', product })
  const removeProduct = (id) => dispatch({ type: 'remove', id })
  const adjustStock = (productId, delta) => dispatch({ type: 'adjustStock', productId, delta })

  return <ProductosContext.Provider value={{ products, addProduct, updateProduct, removeProduct, adjustStock }}>{children}</ProductosContext.Provider>
}

// El provider y su hook forman una única API de contexto.
// eslint-disable-next-line react-refresh/only-export-components
export function useProductos() {
  const context = useContext(ProductosContext)
  if (!context) throw new Error('useProductos debe utilizarse dentro de ProductosProvider')
  return context
}