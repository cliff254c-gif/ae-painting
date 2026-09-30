import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ServicioDetalle = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        setLoading(true);
        const response = await fetch('/productos.json');
        if (!response.ok) {
          throw new Error('Error al cargar el servicio');
        }
        const data = await response.json();
        const encontrado = data.find((p) => p.id === parseInt(id));
        
        if (encontrado) {
          setProducto(encontrado);
        } else {
          setError('Servicio no encontrado');
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducto();
  }, [id]);

  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <h2 style={styles.loadingText}>Cargando servicio...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.errorContainer}>
        <h2 style={styles.errorText}>Error: {error}</h2>
        <Link to="/servicios" style={styles.link}>
          Volver al catálogo
        </Link>
      </div>
    );
  }

  if (!producto) {
    return (
      <div style={styles.errorContainer}>
        <h2 style={styles.errorText}>Servicio no encontrado</h2>
        <Link to="/servicios" style={styles.link}>
          Volver al catálogo
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(producto);
    alert(`"${producto.title}" agregado al carrito`);
  };

  return (
    <section style={styles.container}>
      <Link to="/servicios" style={styles.backLink}>
        ← Volver al catálogo
      </Link>

      <div style={styles.content}>
        <div style={styles.imageContainer}>
          <img 
            src={producto.image} 
            alt={producto.title} 
            style={styles.image}
          />
        </div>

        <div style={styles.info}>
          <span style={styles.category}>{producto.category}</span>
          <h1 style={styles.title}>{producto.title}</h1>
          <p style={styles.description}>{producto.description}</p>
          
          <div style={styles.priceSection}>
            <span style={styles.priceLabel}>Precio:</span>
            <span style={styles.price}>{formatearPrecio(producto.price)}</span>
          </div>

          <div style={styles.features}>
            <h3 style={styles.featuresTitle}>Incluye:</h3>
            <ul style={styles.featuresList}>
              <li>✓ Diagnóstico inicial sin cargo</li>
              <li>✓ Materiales de primera calidad</li>
              <li>✓ Garantía de 6 meses</li>
              <li>✓ Limpieza final incluida</li>
            </ul>
          </div>

          <button style={styles.addButton} onClick={handleAddToCart}>
            Añadir al carrito
          </button>
        </div>
      </div>
    </section>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '3rem 2rem',
  },
  backLink: {
    color: 'var(--color-accent)',
    textDecoration: 'none',
    fontSize: '1rem',
    marginBottom: '2rem',
    display: 'inline-block',
    transition: 'var(--transition)',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '3rem',
    alignItems: 'start',
  },
  imageContainer: {
    backgroundColor: 'var(--color-white)',
    borderRadius: 'var(--border-radius)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-medium)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
  },
  image: {
    width: '100%',
    height: 'auto',
    display: 'block',
  },
  info: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  category: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    textTransform: 'uppercase',
    letterSpacing: '3px',
    fontWeight: 'bold',
  },
  title: {
    color: 'var(--color-primary)',
    fontSize: '2.5rem',
    fontFamily: 'var(--font-title)',
    margin: 0,
  },
  description: {
    color: 'var(--color-secondary)',
    fontSize: '1.1rem',
    lineHeight: '1.8',
    margin: 0,
  },
  priceSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '1.5rem',
    backgroundColor: 'var(--color-beige)',
    borderRadius: 'var(--border-radius)',
    border: '2px solid var(--color-accent)',
  },
  priceLabel: {
    color: 'var(--color-secondary)',
    fontSize: '1rem',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  price: {
    color: 'var(--color-primary)',
    fontSize: '2rem',
    fontWeight: 'bold',
    fontFamily: 'var(--font-title)',
  },
  features: {
    backgroundColor: 'var(--color-white)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
  },
  featuresTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.2rem',
    marginBottom: '1rem',
    fontFamily: 'var(--font-title)',
  },
  featuresList: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  addButton: {
    backgroundColor: 'var(--color-teal)',
    color: 'var(--color-white)',
    border: 'none',
    padding: '1.2rem 2rem',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    transition: 'var(--transition)',
  },
  loadingContainer: {
    textAlign: 'center',
    padding: '5rem 2rem',
  },
  loadingText: {
    color: 'var(--color-accent)',
    fontSize: '1.5rem',
  },
  errorContainer: {
    textAlign: 'center',
    padding: '5rem 2rem',
  },
  errorText: {
    color: 'red',
    fontSize: '1.5rem',
    marginBottom: '2rem',
  },
  link: {
    color: 'var(--color-accent)',
    textDecoration: 'none',
    fontSize: '1rem',
    fontWeight: 'bold',
  },
};

export default ServicioDetalle;