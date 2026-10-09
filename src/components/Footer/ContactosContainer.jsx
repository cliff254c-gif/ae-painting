import { useState, useEffect } from 'react';
import TarjetaContacto from '../TarjetaContacto/TarjetaContacto';

const ContactosContainer = () => {
  const [contactos, setContactos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContactos = async () => {
      try {
        const response = await fetch('/contactos.json');
        if (!response.ok) {
          throw new Error('Error al cargar contactos');
        }
        const data = await response.json();
        setContactos(data);
      } catch (error) {
        console.error('Error:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchContactos();
  }, []);

  return (
    <div style={styles.contactSection}>
      <h3 style={styles.contactTitle}>Nuestro Equipo de Contacto</h3>
      {loading ? (
        <p style={styles.loadingText}>Cargando contactos...</p>
      ) : (
        <div style={styles.contactGrid}>
          {contactos.map((contacto) => (
            <TarjetaContacto key={contacto.id} contacto={contacto} />
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  contactSection: {
    textAlign: 'center',
    marginBottom: '3rem',
  },
  contactTitle: {
    color: 'var(--color-accent)',
    fontSize: '1.5rem',
    marginBottom: '2rem',
    letterSpacing: '2px',
    textTransform: 'uppercase',
    fontFamily: 'var(--font-title)',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '2rem',
    justifyContent: 'center',
  },
  loadingText: {
    color: 'var(--color-accent)',
    fontSize: '1rem',
  },
};

export default ContactosContainer;