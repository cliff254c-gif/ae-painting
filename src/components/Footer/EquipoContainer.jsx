const teamMembers = [
  {
    name: 'Cristhian Perez',
    role: 'Director General',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=CP',
  },
  {
    name: 'Pedro Paramo',
    role: 'Sub - director General',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=PP',
  },
  {
    name: 'Gabriel Rolon',
    role: 'Supervisor Ventas',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=GR',
  },
];

const EquipoContainer = () => {
  return (
    <div style={styles.teamSection}>
      <h3 style={styles.teamTitle}>Nuestro Equipo</h3>
      <div style={styles.teamCards}>
        {teamMembers.map((member) => (
          <div key={member.name} style={styles.card}>
            <img 
              src={member.photo} 
              alt={member.name} 
              style={styles.photo} 
            />
            <h4 style={styles.memberName}>{member.name}</h4>
            <p style={styles.memberRole}>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  teamSection: {
    textAlign: 'center',
  },
  teamTitle: {
    color: 'var(--color-accent)',
    fontSize: '1.5rem',
    marginBottom: '2rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
  },
  teamCards: {
    display: 'flex',
    justifyContent: 'center',
    gap: '2rem',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius)',
    width: '180px',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    transition: 'var(--transition)',
  },
  photo: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    margin: '0 auto 1rem',
    border: '2px solid var(--color-accent)',
  },
  memberName: {
    color: 'var(--color-white)',
    fontSize: '1rem',
    marginBottom: '0.3rem',
  },
  memberRole: {
    color: 'var(--color-accent)',
    fontSize: '0.85rem',
    fontStyle: 'italic',
  },
};

export default EquipoContainer;