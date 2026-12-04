import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';

const Carrito = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();
  
  const [codigoCupon, setCodigoCupon] = useState('');
  const [cuponAplicado, setCuponAplicado] = useState(null);
  const [errorCupon, setErrorCupon] = useState('');
  const [loadingCupon, setLoadingCupon] = useState(false);

  // Formatear precio
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  // Calcular descuento
  const calcularDescuento = () => {
    if (!cuponAplicado) return 0;
    
    // Si el cupón es específico de categoría (ej: PINTURA20)
    if (cuponAplicado.codigo === 'PINTURA20') {
      const subtotalPintura = cartItems
        .filter(item => item.category === 'Pintura')
        .reduce((sum, item) => sum + item.price * item.quantity, 0);
      return subtotalPintura * (cuponAplicado.porcentaje / 100);
    }
    
    // Cupón general: aplica sobre el total
    return totalPrice * (cuponAplicado.porcentaje / 100);
  };

  const descuento = calcularDescuento();
  const totalConDescuento = totalPrice - descuento;

  // Aplicar cupón
  const aplicarCupon = async (e) => {
    e.preventDefault();
    setErrorCupon('');
    setCuponAplicado(null);
    setLoadingCupon(true);

    try {
      const cuponesRef = collection(db, 'cupones');
      const q = query(cuponesRef, where('codigo', '==', codigoCupon.trim().toUpperCase()));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        setErrorCupon('Cupón no válido');
        setLoadingCupon(false);
        return;
      }

      const cuponDoc = querySnapshot.docs[0];
      const cuponData = { id: cuponDoc.id, ...cuponDoc.data() };

      // Verificar si está activo
      if (!cuponData.activo) {
        setErrorCupon('Este cupón ya no está activo');
        setLoadingCupon(false);
        return;
      }

      // Verificar fecha de vencimiento
      const hoy = new Date().toISOString().split('T')[0];
      if (cuponData.fechaVencimiento < hoy) {
        setErrorCupon('Este cupón ya venció');
        setLoadingCupon(false);
        return;
      }

      // Verificar si hay productos de la categoría correcta (para cupones específicos)
      if (cuponData.codigo === 'PINTURA20') {
        const hayPintura = cartItems.some(item => item.category === 'Pintura');
        if (!hayPintura) {
          setErrorCupon('No hay productos de categoría Pintura en el carrito');
          setLoadingCupon(false);
          return;
        }
      }

      setCuponAplicado(cuponData);
      setLoadingCupon(false);
    } catch (err) {
      console.error("Error al validar cupón:", err);
      setErrorCupon('Error al validar el cupón');
      setLoadingCupon(false);
    }
  };

  // Quitar cupón
  const quitarCupon = () => {
    setCuponAplicado(null);
    setCodigoCupon('');
    setErrorCupon('');
  };

  // Si el carrito está vacío
  if (cartItems.length === 0) {
    return (
      <section style={styles.emptyContainer}>
        <h2 style={styles.emptyTitle}>Tu carrito está vacío</h2>
        <p style={styles.emptyText}>
          Agregá servicios desde nuestro catálogo para comenzar.
        </p>
      </section>
    );
  }

  return (
    <section style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Tu Carrito</h1>
        <button style={styles.clearButton} onClick={clearCart}>
          Vaciar carrito
        </button>
      </div>

      {/* Lista de productos */}
      <div style={styles.itemsList}>
        {cartItems.map((item) => (
          <div key={item.id} style={styles.itemCard}>
            <img src={item.image} alt={item.title} style={styles.itemImage} />
            
            <div style={styles.itemInfo}>
              <span style={styles.category}>{item.category}</span>
              <h3 style={styles.itemTitle}>{item.title}</h3>
              <p style={styles.itemPrice}>{formatearPrecio(item.price)}</p>
            </div>

            <div style={styles.quantityControls}>
              <button 
                style={styles.quantityButton}
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
              >
                −
              </button>
              <span style={styles.quantity}>{item.quantity}</span>
              <button 
                style={styles.quantityButton}
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </div>

            <div style={styles.itemSubtotal}>
              <p style={styles.subtotalLabel}>Subtotal</p>
              <p style={styles.subtotalPrice}>
                {formatearPrecio(item.price * item.quantity)}
              </p>
            </div>

            <button 
              style={styles.removeButton}
              onClick={() => removeFromCart(item.id)}
              title="Eliminar producto"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      {/* Sección de Cupón y Total */}
      <div style={styles.totalSection}>
        {/* Formulario de Cupón */}
        <div style={styles.cuponSection}>
          <h3 style={styles.cuponTitle}>¿Tenés un cupón de descuento?</h3>
          
          {cuponAplicado ? (
            <div style={styles.cuponApplied}>
              <div>
                <p style={styles.cuponCode}>🎉 Cupón aplicado: {cuponAplicado.codigo}</p>
                <p style={styles.cuponDiscount}>
                  {cuponAplicado.codigo === 'PINTURA20' 
                    ? `${cuponAplicado.porcentaje}% en productos de Pintura`
                    : `${cuponAplicado.porcentaje}% de descuento`}
                </p>
              </div>
              <button onClick={quitarCupon} style={styles.removeCuponBtn}>
                Quitar
              </button>
            </div>
          ) : (
            <form onSubmit={aplicarCupon} style={styles.cuponForm}>
              <input
                type="text"
                value={codigoCupon}
                onChange={(e) => setCodigoCupon(e.target.value.toUpperCase())}
                placeholder="Ingresá el código"
                style={styles.cuponInput}
                disabled={loadingCupon}
              />
              <button 
                type="submit" 
                style={styles.cuponButton}
                disabled={loadingCupon || !codigoCupon.trim()}
              >
                {loadingCupon ? 'Validando...' : 'Aplicar'}
              </button>
            </form>
          )}

          {errorCupon && (
            <p style={styles.cuponError}>{errorCupon}</p>
          )}
        </div>

        {/* Total general */}
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>Subtotal:</span>
          <span style={styles.totalPrice}>{formatearPrecio(totalPrice)}</span>
        </div>

        {descuento > 0 && (
          <div style={styles.discountRow}>
            <span style={styles.discountLabel}>Descuento ({cuponAplicado.codigo}):</span>
            <span style={styles.discountPrice}>-{formatearPrecio(descuento)}</span>
          </div>
        )}

        <div style={styles.finalTotalRow}>
          <span style={styles.finalTotalLabel}>Total:</span>
          <span style={styles.finalTotalPrice}>{formatearPrecio(totalConDescuento)}</span>
        </div>

        <button style={styles.checkoutButton}>
          Solicitar cotización
        </button>
      </div>
    </section>
  );
};

const styles = {
  container: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '3rem 2rem',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '2rem',
    borderBottom: '2px solid var(--color-accent)',
    paddingBottom: '1rem',
  },
  title: {
    color: 'var(--color-primary)',
    fontSize: '2.5rem',
    fontFamily: 'var(--font-title)',
  },
  clearButton: {
    backgroundColor: 'transparent',
    color: 'var(--color-accent)',
    border: '2px solid var(--color-accent)',
    padding: '0.6rem 1.2rem',
    borderRadius: 'var(--border-radius)',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'var(--transition)',
  },
  itemsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
  },
  itemCard: {
    display: 'grid',
    gridTemplateColumns: '100px 1fr 120px 120px 40px',
    gap: '1rem',
    alignItems: 'center',
    backgroundColor: 'var(--color-white)',
    padding: '1rem',
    borderRadius: 'var(--border-radius)',
    border: '1px solid rgba(212, 175, 55, 0.2)',
    boxShadow: 'var(--shadow-soft)',
  },
  itemImage: {
    width: '100px',
    height: '100px',
    objectFit: 'cover',
    borderRadius: 'var(--border-radius)',
  },
  itemInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.3rem',
  },
  category: {
    color: 'var(--color-accent)',
    fontSize: '0.75rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontWeight: 'bold',
  },
  itemTitle: {
    color: 'var(--color-primary)',
    fontSize: '1.1rem',
    fontFamily: 'var(--font-title)',
    margin: 0,
  },
  itemPrice: {
    color: 'var(--color-secondary)',
    fontSize: '0.9rem',
    margin: 0,
  },
  quantityControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    justifyContent: 'center',
  },
  quantityButton: {
    backgroundColor: 'var(--color-primary)',
    color: 'var(--color-white)',
    border: 'none',
    width: '30px',
    height: '30px',
    borderRadius: '50%',
    fontSize: '1rem',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  quantity: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'var(--color-primary)',
    minWidth: '20px',
    textAlign: 'center',
  },
  itemSubtotal: {
    textAlign: 'right',
  },
  subtotalLabel: {
    fontSize: '0.75rem',
    color: 'var(--color-secondary)',
    margin: 0,
    textTransform: 'uppercase',
  },
  subtotalPrice: {
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: 'var(--color-primary)',
    margin: 0,
  },
  removeButton: {
    backgroundColor: 'transparent',
    color: '#c0392b',
    border: 'none',
    fontSize: '1.2rem',
    cursor: 'pointer',
    padding: '0.5rem',
  },
  totalSection: {
    marginTop: '2rem',
    padding: '2rem',
    backgroundColor: 'var(--color-primary)',
    borderRadius: 'var(--border-radius)',
    color: 'var(--color-white)',
  },
  cuponSection: {
    marginBottom: '2rem',
    padding: '1.5rem',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 'var(--border-radius)',
  },
  cuponTitle: {
    fontSize: '1.1rem',
    marginBottom: '1rem',
    color: 'var(--color-accent)',
  },
  cuponForm: {
    display: 'flex',
    gap: '0.5rem',
  },
  cuponInput: {
    flex: 1,
    padding: '0.8rem',
    border: '2px solid var(--color-accent)',
    borderRadius: 'var(--border-radius)',
    fontSize: '1rem',
    backgroundColor: 'var(--color-white)',
    textTransform: 'uppercase',
  },
  cuponButton: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    border: 'none',
    padding: '0.8rem 1.5rem',
    borderRadius: 'var(--border-radius)',
    fontWeight: 'bold',
    cursor: 'pointer',
    textTransform: 'uppercase',
  },
  cuponApplied: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: 'rgba(212, 175, 55, 0.2)',
    padding: '1rem',
    borderRadius: 'var(--border-radius)',
    border: '2px solid var(--color-accent)',
  },
  cuponCode: {
    fontSize: '1.1rem',
    fontWeight: 'bold',
    color: 'var(--color-accent)',
    margin: 0,
  },
  cuponDiscount: {
    fontSize: '0.9rem',
    color: 'var(--color-white)',
    margin: '0.3rem 0 0 0',
  },
  removeCuponBtn: {
    backgroundColor: 'transparent',
    color: 'var(--color-white)',
    border: '1px solid var(--color-white)',
    padding: '0.5rem 1rem',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    fontSize: '0.85rem',
  },
  cuponError: {
    color: '#ff6b6b',
    fontSize: '0.9rem',
    marginTop: '0.5rem',
    marginBottom: 0,
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
  },
  totalLabel: {
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  totalPrice: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: 'var(--color-white)',
  },
  discountRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
  },
  discountLabel: {
    fontSize: '1.1rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    color: '#90EE90',
  },
  discountPrice: {
    fontSize: '1.5rem',
    fontWeight: 'bold',
    color: '#90EE90',
  },
  finalTotalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '2px solid var(--color-accent)',
  },
  finalTotalLabel: {
    fontSize: '1.3rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    fontWeight: 'bold',
  },
  finalTotalPrice: {
    fontSize: '2rem',
    fontWeight: 'bold',
    color: 'var(--color-accent)',
    fontFamily: 'var(--font-title)',
  },
  checkoutButton: {
    width: '100%',
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    border: 'none',
    padding: '1rem',
    fontSize: '1.1rem',
    fontWeight: 'bold',
    borderRadius: 'var(--border-radius)',
    cursor: 'pointer',
    textTransform: 'uppercase',
    letterSpacing: '2px',
    transition: 'var(--transition)',
  },
  emptyContainer: {
    textAlign: 'center',
    padding: '5rem 2rem',
  },
  emptyTitle: {
    color: 'var(--color-primary)',
    fontSize: '2rem',
    fontFamily: 'var(--font-title)',
    marginBottom: '1rem',
  },
  emptyText: {
    color: 'var(--color-secondary)',
    fontSize: '1.1rem',
  },
};

export default Carrito;