import { Link } from 'react-router-dom';

const categorias = [
  {
    id: 1,
    nombre: 'Pintura',
    icono: '🎨',
    descripcion: 'Acabados de alta calidad para interiores y exteriores. Incluye pintura residencial, comercial y acabados especiales con texturas decorativas.',
    color: '#d4af37',
  },
  {
    id: 2,
    nombre: 'Electricidad',
    icono: '⚡',
    descripcion: 'Instalaciones seguras y mantenimiento preventivo. Desde instalaciones completas hasta reparaciones e iluminación LED de última generación.',
    color: '#2c7a7b',
  },
  {
    id: 3,
    nombre: 'Plomería',
    icono: '🔧',
    descripcion: 'Soluciones rápidas para fugas e instalaciones. Reparación de cañerías, instalación de sanitarios y destapaciones las 24 horas.',
    color: '#c05621',
  },
];

const Servicios = () => {
  return (
    <section style={styles.section}>
      <div style={styles.container}>
        {/* ===== ENCABEZADO ===== */}
        <div style={styles.header}>
          <p style={styles.subtitle}>Nuestros Servicios</p>
          <h1 style={styles.title}>Soluciones Integrales</h1>
          <p style={styles.description}>
            Pintura, Electricidad y Plomería con la más alta calidad
          </p>
        </div>

        {/* ===== TARJETAS DE CATEGORÍAS ===== */}
        <div style={styles.grid}>
          {categorias.map((categoria) => (
            <div key={categoria.id} style={styles.card}>
              <div style={styles.icon}>{categoria.icono}</div>
              <h2 style={{ ...styles.cardTitle, color: categoria.color }}>
                {categoria.nombre}
              </h2>
              <p style={styles.cardDescription}>{categoria.descripcion}</p>
              <Link to="/productos" style={styles.cardButton}>
                Ver servicios de {categoria.nombre}
              </Link>
            </div>
          ))}
        </div>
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
    marginBottom: '4rem',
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
  description: {
    color: 'var(--color-secondary)',
    marginTop: '1rem',
    fontSize: '1.1rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '2rem',
  },
  card: {
    backgroundColor: 'var(--color-white)',
    padding: '2.5rem',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow-soft)',
    border: '1px solid rgba(212, 175, 55, 0.1)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    transition: 'var(--transition)',
  },
  icon: {
    fontSize: '4rem',
    marginBottom: '1rem',
  },
  cardTitle: {
    fontSize: '1.8rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  cardDescription: {
    color: 'var(--color-secondary)',
    lineHeight: '1.6',
    marginBottom: '2rem',
    flex: 1,
  },
  cardButton: {
    display: 'inline-block',
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '0.8rem 1.5rem',
    borderRadius: 'var(--border-radius)',
    textDecoration: 'none',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    letterSpacing: '1px',
    transition: 'var(--transition)',
  },
};

export default Servicios;