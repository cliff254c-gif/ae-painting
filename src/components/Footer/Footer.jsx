import ContactosContainer from './ContactosContainer';
import InfoEmpresa from './InfoEmpresa';
import EquipoContainer from './EquipoContainer';

const Footer = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* 👇 1. Equipo (arriba) */}
        <EquipoContainer />
        
        {/* 👇 Separador grande */}
        <div style={styles.bigDivider}></div>
        
        {/* 👇 2. Info de la empresa (en el medio, destacada) */}
        <InfoEmpresa />
        
        {/* 👇 Separador grande */}
        <div style={styles.bigDivider}></div>
        
        {/* 👇 3. Contactos (al final, más compacto) */}
        <ContactosContainer />
        
        {/* 👇 Copyright al final */}
        <p style={styles.copyright}>
          © 2026 A&E Painting. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    padding: '3rem 0 1rem',
    borderTop: '3px solid var(--color-accent)',
    marginTop: '4rem',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  bigDivider: {
    height: '1px',
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    margin: '3rem 0',
    maxWidth: '80%',
    marginLeft: 'auto',
    marginRight: 'auto',
  },
  copyright: {
    textAlign: 'center',
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    marginTop: '2rem',
    letterSpacing: '1px',
  },
};

export default Footer;