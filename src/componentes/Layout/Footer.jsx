// src/componentes/Layout/Footer.jsx
import styles from './Footer.module.css';

function Footer() {
  // Datos de las personas requeridas (Clase 5)
  const equipo = [
    { id: 1, nombre: "Ana García", cargo: "Fundadora & CEO" },
    { id: 2, nombre: "Marcos López", cargo: "Director Comercial" },
    { id: 3, nombre: "Lucía Pérez", cargo: "Desarrolladora Frontend" }
  ];

  return (
    <footer className={styles.footerContainer}>
      <div className={styles.companyInfo}>
        <h3>TechStore S.A.</h3>
        <p>Líderes en tecnología innovadora desde 2026.</p>
        <p>Buenos Aires, Argentina</p>
      </div>

      <h3 className={styles.teamTitle}>Nuestro Equipo</h3>
      
      <div className={styles.teamGrid}>
        {equipo.map((persona) => (
          <div key={persona.id} className={styles.personCard}>
            <h4>{persona.nombre}</h4>
            <p>{persona.cargo}</p>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '30px', fontSize: '0.8rem' }}>
        <p>© 2026 TechStore - Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;