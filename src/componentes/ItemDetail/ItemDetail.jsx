import styles from './ItemDetail.module.css';

function ItemDetail({ item }) {
  return (
    <article className={styles.container}>
      <div className={styles.imageContainer}>
        <img src={item.imagen} alt={item.nombre} className={styles.img} />
      </div>
      
      <div className={styles.info}>
        <span className={styles.category}>{item.categoria}</span>
        <h2 className={styles.title}>{item.nombre}</h2>
        <p className={styles.description}>
          Descubrí el máximo rendimiento con este {item.nombre}. 
          Diseñado para quienes buscan calidad y durabilidad en cada detalle.
        </p>
        <p className={styles.price}>${item.price || item.precio}</p>
        <button className={styles.btnAdd}>Agregar al carrito</button>
      </div>
    </article>
  );
}

export default ItemDetail;