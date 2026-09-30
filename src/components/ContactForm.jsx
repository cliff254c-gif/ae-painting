import { useState } from 'react';

const ContactForm = ({ loading }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    servicio: '',
    mensaje: '',
  });

  const [mensajeEnviado, setMensajeEnviado] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // La lógica de envío real se maneja en el componente padre
    // Este componente solo muestra el estado visual
  };

  if (mensajeEnviado) {
    return (
      <div style={styles.successContainer}>
        <div style={styles.successIcon}>✓</div>
        <h3 style={styles.successTitle}>¡Mensaje enviado!</h3>
        <p style={styles.successText}>
          Nos pondremos en contacto contigo en menos de 24 horas.
        </p>
        <button 
          style={styles.resetButton}
          onClick={() => {
            setMensajeEnviado(false);
            setFormData({
              nombre: '',
              email: '',
              telefono: '',
              servicio: '',
              mensaje: '',
            });
          }}
        >
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <div style={styles.formGroup}>
        <label style={styles.label}>Nombre completo *</label>
        <input
          type="text"
          name="nombre"
          value={formData.nombre}
          onChange={handleChange}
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
          value={formData.email}
          onChange={handleChange}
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
          value={formData.telefono}
          onChange={handleChange}
          disabled={loading}
          style={styles.input}
          placeholder="+54 11 1234-5678"
        />
      </div>

      <div style={styles.formGroup}>
        <label style={styles.label}>Servicio de interés *</label>
        <select
          name="servicio"
          value={formData.servicio}
          onChange={handleChange}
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
          value={formData.mensaje}
          onChange={handleChange}
          required
          disabled={loading}
          rows="5"
          style={{ ...styles.input, resize: 'vertical' }}
          placeholder="Contanos qué necesitás..."
        />
      </div>

      <button 
        type="submit" 
        style={styles.submitButton}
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
  );
};

const styles = {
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
    backgroundColor: 'var(--color-white)',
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
    cursor: 'pointer',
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
    animation: 'spin 1s linear infinite',
    display: 'inline-block',
  },
  successContainer: {
    textAlign: 'center',
    padding: '3rem 2rem',
    backgroundColor: 'var(--color-beige)',
    borderRadius: 'var(--border-radius)',
    border: '2px solid var(--color-accent)',
  },
  successIcon: {
    width: '70px',
    height: '70px',
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2.5rem',
    fontWeight: 'bold',
    margin: '0 auto 1.5rem',
  },
  successTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.8rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  successText: {
    color: 'var(--color-secondary)',
    fontSize: '1.1rem',
    marginBottom: '2rem',
  },
  resetButton: {
    backgroundColor: 'transparent',
    color: 'var(--color-accent)',
    border: '2px solid var(--color-accent)',
    padding: '0.8rem 1.5rem',
    borderRadius: 'var(--border-radius)',
    fontWeight: 'bold',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '1px',
  },
};

export default ContactForm;