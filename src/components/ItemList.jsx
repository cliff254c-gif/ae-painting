// src/components/ItemList/ItemList.jsx
import { Link } from 'react-router-dom';

const ItemList = ({ producto }) => {
  return (
    <div style={styles.card}>
      <img 
        src={producto.imagen} 
        alt={producto.nombre}
        style={styles.image}
        onError={(e) => {
          e.target.src = 'https://placehold.co/300x300/cccccc/666666?text=Sin+Imagen';
        }}
      />
      <div style={styles.content}>
        <h3 style={styles.title}>{producto.nombre}</h3>
        <p style={styles.description}>{producto.descripcion}</p>
        <div style={styles.footer}>
          <span style={styles.price}>
            ${producto.precio ? producto.precio.toLocaleString() : '0'}
          </span>
          {producto.oferta && <span style={styles.badge}>OFERTA</span>}
        </div>
        <Link to={`/servicio/${producto.id}`} style={styles.button}>
          Ver más
        </Link>
      </div>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'var(--color-white)',
    borderRadius: 'var(--border-radius)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-soft)',
    border: '1px solid rgba(212, 175, 55, 0.1)',
    transition: 'var(--transition)',
    display: 'flex',
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  content: {
    padding: '1.5rem',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  title: {
    color: 'var(--color-primary)',
    fontSize: '1.2rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '0.5rem',
  },
  description: {
    color: 'var(--color-secondary)',
    fontSize: '0.9rem',
    lineHeight: '1.5',
    marginBottom: '1rem',
    flex: 1,
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
  },
  price: {
    color: 'var(--color-accent)',
    fontSize: '1.3rem',
    fontWeight: 'bold',
  },
  badge: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    padding: '0.3rem 0.8rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: 'bold',
    letterSpacing: '1px',
  },
  button: {
    display: 'block',
    textAlign: 'center',
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '0.8rem',
    borderRadius: 'var(--border-radius)',
    textDecoration: 'none',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    fontSize: '0.85rem',
    letterSpacing: '1px',
    transition: 'var(--transition)',
  },
};

export default ItemList;