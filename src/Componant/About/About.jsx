
import styles from "./About.module.css";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className={styles.about}>

      <div className={styles.imageBox}>
        <div className={styles.imageBackground}></div>

        <img
          src="/images/shoses.png"
          alt="StepX sneaker collection"
        />

        <span className={styles.imageLabel}>
          STEPX / ORIGINAL
        </span>
      </div>

      <div className={styles.content}>

        <span className={styles.subtitle}>
          ABOUT OUR BRAND
        </span>

        <h2>
          More Than
          <br />
          Just <span>Shoes.</span>
        </h2>

        <p className={styles.description}>
          At StepX, we believe that every step tells
          a story. Our mission is to combine modern
          design, everyday comfort, and outstanding
          quality to create sneakers that match
          your lifestyle.
        </p>

        <div className={styles.features}>

          <div className={styles.feature}>
            <span>01</span>
            <div>
              <h3>Modern Design</h3>
              <p>Unique styles for every personality.</p>
            </div>
          </div>

          <div className={styles.feature}>
            <span>02</span>
            <div>
              <h3>Everyday Comfort</h3>
              <p>Designed to keep you comfortable.</p>
            </div>
          </div>

          <div className={styles.feature}>
            <span>03</span>
            <div>
              <h3>Quality First</h3>
              <p>We care about every little detail.</p>
            </div>
          </div>

        </div>

        <Link to="/products" className={styles.button}>
            Explore Collection →
        </Link>

      </div>

    </section>
  );
}

export default About;
