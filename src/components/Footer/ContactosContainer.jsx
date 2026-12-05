const contactos = [
  {
    id: 1,
    nombre: 'Cristhian Mauricio',
    cargo: 'Director General',
    email: 'cristhian@aepainting.com',
  },
  {
    id: 2,
    nombre: 'Ana García',
    cargo: 'Jefa de Proyectos',
    email: 'ana.garcia@aepainting.com',
  },
  {
    id: 3,
    nombre: 'Carlos López',
    cargo: 'Supervisor Técnico',
    email: 'carlos.lopez@aepainting.com',
  },
];

const ContactosContainer = () => {
  return (
    <div style={styles.contactSection}>
      <h3 style={styles.contactTitle}>Equipo de Contacto</h3>
      <div style={styles.contactList}>
        {contactos.map((contacto) => (
          <div key={contacto.id} style={styles.contactItem}>
            <span style={styles.contactIcon}>👤</span>
            <div style={styles.contactInfo}>
              <strong style={styles.contactName}>{contacto.nombre}</strong>
              <span style={styles.contactRole}>{contacto.cargo}</span>
            </div>
            <a href={`mailto:${contacto.email}`} style={styles.contactEmail}>
              {contacto.email}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  contactSection: {
    textAlign: 'center',
  },
  contactTitle: {
    color: 'var(--color-accent)',
    fontSize: '1.3rem',
    marginBottom: '1.5rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-title)',
  },
  contactList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    maxWidth: '600px',
    margin: '0 auto',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    padding: '0.8rem 1.2rem',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 'var(--border-radius)',
    border: '1px solid rgba(212, 175, 55, 0.15)',
    transition: 'var(--transition)',
  },
  contactIcon: {
    fontSize: '1.5rem',
  },
  contactInfo: {
    flex: 1,
    textAlign: 'left',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.2rem',
  },
  contactName: {
    color: 'var(--color-white)',
    fontSize: '0.95rem',
  },
  contactRole: {
    color: 'var(--color-accent)',
    fontSize: '0.8rem',
    fontStyle: 'italic',
  },
  contactEmail: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    textDecoration: 'none',
    transition: 'var(--transition)',
  },
};

export default ContactosContainer;