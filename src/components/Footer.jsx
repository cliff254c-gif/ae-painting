import { useState, useEffect } from 'react';
import TarjetaContacto from './TarjetaContacto';

const teamMembers = [
  {
    name: 'Cristhian Mauricio',
    role: 'Director General',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=CM',
  },
  {
    name: 'Ana García',
    role: 'Jefa de Proyectos',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=AG',
  },
  {
    name: 'Carlos López',
    role: 'Supervisor Técnico',
    photo: 'https://placehold.co/80x80/1a1a1a/d4af37?text=CL',
  },
];

const Footer = () => {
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
    <footer style={styles.footer}>
      <div style={styles.container}>
        {/* Tarjetas de contacto (al inicio del footer) */}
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

        {/* Separador */}
        <div style={styles.divider}></div>

        {/* Información de la empresa */}
        <div style={styles.companyInfo}>
          <h2 style={styles.logo}>
            A&E <span style={styles.logoAccent}>Painting</span>
          </h2>
          <p style={styles.text}>Servicios Premium de Pintura, Electricidad y Plomería</p>
          <p style={styles.text}> Av. Principal 123, Ciudad</p>
          <p style={styles.text}> +1 234 567 890</p>
          <p style={styles.text}>✉️ contacto@aepainting.com</p>
          <p style={styles.copyright}>© 2026 A&E Painting. Todos los derechos reservados.</p>
        </div>

        {/* Tarjetas del equipo */}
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
  divider: {
    height: '1px',
    backgroundColor: 'rgba(212, 175, 55, 0.3)',
    margin: '2rem 0',
  },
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

export default Footer;