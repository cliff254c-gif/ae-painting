function FormularioCupon({ datosForm, manejarCambio, manejarEnvio, loading }) {
  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '28rem',
    margin: '2rem auto',
    padding: '2rem',
    border: '1px solid #ddd',
    borderRadius: '8px',
    gap: '16px',
    backgroundColor: 'var(--color-white)',
    boxShadow: 'var(--shadow-soft)'
  };

  const labelStyle = {
    color: 'var(--color-primary)',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    textTransform: 'uppercase',
    letterSpacing: '1px'
  };

  const inputStyle = {
    padding: '0.8rem',
    border: '1px solid rgba(212, 175, 55, 0.3)',
    borderRadius: '4px',
    fontSize: '1rem',
    backgroundColor: 'var(--color-beige)',
    width: '100%',
    boxSizing: 'border-box'
  };

  const buttonStyle = {
    backgroundColor: loading ? '#999' : 'var(--color-teal)',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    cursor: loading ? 'not-allowed' : 'pointer'
  };

  const checkboxContainerStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  };

  return (
    <form style={formStyle} onSubmit={manejarEnvio}>
      <h3 style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-title)', textAlign: 'center', margin: 0 }}>
        Agregar Nuevo Cupón
      </h3>
      
      <div>
        <label style={labelStyle}>Código del Cupón: *</label>
        <input
          type="text"
          name="codigo"
          value={datosForm.codigo}
          onChange={manejarCambio}
          placeholder="Ej: BIENVENIDO"
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Porcentaje de Descuento: *</label>
        <input
          type="number"
          name="porcentaje"
          value={datosForm.porcentaje}
          onChange={manejarCambio}
          placeholder="Ej: 15"
          style={inputStyle}
          min="1"
          max="100"
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Descripción: *</label>
        <textarea
          name="descripcion"
          value={datosForm.descripcion}
          onChange={manejarCambio}
          placeholder="Descripción del cupón..."
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Fecha de Vencimiento: *</label>
        <input
          type="date"
          name="fechaVencimiento"
          value={datosForm.fechaVencimiento}
          onChange={manejarCambio}
          style={inputStyle}
          required
        />
      </div>

      <div style={checkboxContainerStyle}>
        <input
          type="checkbox"
          name="activo"
          checked={datosForm.activo}
          onChange={manejarCambio}
          id="activo"
          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
        />
        <label htmlFor="activo" style={{ ...labelStyle, cursor: 'pointer', margin: 0 }}>
          Cupón activo (disponible para usar)
        </label>
      </div>

      <button type="submit" style={buttonStyle} disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar Cupón'}
      </button>
    </form>
  );
}

export default FormularioCupon;