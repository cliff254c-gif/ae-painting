import { Link } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';

const NavBar = () => {
  return (
    <nav style={styles.nav}>
      <ul style={styles.list}>
        <li>
          <Link to="/" style={styles.link}>Inicio</Link>
        </li>
        <li>
          <Link to="/servicios" style={styles.link}>Servicios</Link>
        </li>
        <li>
          <Link to="/contacto" style={styles.link}>Contacto</Link>
        </li>
        <li>
          <Link to="/carrito" style={styles.link}>
            <CartWidget />
          </Link>
        </li>
        <li>
          <Link to="/nuevo-producto" style={styles.link}>Nuevo Producto</Link>
        </li>
      </ul>
    </nav>
  );
};

const styles = {
  nav: {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  list: {
    display: 'flex',
    gap: '2rem',
    listStyle: 'none',
    margin: 0,
    padding: 0,
    alignItems: 'center',
  },
  link: {
    color: 'var(--color-white)',
    textDecoration: 'none',
    fontSize: '0.9rem',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    transition: 'var(--transition)',
  },
};

export default NavBar;