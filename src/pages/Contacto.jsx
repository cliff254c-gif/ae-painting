import { useState, useRef } from 'react';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const Contacto = () => {
  const [loading, setLoading] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef(null);

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    
    // Obtener valores del formulario
    const formData = new FormData(e.target);
    const datos = {
      nombre: formData.get('nombre').trim(),
      email: formData.get('email').trim(),
      telefono: formData.get('telefono').trim(),
      servicio: formData.get('servicio'),
      mensaje: formData.get('mensaje').trim(),
    };

    // Validaciones
    if (!datos.nombre || !datos.email || !datos.servicio || !datos.mensaje) {
      setError('Por favor completá todos los campos obligatorios');
      return;
    }

    setError('');
    setLoading(true);

    try {
      // Guardar en Firestore
      await addDoc(collection(db, 'mensajes'), {
        ...datos,
        fecha: serverTimestamp(),
        leido: false
      });

      // Éxito
      setMensajeExito(true);
      formRef.current.reset();

      // Ocultar mensaje después de 4 segundos
      setTimeout(() => setMensajeExito(false), 4000);
    } catch (err) {
      console.error('Error al enviar:', err);
      setError('Hubo un error al enviar el mensaje. Intentá de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section style={styles.container}>
      {/* Header de la sección */}
      <div style={styles.header}>
        <p style={styles.subtitle}>Hablemos</p>
        <h1 style={styles.title}>Contacto</h1>
        <div style={styles.divider}></div>
        <p style={styles.description}>
          ¿Tenés un proyecto en mente? Contanos qué necesitás y te ayudamos a hacerlo realidad.
        </p>
      </div>

      <div style={styles.content}>
        {/* Información de contacto */}
        <div style={styles.infoColumn}>
          <div style={styles.infoCard}>
            <div style={styles.iconContainer}>📍</div>
            <h3 style={styles.infoTitle}>Dirección</h3>
            <p style={styles.infoText}>Av. Jujuy y Hipolito Yrigoyen</p>
            <p style={styles.infoText}>Ciudad, Buenos Aires</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.iconContainer}>📞</div>
            <h3 style={styles.infoTitle}>Teléfono</h3>
            <p style={styles.infoText}>+54 11 5095-3662</p>
            <p style={styles.infoText}>Lun a Vie: 9:00 - 18:00</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.iconContainer}>✉️</div>
            <h3 style={styles.infoTitle}>Email</h3>
            <p style={styles.infoText}>contacto@aepainting.com</p>
            <p style={styles.infoText}>ventas@aepainting.com</p>
          </div>

          <div style={styles.infoCard}>
            <div style={styles.iconContainer}>🕐</div>
            <h3 style={styles.infoTitle}>Horarios</h3>
            <p style={styles.infoText}>Lunes a Viernes: 9:00 - 18:00</p>
            <p style={styles.infoText}>Sábados: 9:00 - 13:00</p>
          </div>
        </div>

        {/* Formulario */}
        <div style={styles.formColumn}>
          <div style={styles.formContainer}>
            <h2 style={styles.formTitle}>Envianos un mensaje</h2>

            {/* Mensaje de éxito */}
            {mensajeExito && (
              <div style={styles.successMessage}>
                ✅ ¡Mensaje enviado con éxito! Nos contactaremos pronto.
              </div>
            )}

            {/* Mensaje de error */}
            {error && (
              <div style={styles.errorMessage}>
                ⚠️ {error}
              </div>
            )}

            <form 
              ref={formRef}
              onSubmit={handleFormSubmit} 
              style={styles.form}
            >
              <div style={styles.formGroup}>
                <label style={styles.label}>Nombre completo *</label>
                <input
                  type="text"
                  name="nombre"
                  required
                  disabled={loading}
                  style={styles.input}
                  placeholder="Tu nombre"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Email *</label>
                <input
                  type="email"
                  name="email"
                  required
                  disabled={loading}
                  style={styles.input}
                  placeholder="tucorreo@ejemplo.com"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Teléfono</label>
                <input
                  type="tel"
                  name="telefono"
                  disabled={loading}
                  style={styles.input}
                  placeholder="+54 11 1234-5678"
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Servicio de interés *</label>
                <select
                  name="servicio"
                  required
                  disabled={loading}
                  style={styles.input}
                >
                  <option value="">Seleccioná un servicio</option>
                  <option value="pintura">Pintura</option>
                  <option value="electricidad">Electricidad</option>
                  <option value="plomeria">Plomería</option>
                  <option value="otro">Otro</option>
                </select>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Mensaje *</label>
                <textarea
                  name="mensaje"
                  required
                  disabled={loading}
                  rows="5"
                  style={{ ...styles.input, resize: 'vertical' }}
                  placeholder="Contanos qué necesitás..."
                />
              </div>

              <button 
                type="submit" 
                style={{
                  ...styles.submitButton,
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span style={styles.spinner}></span>
                    Enviando...
                  </>
                ) : (
                  'Enviar mensaje'
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '4rem 2rem',
  },
  header: {
    textAlign: 'center',
    marginBottom: '4rem',
  },
  subtitle: {
    color: 'var(--color-accent)',
    letterSpacing: '3px',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    marginBottom: '0.5rem',
  },
  title: {
    color: 'var(--color-primary)',
    fontSize: '3rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  divider: {
    width: '60px',
    height: '3px',
    backgroundColor: 'var(--color-accent)',
    margin: '0 auto 1.5rem',
  },
  description: {
    color: 'var(--color-secondary)',
    fontSize: '1.1rem',
    maxWidth: '600px',
    margin: '0 auto',
    lineHeight: '1.6',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr',
    gap: '3rem',
    alignItems: 'start',
  },
  infoColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  infoCard: {
    backgroundColor: 'var(--color-white)',
    padding: '1.5rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    boxShadow: 'var(--shadow-soft)',
  },
  iconContainer: {
    fontSize: '2rem',
    marginBottom: '0.8rem',
  },
  infoTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.2rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '0.5rem',
  },
  infoText: {
    color: 'var(--color-secondary)',
    fontSize: '0.95rem',
    margin: '0.2rem 0',
  },
  formColumn: {
    backgroundColor: 'var(--color-white)',
    padding: '2.5rem',
    borderRadius: 'var(--border-radius)',
    boxShadow: 'var(--shadow-medium)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
  },
  formContainer: {
    width: '100%',
  },
  formTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.8rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '2rem',
    textAlign: 'center',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  label: {
    color: 'var(--color-primary)',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
  input: {
    padding: '0.8rem 1rem',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: 'var(--border-radius)',
    fontSize: '1rem',
    fontFamily: 'var(--font-primary)',
    backgroundColor: 'var(--color-beige)',
    color: 'var(--color-primary)',
    transition: 'var(--transition)',
    outline: 'none',
  },
  submitButton: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    border: 'none',
    padding: '1rem 2rem',
    fontSize: '1rem',
    fontWeight: 'bold',
    borderRadius: 'var(--border-radius)',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    transition: 'var(--transition)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.8rem',
    marginTop: '1rem',
  },
  spinner: {
    width: '16px',
    height: '16px',
    border: '2px solid var(--color-primary)',
    borderTop: '2px solid transparent',
    borderRadius: '50%',
    display: 'inline-block',
    animation: 'spin 1s linear infinite',
  },
  // 👇 Nuevos estilos para mensajes
  successMessage: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '1rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid #c3e6cb',
    marginBottom: '1.5rem',
    textAlign: 'center',
    fontSize: '0.95rem',
  },
  errorMessage: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '1rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid #f5c6cb',
    marginBottom: '1.5rem',
    textAlign: 'center',
    fontSize: '0.95rem',
  },
};

export default Contacto;