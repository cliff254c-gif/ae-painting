import { useCart } from '../../context/CartContext';

const CartWidget = () => {
  const { totalItems } = useCart();

  return (
    <span style={styles.badge}>
      🛒 <span style={styles.count}>{totalItems}</span>
    </span>
  );
};

const styles = {
  badge: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: 'var(--color-accent)',
    fontSize: '1.2rem',
    cursor: 'pointer',
  },
  count: {
    backgroundColor: 'var(--color-accent)',
    color: 'var(--color-primary)',
    borderRadius: '50%',
    padding: '0.1rem 0.5rem',
    fontSize: '0.85rem',
    fontWeight: 'bold',
    minWidth: '22px',
    textAlign: 'center',
  },
};

export default CartWidget;