import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './componentes/Layout/Layout.jsx';
import ItemListContainer from './componentes/ItemList/ItemListContainer.jsx';
// 1. IMPORTAR el contenedor real que creamos antes
import ItemDetailContainer from './componentes/ItemDetail/ItemDetailContainer.jsx';

// Componentes temporales (Solo dejamos los que aún no tienen archivo propio)
const Inicio = () => <h2 style={{padding: '20px'}}>Bienvenido a la Tienda Oficial</h2>;
const Carrito = () => <h2 style={{padding: '20px'}}>Tu Carrito de Compras</h2>;

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/productos" element={<ItemListContainer />} />
          {/* 2. USAR el componente real aquí */}
          <Route path="/producto/:id" element={<ItemDetailContainer />} />
          <Route path="/carrito" element={<Carrito />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;