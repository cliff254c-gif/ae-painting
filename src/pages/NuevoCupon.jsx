import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { doc, setDoc, collection, updateDoc } from 'firebase/firestore';
import { db } from '../firebase';
import FormularioCupon from '../components/FormularioCupon';

const NuevoCupon = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Detectar si venimos en modo edición
  const cuponEditar = location.state?.cuponEditar;
  const esEdicion = Boolean(cuponEditar);

  const [cuponId, setCuponId] = useState(null);

  const [datosForm, setDatosForm] = useState({
    codigo: '',
    porcentaje: '',
    descripcion: '',
    fechaVencimiento: '',
    activo: true
  });

  const [loading, setLoading] = useState(false);
  const [mensajeExito, setMensajeExito] = useState(false);
  const [error, setError] = useState('');

  // Cargar datos del cupón si estamos en modo edición
  useEffect(() => {
    if (cuponEditar) {
      setCuponId(cuponEditar.id);
      setDatosForm({
        codigo: cuponEditar.codigo || '',
        porcentaje: cuponEditar.porcentaje || '',
        descripcion: cuponEditar.descripcion || '',
        fechaVencimiento: cuponEditar.fechaVencimiento || '',
        activo: cuponEditar.activo !== undefined ? cuponEditar.activo : true
      });
    }
  }, [cuponEditar]);

  const manejarCambio = (e) => {
    const { name, value, type, checked } = e.target;
    setDatosForm({
      ...datosForm,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError('');
    setMensajeExito(false);

    // === VALIDACIONES ===
    if (!datosForm.codigo.trim()) {
      return setError('El código es obligatorio');
    }
    if (!datosForm.porcentaje || Number(datosForm.porcentaje) <= 0 || Number(datosForm.porcentaje) > 100) {
      return setError('El porcentaje debe estar entre 1 y 100');
    }
    if (!datosForm.descripcion.trim()) {
      return setError('La descripción es obligatoria');
    }
    if (!datosForm.fechaVencimiento) {
      return setError('La fecha de vencimiento es obligatoria');
    }

    setLoading(true);

    try {
      if (esEdicion && cuponId) {
        // === MODO EDICIÓN: Actualizar documento existente ===
        await updateDoc(doc(db, 'cupones', cuponId), {
          codigo: datosForm.codigo.trim().toUpperCase(),
          porcentaje: Number(datosForm.porcentaje),
          descripcion: datosForm.descripcion.trim(),
          fechaVencimiento: datosForm.fechaVencimiento,
          activo: datosForm.activo
        });
      } else {
        // === MODO CREAR: Crear nuevo documento ===
        const nuevoId = Date.now().toString();
        await setDoc(doc(collection(db, 'cupones'), nuevoId), {
          codigo: datosForm.codigo.trim().toUpperCase(),
          porcentaje: Number(datosForm.porcentaje),
          descripcion: datosForm.descripcion.trim(),
          fechaVencimiento: datosForm.fechaVencimiento,
          activo: datosForm.activo
        });
      }

      // Éxito
      setLoading(false);
      setMensajeExito(true);

      // Limpiar formulario
      setDatosForm({
        codigo: '',
        porcentaje: '',
        descripcion: '',
        fechaVencimiento: '',
        activo: true
      });

      // Ocultar mensaje después de 2 segundos y volver a la lista
      setTimeout(() => {
        setMensajeExito(false);
        if (esEdicion) {
          navigate('/lista-cupones');
        }
      }, 2000);
    } catch (err) {
      console.error("Error al guardar cupón:", err);
      setError('Error al guardar el cupón. Intentá de nuevo.');
      setLoading(false);
    }
  };

  const handleCancelar = () => {
    if (esEdicion) {
      navigate('/lista-cupones');
    } else {
      navigate('/');
    }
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
          Gestión de Cupones
        </p>
        <h1 style={{ 
          color: 'var(--color-primary)', 
          fontSize: '2.5rem',
          fontFamily: 'var(--font-title)'
        }}>
          {esEdicion ? 'Editar Cupón' : 'Nuevo Cupón'}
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
          ¡{esEdicion ? 'Cupón actualizado' : 'Cupón creado'} exitosamente!
        </div>
      )}

      {error && (
        <div style={{
          backgroundColor: '#f8d7da',
          color: '#721c24',
          padding: '1rem',
          borderRadius: '4px',
          textAlign: 'center',
          border: '1px solid #f5c6cb',
          marginBottom: '2rem',
          maxWidth: '24rem',
          margin: '0 auto 2rem'
        }}>
          {error}
        </div>
      )}

      <FormularioCupon
        datosForm={datosForm}
        manejarCambio={manejarCambio}
        manejarEnvio={manejarEnvio}
        loading={loading}
      />

      <div style={{ textAlign: 'center', marginTop: '1rem', display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
        <button 
          onClick={handleCancelar} 
          style={{
            backgroundColor: 'transparent',
            color: 'var(--color-primary)',
            border: '2px solid var(--color-primary)',
            padding: '0.8rem 1.5rem',
            borderRadius: '4px',
            cursor: 'pointer',
            fontWeight: 'bold',
            textTransform: 'uppercase',
            fontSize: '0.85rem'
          }}
        >
          {esEdicion ? 'Cancelar edición' : 'Volver al inicio'}
        </button>

        {esEdicion && (
          <button 
            onClick={() => navigate('/nuevo-cupon')} 
            style={{
              backgroundColor: 'var(--color-teal)',
              color: 'white',
              border: 'none',
              padding: '0.8rem 1.5rem',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: 'bold',
              textTransform: 'uppercase',
              fontSize: '0.85rem'
            }}
          >
            + Crear otro cupón
          </button>
        )}
      </div>
    </section>
  );
};

export default NuevoCupon;