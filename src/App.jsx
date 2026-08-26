import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Ventas from './pages/Ventas'
import { ProductosProvider } from './context/ProductosContext'
import { VentasProvider } from './context/VentasContext'

function App() {
  return <ProductosProvider><VentasProvider><BrowserRouter><Routes><Route element={<Layout />}><Route path="/" element={<Home />} /><Route path="/productos" element={<Productos />} /><Route path="/ventas" element={<Ventas />} /><Route path="/dashboard" element={<Dashboard />} /></Route></Routes></BrowserRouter></VentasProvider></ProductosProvider>
}

export default App
