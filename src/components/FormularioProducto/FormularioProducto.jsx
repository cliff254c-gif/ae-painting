function FormularioProducto({ datosForm, manejarCambio, manejarEnvio, loading }) {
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

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer'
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
        Agregar Nuevo Producto
      </h3>
      
      <div>
        <label style={labelStyle}>Nombre del Producto: *</label>
        <input
          type="text"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
          placeholder="Ej: Pintura Residencial Interior"
          style={inputStyle}
          required
        />
      </div>

      <div>
        <label style={labelStyle}>Descripción: *</label>
        <textarea
          name="descripcion"
          value={datosForm.descripcion}
          onChange={manejarCambio}
          placeholder="Descripción del servicio..."
          style={{ ...inputStyle, minHeight: '80px', resize: 'vertical' }}
          required
        />
      </div>

      <div style={{ display: 'flex', gap: '1rem' }}>
        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Precio: *</label>
          <input
            type="number"
            name="precio"
            value={datosForm.precio}
            onChange={manejarCambio}
            placeholder="Ej: 150000"
            style={inputStyle}
            min="1"
            required
          />
        </div>

        <div style={{ flex: 1 }}>
          <label style={labelStyle}>Stock: *</label>
          <input
            type="number"
            name="stock"
            value={datosForm.stock}
            onChange={manejarCambio}
            placeholder="Ej: 25"
            style={inputStyle}
            min="0"
            required
          />
        </div>
      </div>

      <div>
        <label style={labelStyle}>Categoría: *</label>
        <select
          name="categoria"
          value={datosForm.categoria}
          onChange={manejarCambio}
          style={selectStyle}
        >
          <option value="Pintura">Pintura</option>
          <option value="Electricidad">Electricidad</option>
          <option value="Plomería">Plomería</option>
        </select>
      </div>

      <div>
        <label style={labelStyle}>Imagen (URL): *</label>
        <input
          type="text"
          name="imagen"
          value={datosForm.imagen}
          onChange={manejarCambio}
          placeholder="https://ejemplo.com/imagen.jpg"
          style={inputStyle}
          required
        />
        {datosForm.imagen && (
          <img 
            src={datosForm.imagen} 
            alt="Vista previa" 
            style={{ 
              width: '100%', 
              height: '120px', 
              objectFit: 'cover', 
              borderRadius: '4px', 
              marginTop: '0.5rem' 
            }}
            onError={(e) => e.target.style.display = 'none'}
          />
        )}
      </div>

      <div style={checkboxContainerStyle}>
        <input
          type="checkbox"
          name="oferta"
          checked={datosForm.oferta}
          onChange={manejarCambio}
          id="oferta"
          style={{ width: '18px', height: '18px', cursor: 'pointer' }}
        />
        <label htmlFor="oferta" style={{ ...labelStyle, cursor: 'pointer', margin: 0 }}>
          Marcar como OFERTA (aparece en la home)
        </label>
      </div>

      <button type="submit" style={buttonStyle} disabled={loading}>
        {loading ? 'Guardando...' : 'Guardar Producto'}
      </button>
    </form>
  );
}

export default FormularioProducto;