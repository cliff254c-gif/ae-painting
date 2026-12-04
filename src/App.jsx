// npm run dev
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';

// Páginas públicas
import Inicio from './pages/Inicio';
import Servicios from './pages/Servicios';
import ServicioDetalle from './pages/ServicioDetalle';
import Carrito from './pages/Carrito';
import Contacto from './pages/Contacto';
import Productos from './pages/Productos';

// Páginas de Autenticación
import Login from './pages/Auth/Login';
import Registro from './pages/Auth/Registro';

// Páginas protegidas
import NuevoProducto from './pages/NuevoProducto';
import ListaProductos from './pages/ListaProductos';
import NuevoCupon from './pages/NuevoCupon'; // 👈 NUEVO
import ListaCupones from './pages/ListaCupones'; // 👈 NUEVO

// Componente para proteger rutas
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {/* Rutas Públicas */}
        <Route index element={<Inicio />} />
        <Route path="servicios" element={<Servicios />} />
        <Route path="servicio/:id" element={<ServicioDetalle />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="contacto" element={<Contacto />} />
        <Route path="productos" element={<Productos />} />

        {/* Rutas de Autenticación */}
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />

        {/* 🔒 Rutas Protegidas: Productos */}
        <Route 
          path="nuevo-producto" 
          element={
            <ProtectedRoute>
              <NuevoProducto />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="lista-productos" 
          element={
            <ProtectedRoute>
              <ListaProductos />
            </ProtectedRoute>
          } 
        />

        {/* 🔒 Rutas Protegidas: Cupones */}
        <Route 
          path="nuevo-cupon" 
          element={
            <ProtectedRoute>
              <NuevoCupon />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="lista-cupones" 
          element={
            <ProtectedRoute>
              <ListaCupones />
            </ProtectedRoute>
          } 
        />
      </Route>
    </Routes>
  );
}

export default App;