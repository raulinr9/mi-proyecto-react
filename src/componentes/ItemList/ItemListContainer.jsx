import { useState, useEffect } from 'react';
import Item from './Item.jsx';

function ItemListContainer() {
  const [productos, setProductos] = useState([]);

  useEffect(() => {
    // Simulamos la carga de una API usando nuestro JSON local
    fetch('/productos.json')
      .then((response) => response.json())
      .then((data) => setProductos(data))
      .catch((error) => console.error("Error al cargar productos:", error));
  }, []); // El array vacío asegura que esto solo pase una vez al cargar

  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2>Nuestro Catálogo</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
        {productos.map((prod) => (
          <Item key={prod.id} {...prod} />
        ))}
      </div>
    </div>
  );
}

export default ItemListContainer;