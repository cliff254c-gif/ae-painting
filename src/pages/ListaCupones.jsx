import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { collection, getDocs, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';

const ListaCupones = () => {
  const navigate = useNavigate();
  const [cupones, setCupones] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [mensajeExito, setMensajeExito] = useState('');

  // Cargar cupones desde Firestore
  useEffect(() => {
    const getCupones = async () => {
      try {
        setLoading(true);
        const querySnapshot = await getDocs(collection(db, 'cupones'));
        const cuponesList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setCupones(cuponesList);
      } catch (err) {
        console.error("Error al cargar cupones:", err);
        setError('Error al cargar los cupones');
      } finally {
        setLoading(false);
      }
    };

    getCupones();
  }, []);

  // Eliminar cupón
  const handleEliminar = async (id, codigo) => {
    const confirmacion = window.confirm(`¿Estás seguro de eliminar el cupón "${codigo}"?`);
    
    if (!confirmacion) return;

    try {
      await deleteDoc(doc(db, 'cupones', id));
      setCupones(cupones.filter(c => c.id !== id));
      setMensajeExito(`Cupón "${codigo}" eliminado correctamente`);
      setTimeout(() => setMensajeExito(''), 3000);
    } catch (err) {
      console.error("Error al eliminar:", err);
      setError('Error al eliminar el cupón');
      setTimeout(() => setError(''), 3000);
    }
  };

  // Editar cupón
  const handleEditar = (cupon) => {
    navigate('/nuevo-cupon', { state: { cuponEditar: cupon } });
  };

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--color-accent)' }}>
        <h2>Cargando cupones...</h2>
      </div>
    );
  }

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* Encabezado */}
        <div style={styles.header}>
          <p style={styles.subtitle}>Panel de Administración</p>
          <h1 style={styles.title}>Lista de Cupones</h1>
          <div style={styles.divider}></div>
          <button 
            onClick={() => navigate('/nuevo-cupon')} 
            style={styles.addButton}
          >
            + Agregar Nuevo Cupón
          </button>
        </div>

        {/* Mensajes */}
        {mensajeExito && (
          <div style={styles.successMessage}>{mensajeExito}</div>
        )}
        {error && (
          <div style={styles.errorMessage}>{error}</div>
        )}

        {/* Tabla de cupones */}
        {cupones.length === 0 ? (
          <p style={styles.emptyMessage}>No hay cupones registrados</p>
        ) : (
          <div style={styles.tableContainer}>
            <table style={styles.table}>
              <thead>
                <tr>
                  <th style={styles.th}>Código</th>
                  <th style={styles.th}>Descuento</th>
                  <th style={styles.th}>Descripción</th>
                  <th style={styles.th}>Vencimiento</th>
                  <th style={styles.th}>Estado</th>
                  <th style={styles.th}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {cupones.map((cupon) => (
                  <tr key={cupon.id} style={styles.tr}>
                    <td style={styles.td}>
                      <strong style={{ color: 'var(--color-accent)', fontSize: '1.1rem' }}>
                        {cupon.codigo}
                      </strong>
                    </td>
                    <td style={styles.td}>
                      <span style={styles.discountBadge}>
                        {cupon.porcentaje}%
                      </span>
                    </td>
                    <td style={styles.td}>{cupon.descripcion}</td>
                    <td style={styles.td}>{cupon.fechaVencimiento}</td>
                    <td style={styles.td}>
                      {cupon.activo ? (
                        <span style={styles.activeBadge}>Activo</span>
                      ) : (
                        <span style={styles.inactiveBadge}>Inactivo</span>
                      )}
                    </td>
                    <td style={styles.td}>
                      <div style={styles.actions}>
                        <button 
                          onClick={() => handleEditar(cupon)}
                          style={styles.editButton}
                          title="Editar"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleEliminar(cupon.id, cupon.codigo)}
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
  discountBadge: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
  activeBadge: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
  },
  inactiveBadge: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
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

export default ListaCupones;