const TarjetaContacto = ({ contacto }) => {
  return (
    <div style={styles.card}>
      <img 
        src={contacto.foto} 
        alt={contacto.nombre} 
        style={styles.foto}
      />
      <h4 style={styles.nombre}>{contacto.nombre}</h4>
      <p style={styles.puesto}>{contacto.puesto}</p>
      <a href={`mailto:${contacto.email}`} style={styles.email}>
        {contacto.email}
      </a>
    </div>
  );
};

const styles = {
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius)',
    textAlign: 'center',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    transition: 'var(--transition)',
    minWidth: '200px',
  },
  foto: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    margin: '0 auto 1rem',
    border: '2px solid var(--color-accent)',
  },
  nombre: {
    color: 'var(--color-white)',
    fontSize: '1.1rem',
    marginBottom: '0.5rem',
    fontFamily: 'var(--font-title)',
  },
  puesto: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    fontStyle: 'italic',
    marginBottom: '0.8rem',
  },
  email: {
    color: 'var(--color-secondary)',
    fontSize: '0.85rem',
    textDecoration: 'none',
    transition: 'var(--transition)',
  },
};

export default TarjetaContacto;