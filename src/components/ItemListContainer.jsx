import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import ItemList from './ItemList';

const ItemListContainer = ({ soloOfertas = false, categoria = 'Todas', busqueda = '' }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        const productsCollection = collection(db, 'productos');
        const productSnapshot = await getDocs(productsCollection);
        
        const productList = productSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        let filtered = productList;

        // Filtrar por oferta
        if (soloOfertas) {
          filtered = filtered.filter(p => p.oferta === true);
        }

        // Filtrar por categoría
        if (categoria !== 'Todas') {
          filtered = filtered.filter(p => p.categoria === categoria);
        }

        // 👇 NUEVO: Filtrar por búsqueda (nombre)
        if (busqueda.trim() !== '') {
          const busquedaLower = busqueda.toLowerCase();
          filtered = filtered.filter(p => 
            p.nombre.toLowerCase().includes(busquedaLower)
          );
        }

        setProducts(filtered);
      } catch (error) {
        console.error("Error al obtener productos de Firestore:", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [soloOfertas, categoria, busqueda]);

  if (loading) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--color-accent)' }}>
        <p>Cargando productos...</p>
      </div>
    );
  }

  return (
    <div style={styles.grid}>
      {products.length > 0 ? (
        products.map((product) => (
          <ItemList key={product.id} producto={product} />
        ))
      ) : (
        <p style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--color-secondary)' }}>
          No hay productos disponibles en esta categoría.
        </p>
      )}
    </div>
  );
};

const styles = {
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    padding: '2rem 0',
  },
};

export default ItemListContainer;