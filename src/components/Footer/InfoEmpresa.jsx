const InfoEmpresa = () => {
  return (
    <div style={styles.companyInfo}>
      <h2 style={styles.logo}>
        A&E <span style={styles.logoAccent}>Painting</span>
      </h2>
      <p style={styles.text}>Servicios Premium de Pintura, Electricidad y Plomería</p>
      <p style={styles.text}>📍 Av. Jujuy y Hipolito Yrigoyen</p>
      <p style={styles.text}>📞 +54 11 5095-3662</p>
      <p style={styles.text}>✉️ contacto@aepainting.com</p>
      <p style={styles.copyright}>© 2026 A&E Painting. Todos los derechos reservados.</p>
    </div>
  );
};

const styles = {
  companyInfo: {
    textAlign: 'center',
    marginBottom: '3rem',
    paddingBottom: '2rem',
    borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
  },
  logo: {
    fontSize: '2.5rem',
    marginBottom: '0.5rem',
    fontFamily: 'var(--font-title)',
    color: 'var(--color-white)',
  },
  logoAccent: {
    color: 'var(--color-accent)',
  },
  text: {
    color: 'var(--color-secondary)',
    marginBottom: '0.5rem',
    fontSize: '0.95rem',
  },
  copyright: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    marginTop: '1rem',
    letterSpacing: '1px',
  },
};

export default InfoEmpresa;