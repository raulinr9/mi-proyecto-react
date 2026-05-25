import { Link } from 'react-router-dom';

function Item({ id, nombre, precio, imagen }) { // 1. Agregamos 'id' a las props
  return (
    <div style={cardStyle}>
      <img src={imagen} alt={nombre} style={imgStyle} />
      <h3>{nombre}</h3>
      <p style={priceStyle}>${precio}</p>
      
      {/* 2. Envolvemos el botón con Link usando el id dinámico */}
      <Link to={`/producto/${id}`} style={{ textDecoration: 'none' }}>
        <button style={btnStyle}>
          Ver Detalle
        </button>
      </Link>
    </div>
  );
}

// Estilos para mantener el orden
const cardStyle = { 
  border: '1px solid #ddd', 
  padding: '15px', 
  borderRadius: '8px', 
  textAlign: 'center',
  backgroundColor: '#fff'
};

const imgStyle = { width: '100%', height: '180px', objectFit: 'cover', borderRadius: '4px' };
const priceStyle = { fontWeight: 'bold', color: '#4f46e5', fontSize: '1.2rem' };
const btnStyle = { 
  background: '#4f46e5', 
  color: 'white', 
  border: 'none', 
  padding: '10px', 
  width: '100%', 
  cursor: 'pointer',
  borderRadius: '4px'
};

export default Item;