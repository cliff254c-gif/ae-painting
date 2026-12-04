// src/components/ItemListContainer.jsx
import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../firebase';
import ItemList from './ItemList';

const ItemListContainer = ({ soloOfertas = false }) => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getProducts = async () => {
      try {
        // 1. Referencia a la colección 'productos' en Firestore
        const productsCollection = collection(db, 'productos');
        
        // 2. Traer todos los documentos
        const productSnapshot = await getDocs(productsCollection);
        
        // 3. Convertir los documentos a un array de objetos
        const productList = productSnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));

        // 4. Filtrar si solo queremos ofertas
        if (soloOfertas) {
          const filtered = productList.filter(p => p.oferta === true);
          setProducts(filtered);
        } else {
          setProducts(productList);
        }
      } catch (error) {
        console.error("Error al obtener productos de Firestore:", error);
      } finally {
        setLoading(false);
      }
    };

    getProducts();
  }, [soloOfertas]);

  // Estado de carga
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