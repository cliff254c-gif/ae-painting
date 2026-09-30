// En src/components/FormularioProducto/FormularioProducto.jsx
import React from 'react';

// Recibe los datos y las funciones por props.
function FormularioProducto({ datosForm, manejarCambio, manejarEnvio }) {
  const formStyle = {
    display: 'flex',
    flexDirection: 'column',
    maxWidth: '24rem',
    margin: '3rem auto',
    padding: '1.5rem',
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
    backgroundColor: 'var(--color-beige)'
  };

  const buttonStyle = {
    backgroundColor: 'var(--color-teal)',
    color: 'white',
    padding: '1rem',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1rem',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: '1px',
    cursor: 'pointer'
  };

  return (
    <form style={formStyle} onSubmit={manejarEnvio}>
      <h3 style={{ color: 'var(--color-primary)', fontFamily: 'var(--font-title)', textAlign: 'center' }}>
        Agregar Nuevo Producto
      </h3>
      
      <div>
        <label style={labelStyle}>Nombre del Producto:</label>
        <input
          type="text"
          name="nombre"
          value={datosForm.nombre}
          onChange={manejarCambio}
          placeholder="Ej: Rodillo de lana 23cm"
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>Precio:</label>
        <input
          type="number"
          name="precio"
          value={datosForm.precio}
          onChange={manejarCambio}
          placeholder="Ej: 3500"
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>Stock:</label>
        <input
          type="number"
          name="stock"
          value={datosForm.stock}
          onChange={manejarCambio}
          placeholder="Ej: 25"
          style={inputStyle}
        />
      </div>

      <div>
        <label style={labelStyle}>Imagen:</label>
        <input
          type="text"
          name="imagen"
          value={datosForm.imagen}
          onChange={manejarCambio}
          placeholder="https://ejemplo.com/imagen.jpg"
          style={inputStyle}
        />
      </div>

      <button type="submit" style={buttonStyle}>
        Guardar Producto
      </button>
    </form>
  );
}

export default FormularioProducto;