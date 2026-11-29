
import styles from "./Offer.module.css";
import { Link } from "react-router-dom";

function Offer() {
  return (
    <section className={styles.offer}>

      <div className={styles.content}>

        <span className={styles.badge}>
          LIMITED TIME OFFER
        </span>

        <h2>
          GET UP TO
          <br />
          <span>30% OFF</span>
        </h2>

        <p>
          Upgrade your style with our latest
          sneaker collection. Don't miss out
          on this exclusive offer.
        </p>

        <Link to="/products" className={styles.button}>
        Shop Now
        <span>→</span>
        </Link>

      </div>

      <div className={styles.visual}>

        <div className={styles.circle}></div>

        <img
          src="/images/shoses.png"
          alt="Special offer sneaker"
        />

        <span className={styles.discount}>
          30%
          <small>OFF</small>
        </span>

      </div>

    </section>
  );
}

export default Offer;
