import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

const ListaProductos = () => {
  const navigate = useNavigate();
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  // Cargar productos desde Firestore
  useEffect(() => {
    const getProductos = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, 'productos'));
        const productosList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setProductos(productosList);
      } catch (err) {
        console.error("Error al cargar productos:", err);
        setError('Error al cargar los productos');
      } finally {
        setLoading(false);
      }
    };

    getProductos();
  }, []);

  // Eliminar producto
  const handleEliminar = async (id, nombre) => {
    const confirmacion = window.confirm(`¿Estás seguro de eliminar "${nombre}"?`);
    
    if (!confirmacion) return;

    try {
      await deleteDoc(doc(db, 'productos', id));
      setProductos(productos.filter(p => p.id !== id));
      setMensajeExito(`"${nombre}" eliminado correctamente`);
      setTimeout(() => setMensajeExito(''), 3000);
    } catch (err) {
      console.error("Error al eliminar:", err);
      setError('Error al eliminar el producto');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Editar producto (navegar al formulario en modo edición)
  const handleEditar = (producto) => {
    navigate('/nuevo-producto', { state: { productoEditar: producto } });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-accent)' }}>
        <h2>Cargando productos...</h2>
      </div>
    );
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* Encabezado */}
        <div style={styles.header}>
          <p style={styles.subtitle}>Panel de Administración</p>
          <h1 style={styles.title}>Lista de Productos</h1>
          <div style={styles.divider}></div>
          <button 
            onClick={() => navigate('/nuevo-producto')} 
            style={styles.addButton}
          >
            + Agregar Nuevo Producto
          </button>
        </div>

        {/* Mensajes */}
        {mensajeExito && (
          <div style={styles.successMessage}>{mensajeExito}</div>
        )}
        {error && (
          <div style={styles.errorMessage}>{error}</div>
        )}

        {/* Tabla de productos */}
        {productos.length === 0 ? (
          <p style={styles.emptyMessage}>No hay productos registrados</p>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Imagen</th>
                  <th style={styles.th}>Nombre</th>
                  <th style={styles.th}>Categoría</th>
                  <th style={styles.th}>Precio</th>
                  <th style={styles.th}>Stock</th>
                  <th style={styles.th}>Oferta</th>
                  <th style={styles.th}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {productos.map((producto) => (
                  <tr key={producto.id} style={styles.tr}>
                    <td style={styles.td}>
                      <img 
                        src={producto.imagen} 
                        alt={producto.nombre}
                        style={styles.thumbnail}
                        onError={(e) => e.target.src = 'https://placehold.co/50x50/cccccc/666666?text=?'}
                      />
                    </td>
                    <td style={styles.td}>{producto.nombre}</td>
                    <td style={styles.td}>{producto.categoria}</td>
                    <td style={styles.td}>${producto.precio?.toLocaleString() || '0'}</td>
                    <td style={styles.td}>{producto.stock}</td>
                    <td style={styles.td}>
                      {producto.oferta ? (
                        <span style={styles.badge}>SÍ</span>
                      ) : (
                        <span style={styles.noBadge}>NO</span>
                      )}
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button 
                          onClick={() => handleEditar(producto)}
                          style={styles.editButton}
                          title="Editar"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleEliminar(producto.id, producto.nombre)}
                          style={styles.deleteButton}
                          title="Eliminar"
                        >
                          🗑️
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '3rem 2rem',
    backgroundColor: 'var(--color-beige)',
    minHeight: '80vh',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  subtitle: {
    color: 'var(--color-accent)',
    fontSize: '0.9rem',
    letterSpacing: '3px',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  title: {
    color: 'var(--color-primary)',
    fontSize: '2.5rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  divider: {
    width: '60px',
    height: '3px',
    backgroundColor: 'var(--color-accent)',
    margin: '1rem auto 2rem',
  },
  addButton: {
    backgroundColor: 'var(--color-teal)',
    color: 'white',
    padding: '0.8rem 1.5rem',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: '0.9rem',
    letterSpacing: '1px',
  },
  tableContainer: {
    overflowX: 'auto',
    backgroundColor: 'var(--color-white)',
    borderRadius: '8px',
    boxShadow: 'var(--shadow-soft)',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
  },
  th: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '1rem',
    textAlign: 'left',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  tr: {
    borderBottom: '1px solid #eee',
  },
  td: {
    padding: '1rem',
    fontSize: '0.9rem',
  },
  thumbnail: {
    width: '50px',
    height: '50px',
    objectFit: 'cover',
    borderRadius: '4px',
  },
  badge: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  },
  noBadge: {
    backgroundColor: '#e0e0e0',
    color: '#666',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
  },
  editButton: {
    backgroundColor: 'transparent',
    border: '1px solid var(--color-teal)',
    padding: '0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  deleteButton: {
    backgroundColor: 'transparent',
    border: '1px solid #dc3545',
    padding: '0.5rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
  },
  successMessage: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '1rem',
    borderRadius: '4px',
    textAlign: 'center',
    border: '1px solid #c3e6cb',
    marginBottom: '2rem',
  },
  errorMessage: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem',
    borderRadius: '4px',
    textAlign: 'center',
    border: '1px solid #f5c6cb',
    marginBottom: '2rem',
  },
  emptyMessage: {
    textAlign: 'center',
    padding: '3rem',
    color: 'var(--color-secondary)',
    fontSize: '1.1rem',
  },
};

export default ListaProductos;