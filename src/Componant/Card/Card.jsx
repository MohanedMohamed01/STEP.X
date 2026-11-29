
import { Link } from "react-router-dom";
import styles from "./Card.module.css";

function Card({ product }) {

  return (
   <>
    <Link to={`/products/${product.id}`} className={styles.card}>

      <div className={styles.imageBox}>

        {product.discountPercentage > 0 && (
          <span className={styles.badge}>
            SALE
          </span>
        )}

        <img src={product.thumbnail} alt={product.title} />

      </div>

      <div className={styles.info}>

        <span className={styles.category}>
          {product.category}
        </span>

        <h3>{product.title}</h3>

        <div className={styles.priceBox}>

          <span className={styles.price}>
            ${product.price}
          </span>

        </div>

      </div>

      <span className={styles.arrow}>
        ↗
      </span>

    </Link>
   
   </>
  );
}

export default Card;
