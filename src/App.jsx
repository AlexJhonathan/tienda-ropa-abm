import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Home from './pages/Home'
import Productos from './pages/Productos'
import Ventas from './pages/Ventas'
import { ProductosProvider } from './context/ProductosContext'

function App() {
  return <ProductosProvider><BrowserRouter><Routes><Route element={<Layout />}><Route path="/" element={<Home />} /><Route path="/productos" element={<Productos />} /><Route path="/ventas" element={<Ventas />} /><Route path="/dashboard" element={<Dashboard />} /></Route></Routes></BrowserRouter></ProductosProvider>
}

export default App
