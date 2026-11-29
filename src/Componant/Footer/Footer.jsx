
import { Link } from "react-router-dom";
import styles from "./Footer.module.css";

function Footer() {
  return (
    <footer className={styles.footer} id="contact">

      <div className={styles.footerContent}>

        {/* Brand */}

        <div className={styles.brand}>

          <Link to="/" className={styles.logo}>
            Step<span>X</span>.
          </Link>

          <p>
            Step into confidence.
            Discover your style and make
            every step count with StepX.
          </p>

          <span className={styles.brandTag}>
            MOVE DIFFERENT. MOVE WITH STEPX.
          </span>

        </div>

        {/* Quick Links */}

        <div className={styles.column}>

          <h3>Explore</h3>

          <Link to="/">Home</Link>
          <Link to="/products">Collection</Link>
          <Link to="/about">About Us</Link>

        </div>

        {/* Our Values */}

        <div className={styles.column}>

          <h3>Our Values</h3>

          <span>Modern Design</span>
          <span>Premium Style</span>
          <span>Everyday Comfort</span>
          <span>Quality First</span>

        </div>

        

        <div className={styles.footerCta}>

          <span>YOUR NEXT STEP</span>

          <h3>
            Find Your
            <br />
            Perfect Style.
          </h3>

          <Link to="/products">
            Explore Collection →
          </Link>

        </div>

      </div>

      

      <div className={styles.bottom}>

        <p>
          © {new Date().getFullYear()} StepX.
          All Rights Reserved.
        </p>

        <Link to="/">
          Back To Top ↑
        </Link>

      </div>

    </footer>
  );
}

export default Footer;
