
import axios from "axios";
import { useEffect, useState } from "react";

import {Link,useParams,Navigate,} from "react-router-dom";

import styles from "./Product.module.css";

export default function Product() {

  const { id } = useParams();

  const [product, setProduct] = useState(null);

  const [loading, setLoading] = useState(true);

  const [notFound, setNotFound] = useState(false);

  async function getProduct() {

    try {

      const response = await axios.get(`https://dummyjson.com/products/${id}`);

      const data = response.data;

      if (!["mens-shoes", "womens-shoes"].includes(data.category)) {
        setNotFound(true);
      } else {
        setProduct(data);
      }

    } catch (error) {

      console.log(error);

      setNotFound(true);

    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {

    setLoading(true);
    setProduct(null);
    setNotFound(false);

    getProduct();

  }, [id]);

  if (loading) {
    return <p className={styles.status}>Loading...</p>;
  }

  if (notFound) {
    return <Navigate to="/404" replace />;
  }

  return (
    <main className={styles.details}>

      <Link to="/products" className={styles.backLink}>
        ← Back To Collection
      </Link>

      <div className={styles.container}>

        <div className={styles.imageBox}>

          <img
            src={product.thumbnail}
            alt={product.title}
          />

        </div>

        <div className={styles.info}>

          <span className={styles.category}>
            {product.category}
          </span>

          <h1>{product.title}</h1>

          <div className={styles.priceBox}>

            <span className={styles.price}>
              ${product.price}
            </span>

          </div>

          <p className={styles.description}>
            {product.description}
          </p>

          <div className={styles.divider}></div>

          <div className={styles.features}>
            <p>Brand: {product.brand || "Not specified"}</p>
            <p>Rating: {product.rating} / 5</p>
            <p>Stock: {product.stock}</p>
          </div>

          <Link
            to="/#contact"
            className={styles.contactButton}
          >
            Contact Us About This Product
          </Link>

        </div>

      </div>

    </main>
  );
}
