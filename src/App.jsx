// npm run dev
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Inicio from './pages/Inicio';
import Servicios from './pages/Servicios';
import ServicioDetalle from './pages/ServicioDetalle';
import Carrito from './pages/Carrito';
import Contacto from './pages/Contacto';
import NuevoProducto from './pages/NuevoProducto'; // 👈 NUEVO IMPORT

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="servicio/:id" element={<ServicioDetalle />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="nuevo-producto" element={<NuevoProducto />} /> {/* 👈 NUEVA RUTA */}
      </Route>
    </Routes>
  );
}

export default App;