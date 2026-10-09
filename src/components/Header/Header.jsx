import NavBar from '../NavBar/NavBar';

const Header = () => {
  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <div style={styles.logoContainer}>
          <h1 style={styles.logo}>
            A&E <span style={styles.logoAccent}>Painting</span>
          </h1>
          <p style={styles.subtitle}>Servicios Premium</p>
        </div>
        <NavBar />
      </div>
    </header>
  );
};

const styles = {
  header: {
    backgroundColor: 'var(--color-primary)',
    padding: '1.5rem 0',
    borderBottom: '2px solid var(--color-accent)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  logo: {
    color: 'var(--color-white)',
    fontSize: '2rem',
    fontFamily: 'var(--font-title)',
    margin: 0,
    letterSpacing: '1px',
  },
  logoAccent: {
    color: 'var(--color-accent)',
  },
  subtitle: {
    color: 'var(--color-secondary)',
    fontSize: '0.8rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    margin: 0,
  },
};

export default Header;