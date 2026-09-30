import styles from './TarjetaProducto.module.css';
import { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const TarjetaProducto = ({ producto }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const toggleFavorite = (e) => {
    e.stopPropagation(); // Evita que el click se propague a la tarjeta
    setIsFavorite(!isFavorite);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Evita que el click se propague a la tarjeta
    addToCart(producto);
  };

  const handleCardClick = () => {
    navigate(`/servicio/${producto.id}`);
  };

  const formatearPrecio = (precio) => {
    return new Intl.NumberFormat('es-AR', {
      style: 'currency',
      currency: 'ARS',
      minimumFractionDigits: 0,
    }).format(precio);
  };

  return (
    <div className={styles.card} onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className={styles.imageContainer}>
        <img 
          src={producto.image} 
          alt={producto.title} 
          className={styles.image}
        />
      </div>
      <div className={styles.content}>
        <span className={styles.category}>{producto.category}</span>
        <h3 className={styles.title}>{producto.title}</h3>
        <p className={styles.description}>{producto.description}</p>
        <p className={styles.price}>{formatearPrecio(producto.price)}</p>
        <div className={styles.actions}>
          <button className={styles.button} onClick={handleAddToCart}>
            Añadir al carrito
          </button>
          <button 
            className={`${styles.favoriteButton} ${isFavorite ? styles.active : ''}`}
            onClick={toggleFavorite}
            title={isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'}
          >
            {isFavorite ? '★' : '☆'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TarjetaProducto;