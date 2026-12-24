
import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";
import Products from './../Products/Products';
import SoundReminder from "../SoundReminder/SoundReminder";
import { getSession, logoutUser } from "../../utils/auth";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [session, setSession] = useState(() => getSession());
  const accountRef = useRef(null);
  const location = useLocation();

  const closeMenu = () => {
    setMenuOpen(false);
    setAccountOpen(false);
  };

  useEffect(() => {
    const syncSession = () => setSession(getSession());

    syncSession();
    window.addEventListener("stepx-auth-change", syncSession);
    window.addEventListener("storage", syncSession);

    return () => {
      window.removeEventListener("stepx-auth-change", syncSession);
      window.removeEventListener("storage", syncSession);
    };
  }, [location.pathname]);

  useEffect(() => {
    const closeAccount = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }
    };

    document.addEventListener("mousedown", closeAccount);
    return () => document.removeEventListener("mousedown", closeAccount);
  }, []);

  const handleLogout = () => {
    logoutUser();
    setSession(null);
    closeMenu();
  };

  const firstName = session?.name?.trim().split(/\s+/)[0] || "";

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
          {session ? (
            <>
              <span className={styles.helloUser}>
                Hello, <strong>{firstName}</strong>
              </span>
              <button
                type="button"
                className={styles.logoutButton}
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <div className={styles.accountMenu} ref={accountRef}>
              <button
                type="button"
                className={styles.accountButton}
                onClick={() => setAccountOpen(!accountOpen)}
                aria-label="Account"
                aria-haspopup="menu"
                aria-expanded={accountOpen}
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21c1.5-4 5-6 8-6s6.5 2 8 6" />
                </svg>
              </button>

              {accountOpen && (
                <div className={styles.accountDropdown} role="menu">
                  <div className={styles.accountDropdownHead}>
                    Welcome to <strong>StepX</strong>
                    <small>Access your account</small>
                  </div>
                  <Link to="/Login" onClick={closeMenu} role="menuitem">
                    Sign In
                    <small>Already have an account</small>
                  </Link>
                  <Link to="/Register" onClick={closeMenu} role="menuitem">
                    Create Account
                    <small>Join StepX in a minute</small>
                  </Link>
                </div>
              )}
            </div>
          )}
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
