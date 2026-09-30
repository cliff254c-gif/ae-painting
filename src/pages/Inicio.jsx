import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import TarjetaProducto from '../components/TarjetaProducto';

const Inicio = () => {
  const [destacados, setDestacados] = useState([]);
  const [loading, setLoading] = useState(true);

  // Cargar servicios destacados (los primeros 3 del JSON)
  useEffect(() => {
    const fetchDestacados = async () => {
      try {
        const response = await fetch('/productos.json');
        const data = await response.json();
        // Tomamos solo los primeros 3 para la home
        setDestacados(data.slice(0, 3));
      } catch (error) {
        console.error("Error al cargar destacados:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDestacados();
  }, []);

  return (
    <div>
      {/* ===== HERO SECTION ===== */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <p style={styles.heroSubtitle}>SERVICIOS PREMIUM</p>
          <h1 style={styles.heroTitle}>
            A&E <span style={{ color: 'var(--color-accent)' }}>Painting</span>
          </h1>
          <p style={styles.heroDescription}>
            Transformamos espacios con elegancia y precisión. <br />
            Expertos en Pintura, Electricidad y Plomería.
          </p>
          <Link to="/servicios" style={styles.heroButton}>
            Ver Servicios
          </Link>
        </div>
      </section>

      {/* ===== SECCIÓN DE SERVICIOS DESTACADOS ===== */}
      <section style={styles.featuredSection}>
        <div style={styles.sectionHeader}>
          <p style={styles.sectionSubtitle}>Lo mejor de nuestra casa</p>
          <h2 style={styles.sectionTitle}>Servicios Destacados</h2>
          <div style={styles.divider}></div>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center', color: 'var(--color-accent)' }}>Cargando servicios...</p>
        ) : (
          <div style={styles.grid}>
            {destacados.map((producto) => (
              <TarjetaProducto key={producto.id} producto={producto} />
            ))}
          </div>
        )}

        <div style={styles.centerButton}>
          <Link to="/servicios" style={styles.secondaryButton}>
            Ver todos los servicios
          </Link>
        </div>
      </section>

      {/* ===== SECCIÓN INFORMATIVA ===== */}
      <section style={styles.infoSection}>
        <div style={styles.infoGrid}>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>🎨 Pintura</h3>
            <p style={styles.infoText}>Acabados de alta calidad para interiores y exteriores.</p>
          </div>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>⚡ Electricidad</h3>
            <p style={styles.infoText}>Instalaciones seguras y mantenimiento preventivo.</p>
          </div>
          <div style={styles.infoCard}>
            <h3 style={styles.infoTitle}>🔧 Plomería</h3>
            <p style={styles.infoText}>Soluciones rápidas para fugas e instalaciones.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

const styles = {
  // Hero Styles
  hero: {
    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
    minHeight: '80vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
    padding: '2rem',
    color: 'var(--color-white)',
  },
  heroContent: {
    maxWidth: '800px',
  },
  heroSubtitle: {
    color: 'var(--color-accent)',
    letterSpacing: '4px',
    fontSize: '1rem',
    marginBottom: '1rem',
    fontWeight: 'bold',
  },
  heroTitle: {
    fontSize: '4rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1.5rem',
    lineHeight: '1.1',
  },
  heroDescription: {
    fontSize: '1.2rem',
    marginBottom: '2.5rem',
    color: '#e0e0e0',
    lineHeight: '1.6',
  },
  heroButton: {
    display: 'inline-block',
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    padding: '1rem 2.5rem',
    borderRadius: 'var(--border-radius)',
    textDecoration: 'none',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    transition: 'var(--transition)',
  },

  // Featured Section Styles
  featuredSection: {
    padding: '5rem 2rem',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  sectionSubtitle: {
    color: 'var(--color-accent)',
    letterSpacing: '2px',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  sectionTitle: {
    color: 'var(--color-primary)',
    fontSize: '2.5rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  divider: {
    width: '60px',
    height: '3px',
    backgroundColor: 'var(--color-accent)',
    margin: '0 auto',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  centerButton: {
    textAlign: 'center',
    marginTop: '3rem',
  },
  secondaryButton: {
    display: 'inline-block',
    border: '2px solid var(--color-primary)',
    color: 'var(--color-primary)',
    padding: '0.8rem 2rem',
    borderRadius: 'var(--border-radius)',
    textDecoration: 'none',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    transition: 'var(--transition)',
  },

  // Info Section Styles
  infoSection: {
    backgroundColor: 'var(--color-beige)',
    padding: '5rem 2rem',
    borderTop: '1px solid rgba(212, 175, 55, 0.2)',
  },
  infoGrid: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '2rem',
    textAlign: 'center',
  },
  infoCard: {
    padding: '2rem',
    backgroundColor: 'var(--color-white)',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow-soft)',
    border: '1px solid rgba(212, 175, 55, 0.1)',
  },
  infoTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.5rem',
    marginBottom: '1rem',
    fontFamily: 'var(--font-title)',
  },
  infoText: {
    color: 'var(--color-secondary)',
    lineHeight: '1.6',
  },
};

export default Inicio;
