import { useState } from 'react';
import ItemListContainer from '../components/ItemListContainer';
import FadeIn from '../components/FadeIn/FadeIn';

const Productos = () => {
  const [categoriaActiva, setCategoriaActiva] = useState('Todas');
  const [busqueda, setBusqueda] = useState('');

  const categorias = ['Todas', 'Pintura', 'Electricidad', 'Plomería'];

  return (
    <div>
      {/* ===== HERO DE PRODUCTOS ===== */}
      <FadeIn>
        <section style={styles.hero}>
          <div style={styles.heroContent}>
            <p style={styles.heroSubtitle}>CATÁLOGO COMPLETO</p>
            <h1 style={styles.heroTitle}>
              Todos nuestros <span style={{ color: 'var(--color-accent)' }}>servicios</span>
            </h1>
            <p style={styles.heroDescription}>
              Explorá nuestra gama completa de servicios de Pintura, Electricidad y Plomería.
            </p>
          </div>
        </section>
      </FadeIn>

      {/* ===== LISTADO DE PRODUCTOS ===== */}
      <FadeIn delay={0.2}>
        <section style={styles.section}>
          <div style={styles.container}>
            <div style={styles.sectionHeader}>
              <p style={styles.sectionSubtitle}>Disponibles</p>
              <h2 style={styles.sectionTitle}>Nuestros Servicios</h2>
              <div style={styles.divider}></div>
            </div>

            {/* Buscador */}
            <div style={styles.searchContainer}>
              <input
                type="text"
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="🔍 Buscar por nombre..."
                style={styles.searchInput}
              />
              {busqueda && (
                <button 
                  onClick={() => setBusqueda('')} 
                  style={styles.clearSearchBtn}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Filtros por categoría */}
            <div style={styles.filterContainer}>
              {categorias.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategoriaActiva(cat)}
                  style={{
                    ...styles.filterButton,
                    ...(categoriaActiva === cat ? styles.filterButtonActive : {})
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Listado */}
            <ItemListContainer 
              soloOfertas={false} 
              categoria={categoriaActiva}
              busqueda={busqueda}
            />
          </div>
        </section>
      </FadeIn>
    </div>
  );
};

const styles = {
  hero: {
    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
    minHeight: '50vh',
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
    fontSize: '3.5rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1.5rem',
    lineHeight: '1.1',
  },
  heroDescription: {
    fontSize: '1.1rem',
    color: '#e0e0e0',
    lineHeight: '1.6',
  },
  section: {
    padding: '5rem 2rem',
    backgroundColor: 'var(--color-beige)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  sectionHeader: {
    textAlign: 'center',
    marginBottom: '3rem',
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
  searchContainer: {
    position: 'relative',
    maxWidth: '500px',
    margin: '0 auto 2rem',
  },
  searchInput: {
    width: '100%',
    padding: '1rem 1.2rem',
    border: '2px solid var(--color-primary)',
    borderRadius: 'var(--border-radius)',
    fontSize: '1rem',
    backgroundColor: 'var(--color-white)',
    color: 'var(--color-primary)',
    outline: 'none',
    transition: 'var(--transition)',
  },
  clearSearchBtn: {
    position: 'absolute',
    right: '1rem',
    top: '50%',
    transform: 'translateY(-50%)',
    backgroundColor: 'transparent',
    border: 'none',
    color: 'var(--color-primary)',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '0.3rem',
  },
  filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '1rem',
    marginBottom: '2rem',
    flexWrap: 'wrap',
  },
  filterButton: {
    backgroundColor: 'var(--color-white)',
    color: 'var(--color-primary)',
    border: '2px solid var(--color-primary)',
    padding: '0.7rem 1.5rem',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    letterSpacing: '1px',
    transition: 'var(--transition)',
  },
  filterButtonActive: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
  },
};

export default Productos;