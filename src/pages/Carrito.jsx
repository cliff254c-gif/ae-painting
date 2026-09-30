import { useCart } from '../context/CartContext';

const Carrito = () => {
  const { cartItems, removeFromCart, updateQuantity, clearCart, totalPrice } = useCart();

  // Formatear precio
  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(precio);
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

      {/* Total general */}
      <div style={styles.totalSection}>
        <div style={styles.totalRow}>
          <span style={styles.totalLabel}>Total:</span>
          <span style={styles.totalPrice}>{formatearPrecio(totalPrice)}</span>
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
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1.5rem',
    paddingBottom: '1rem',
    borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
  },
  totalLabel: {
    fontSize: '1.3rem',
    textTransform: 'uppercase',
    letterSpacing: '2px',
  },
  totalPrice: {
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