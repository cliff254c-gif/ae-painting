import { useState, useEffect } from 'react';
import { collection, getDocs, orderBy, query } from 'firebase/firestore';
import { db } from '../../firebase';

const EquipoContainer = () => {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEquipo = async () => {
      try {
        setLoading(true);
        const q = query(collection(db, 'equipo'), orderBy('orden'));
        const querySnapshot = await getDocs(q);
        const miembros = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        setTeamMembers(miembros);
      } catch (error) {
        console.error('Error al cargar el equipo:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchEquipo();
  }, []);

  return (
    <div style={styles.teamSection}>
      <h3 style={styles.teamTitle}>Nuestro Equipo</h3>
      
      {loading ? (
        <p style={styles.loadingText}>Cargando equipo...</p>
      ) : (
        <div style={styles.teamCards}>
          {teamMembers.map((member) => (
            <div key={member.id} style={styles.card}>
              <img 
                src={member.foto} 
                alt={member.nombre} 
                style={styles.photo}
                onError={(e) => {
                  e.target.src = 'https://placehold.co/80x80/cccccc/666666?text=?';
                }}
              />
              <h4 style={styles.memberName}>{member.nombre}</h4>
              <p style={styles.memberRole}>{member.cargo}</p>
            </div>
          ))}
        </div>
      )}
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
  loadingText: {
    color: 'var(--color-accent)',
    fontSize: '1rem',
  },
};

export default EquipoContainer;