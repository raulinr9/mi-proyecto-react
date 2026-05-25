import Navbar from './Navbar.jsx';
import Footer from './Footer.jsx';

function Layout({ children }) { // <--- ¡Asegurate de recibir 'children' aquí!
  return (
    <>
      <Navbar />
      <main>
        {children} {/* <--- ¡Y de ponerlo aquí! */}
      </main>
      <Footer />
    </>
  );
}

export default Layout;