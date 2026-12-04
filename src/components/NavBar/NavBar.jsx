import { Link, useNavigate } from 'react-router-dom';
import CartWidget from '../CartWidget/CartWidget';
import { useAuth } from '../../context/AuthContext';
import { useState } from 'react';

const NavBar = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/');
    } catch (err) {
      setError('Error al cerrar sesión');
      console.error(err);
    }
  };

  return (
    <nav style={styles.nav}>
      <ul style={styles.list}>
        <li><Link to="/" style={styles.link}>Inicio</Link></li>
        <li><Link to="/servicios" style={styles.link}>Servicios</Link></li>
        <li><Link to="/productos" style={styles.link}>Productos</Link></li>
        <li><Link to="/contacto" style={styles.link}>Contacto</Link></li>
        <li>
          <Link to="/carrito" style={styles.link}>
            <CartWidget />
          </Link>
        </li>

        {/* 👇 Sección de Autenticación */}
        {currentUser ? (
          <>
            <li><Link to="/nuevo-producto" style={styles.link}>Nuevo Prod</Link></li>
            <li><Link to="/lista-productos" style={styles.link}>Lista Prod</Link></li>
            <li><Link to="/nuevo-cupon" style={styles.link}>Nuevo Cupón</Link></li>
            <li><Link to="/lista-cupones" style={styles.link}>Lista Cupones</Link></li>
            <li><span style={styles.userEmail}>{currentUser.email}</span></li>
            <li>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Cerrar Sesión
              </button>
            </li>
          </>
        ) : (
          <li><Link to="/login" style={styles.link}>Iniciar Sesión</Link></li>
        )}
      </ul>

      {error && <div style={styles.error}>{error}</div>}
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
    gap: '1.5rem', // Reduje un poco el gap para que entren los nuevos links
    listStyle: 'none',
    margin: 0,
    padding: 0,
    alignItems: 'center',
    flexWrap: 'wrap', // Agregado para que no se rompa en pantallas chicas
  },
  link: {
    color: 'var(--color-white)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    transition: 'var(--transition)',
  },
  userEmail: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    letterSpacing: '0.5px',
  },
  logoutBtn: {
    backgroundColor: 'transparent',
    color: 'var(--color-white)',
    border: '1px solid var(--color-white)',
    padding: '0.4rem 0.8rem',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '0.85rem',
    letterSpacing: '1px',
    textTransform: 'uppercase',
    transition: 'var(--transition)',
  },
  error: {
    position: 'absolute',
    top: '100%',
    left: 0,
    right: 0,
    backgroundColor: '#fee',
    color: '#c00',
    padding: '0.5rem',
    textAlign: 'center',
    fontSize: '0.85rem',
  },
};

export default NavBar;