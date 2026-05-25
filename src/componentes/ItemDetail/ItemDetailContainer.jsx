import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ItemDetail from './ItemDetail.jsx';

function ItemDetailContainer() {
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const { id } = useParams(); // Esto captura el :id de la ruta en App.jsx

  useEffect(() => {
    setLoading(true);
    
    // Llamamos a tu archivo JSON
    fetch('/productos.json')
      .then(res => res.json())
      .then(data => {
        // Buscamos el producto cuyo ID coincida con el de la URL
        // Usamos Number(id) porque useParams siempre devuelve un texto
        const productoEncontrado = data.find(p => p.id === Number(id));
        setItem(productoEncontrado);
      })
      .catch(err => console.error("Error:", err))
      .finally(() => setLoading(false));
  }, [id]); // Si el ID cambia, el efecto se vuelve a ejecutar

  if (loading) return <h2 style={{ textAlign: 'center', padding: '50px' }}>Cargando detalle...</h2>;
  
  if (!item) return <h2 style={{ textAlign: 'center', padding: '50px' }}>Producto no encontrado</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <ItemDetail item={item} />
    </div>
  );
}

export default ItemDetailContainer;