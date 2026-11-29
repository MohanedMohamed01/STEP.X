
import styles from "./Hero.module.css";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.content}>

        <span className={styles.subtitle}>
          Step Up Your Style
        </span>

        <h1 className={styles.title}>
          Step<span>X</span>
          <br />
          Sneakers
        </h1>

        <p className={styles.description}>
          Comfort. Style. Performance.
          <br />
          All in one place.
        </p>

        <Link to="/products" className={styles.button}>
           Shop Now
          <span>→</span>
        </Link>

      </div>

      <div className={styles.image}>
        <img
          src="/images/shoses.png"
          alt="StepX sneaker"
        />
      </div>

    </section>
  );
}

export default Hero;
