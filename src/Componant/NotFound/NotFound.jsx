
import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <main className={styles.notFound}>

    

      <div className={styles.content}>

        <span className={styles.errorCode}>
          404
        </span>

        <h1>
          Page <span>Not Found!</span>
        </h1>

        <p>
          Looks like you've taken a wrong turn.
          The page you're looking for doesn't exist
          or has been moved.
        </p>

        <div className={styles.actions}>

          <Link to="/" className={styles.homeButton}>
            Back To Home
          </Link>

          <Link to="/products" className={styles.productsButton}>
            Explore Collection →
          </Link>

        </div>

        <span className={styles.brand}>
          STEP<span>X</span>.
        </span>

      </div>

    </main>
  );
}

export default NotFound;
