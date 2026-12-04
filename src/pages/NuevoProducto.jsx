import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { doc, setDoc, collection, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import FormularioProducto from '../components/FormularioProducto/FormularioProducto';

const NuevoProducto = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Detectar si venimos en modo edición
  const productoEditar = location.state?.productoEditar;
  const esEdicion = Boolean(productoEditar);

  const [productoId, setProductoId] = useState(null);

  const [datosForm, setDatosForm] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    imagen: '',
    categoria: 'Pintura',
    stock: '',
    oferta: false
  });

  const [loading, setLoading] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(false);
  const [error, setError] = useState('');

  // Cargar datos del producto si estamos en modo edición
  useEffect(() => {
    if (productoEditar) {
      setProductoId(productoEditar.id);
      setDatosForm({
        nombre: productoEditar.nombre || '',
        descripcion: productoEditar.descripcion || '',
        precio: productoEditar.precio || '',
        imagen: productoEditar.imagen || '',
        categoria: productoEditar.categoria || 'Pintura',
        stock: productoEditar.stock || '',
        oferta: productoEditar.oferta || false
      });
    }
  }, [productoEditar]);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setDatosForm({
      ...datosForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    setMensajeExito(false);

    // === VALIDACIONES ===
    if (!datosForm.nombre.trim()) {
      return setError('El nombre es obligatorio');
    }
    if (!datosForm.descripcion.trim()) {
      return setError('La descripción es obligatoria');
    }
    if (!datosForm.precio || Number(datosForm.precio) <= 0) {
      return setError('El precio debe ser mayor a 0');
    }
    if (!datosForm.stock || Number(datosForm.stock) < 0) {
      return setError('El stock no puede ser negativo');
    }
    if (!datosForm.imagen.trim()) {
      return setError('La imagen es obligatoria');
    }

    setLoading(true);

    try {
      if (esEdicion && productoId) {
        // === MODO EDICIÓN: Actualizar documento existente ===
        await updateDoc(doc(db, 'productos', productoId), {
          nombre: datosForm.nombre.trim(),
          descripcion: datosForm.descripcion.trim(),
          precio: Number(datosForm.precio),
          imagen: datosForm.imagen.trim(),
          categoria: datosForm.categoria,
          stock: Number(datosForm.stock),
          oferta: datosForm.oferta
        });
      } else {
        // === MODO CREAR: Crear nuevo documento ===
        const nuevoId = Date.now().toString();
        await setDoc(doc(collection(db, 'productos'), nuevoId), {
          nombre: datosForm.nombre.trim(),
          descripcion: datosForm.descripcion.trim(),
          precio: Number(datosForm.precio),
          imagen: datosForm.imagen.trim(),
          categoria: datosForm.categoria,
          stock: Number(datosForm.stock),
          oferta: datosForm.oferta
        });
      }

      // Éxito
      setLoading(false);
      setMensajeExito(true);

      // Limpiar formulario
      setDatosForm({
        nombre: '',
        descripcion: '',
        precio: '',
        imagen: '',
        categoria: 'Pintura',
        stock: '',
        oferta: false
      });

      // Ocultar mensaje después de 3 segundos y volver a la lista
      setTimeout(() => {
        setMensajeExito(false);
        if (esEdicion) {
          navigate('/lista-productos');
        }
      }, 2000);
    } catch (err) {
      console.error("Error al guardar producto:", err);
      setError('Error al guardar el producto. Intentá de nuevo.');
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    if (esEdicion) {
      navigate('/lista-productos');
    } else {
      navigate('/productos');
    }
  };

  return (
    <section style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ 
          color: 'var(--color-accent)', 
          fontSize: '0.9rem', 
          letterSpacing: '3px', 
          textTransform: 'uppercase'
        }}>
          Gestión de Inventario
        </p>
        <h1 style={{ 
          color: 'var(--color-primary)', 
          fontSize: '2.5rem',
          fontFamily: 'var(--font-title)'
        }}>
          {esEdicion ? 'Editar Producto' : 'Nuevo Producto'}
        </h1>
        <div style={{ 
          width: '60px', 
          height: '3px', 
          backgroundColor: 'var(--color-accent)', 
          margin: '1rem auto'
        }}></div>
      </div>

      {mensajeExito && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '1rem',
          borderRadius: '4px',
          textAlign: 'center',
          border: '1px solid #c3e6cb',
          marginBottom: '2rem',
          maxWidth: '24rem',
          margin: '0 auto 2rem'
        }}>
          ¡{esEdicion ? 'Producto actualizado' : 'Producto agregado'} exitosamente!
        </div>
      )}

      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '1rem',
          borderRadius: '4px',
          textAlign: 'center',
          border: '1px solid #f5c6cb',
          marginBottom: '2rem',
          maxWidth: '24rem',
          margin: '0 auto 2rem'
        }}>
          {error}
        </div>
      )}

      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        loading={loading}
      />

      <div style={{ textAlign: 'center', marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          onClick={handleCancelar} 
          style={{
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
            border: '2px solid var(--color-primary)',
            padding: '0.8rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            fontSize: '0.85rem'
          }}
        >
          {esEdicion ? 'Cancelar edición' : 'Ver todos los productos'}
        </button>

        {esEdicion && (
          <button 
            onClick={() => navigate('/nuevo-producto')} 
            style={{
              backgroundColor: 'var(--color-teal)',
              color: 'white',
              border: 'none',
              padding: '0.8rem 1.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '0.85rem'
            }}
          >
            + Crear otro producto
          </button>
        )}
      </div>
    </section>
  );
};

export default NuevoProducto;