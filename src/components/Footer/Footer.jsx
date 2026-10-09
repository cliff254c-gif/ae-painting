import ContactosContainer from './ContactosContainer';
import InfoEmpresa from './InfoEmpresa';
import EquipoContainer from './EquipoContainer';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <ContactosContainer />
        <div style={styles.divider}></div>  
        <InfoEmpresa />
        <EquipoContainer />
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '3rem 0 2rem',
    borderTop: '3px solid var(--color-accent)',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  divider: {
    height: '1px',
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    margin: '2rem 0',
  },
};

export default Footer;