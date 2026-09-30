// En src/pages/NuevoProducto.jsx
import { useState } from 'react';
import FormularioProducto from '../components/FormularioProducto/FormularioProducto';

const NuevoProducto = () => {
  // Estado para los datos del formulario
  const [datosForm, setDatosForm] = useState({
    nombre: '',
    precio: '',
    stock: '',
    imagen: ''
  });

  // Estado para el loading (ejercicio del profesor)
  const [loading, setLoading] = useState(false);

  // Estado para mensaje de éxito
  const [mensajeExito, setMensajeExito] = useState(false);

  // Función que maneja los cambios en los inputs
  const manejarCambio = (e) => {
    const { name, value } = e.target;
    setDatosForm({
      ...datosForm,
      [name]: value
    });
  };

  // Función que maneja el envío del formulario
  const manejarEnvio = (e) => {
    e.preventDefault();
    
    // 1. Activar loading
    setLoading(true);
    setMensajeExito(false);

    // 2. Simular envío a una API (2 segundos)
    setTimeout(() => {
      console.log("Producto agregado:", datosForm);
      
      // 3. Desactivar loading y mostrar éxito
      setLoading(false);
      setMensajeExito(true);
      
      // Limpiar formulario
      setDatosForm({ nombre: '', precio: '', stock: '', imagen: '' });
      
      // Ocultar mensaje después de 3 segundos
      setTimeout(() => setMensajeExito(false), 3000);
    }, 2000);
  };

  return (
    <section style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
        <p style={{ 
          color: 'var(--color-accent)', 
          fontSize: '0.9rem', 
          letterSpacing: '3px', 
          textTransform: 'uppercase'
        }}>
          Gestión de Inventario
        </p>
        <h1 style={{ 
          color: 'var(--color-primary)', 
          fontSize: '2.5rem',
          fontFamily: 'var(--font-title)'
        }}>
          Nuevo Producto de Pintura
        </h1>
        <div style={{ 
          width: '60px', 
          height: '3px', 
          backgroundColor: 'var(--color-accent)', 
          margin: '1rem auto'
        }}></div>
      </div>

      {mensajeExito && (
        <div style={{
          backgroundColor: '#d4edda',
          color: '#155724',
          padding: '1rem',
          borderRadius: '4px',
          textAlign: 'center',
          border: '1px solid #c3e6cb',
          marginBottom: '2rem',
          maxWidth: '24rem',
          margin: '0 auto 2rem'
        }}>
          ¡Producto agregado exitosamente!
        </div>
      )}

      {/* Pasamos las props al componente presentacional */}
      <FormularioProducto
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
      />
    </section>
  );
};

export default NuevoProducto;