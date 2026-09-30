import { useState, useEffect } from 'react';
import TarjetaProducto from '../components/TarjetaProducto';

const Servicios = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        setLoading(true);
        const response = await fetch('/productos.json');
        if (!response.ok) {
          throw new Error('Error al cargar los servicios');
        }
        const data = await response.json();
        setProductos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductos();
  }, []);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2 style={{ color: 'var(--color-accent)' }}>Cargando servicios...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem' }}>
        <h2 style={{ color: 'red' }}>Error: {error}</h2>
      </div>
    );
  }

  return (
    <section style={{ padding: '3rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <p style={{ 
          color: 'var(--color-accent)', 
          fontSize: '0.9rem', 
          letterSpacing: '3px', 
          textTransform: 'uppercase',
          marginBottom: '0.5rem'
        }}>
          Nuestros Servicios
        </p>
        <h1 style={{ 
          color: 'var(--color-primary)', 
          fontSize: '2.5rem',
          fontFamily: 'var(--font-title)'
        }}>
          Soluciones Integrales
        </h1>
        <p style={{ color: 'var(--color-secondary)', marginTop: '1rem' }}>
          Pintura, Electricidad y Plomería con la más alta calidad
        </p>
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '2rem' 
      }}>
        {productos.map((producto) => (
          <TarjetaProducto key={producto.id} producto={producto} />
        ))}
      </div>
    </section>
  );
};

export default Servicios;