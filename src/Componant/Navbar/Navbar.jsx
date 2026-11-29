
import { useState } from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";
import Products from './../Products/Products';
import SoundReminder from "../SoundReminder/SoundReminder";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={styles.header}>

      <nav className={styles.navbar}>

        <Link to="/" className={styles.logo} onClick={closeMenu}>
          Step<span>X</span>.
        </Link>

        <div className={`${styles.links} ${menuOpen ? styles.open : ""}`}>

          <Link to="/" onClick={closeMenu}>Home</Link>
         <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/about" onClick={closeMenu}>About</Link>
          <Link to="/contact" onClick={closeMenu}>Contact</Link>
        </div>
        

        <div className={styles.actions}>
          <SoundReminder />
          <Link to="/login"  className={styles.loginLink}onClick={closeMenu}>Login</Link>
          <Link to="/products" className={styles.shopButton}>
            Shop Now →
          </Link>
        </div>

        <button
          className={styles.menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

      </nav>

    </header>
  );
}

export default Navbar;
