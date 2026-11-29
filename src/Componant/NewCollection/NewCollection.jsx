
import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import Card from "../Card/Card";
import styles from "./NewCollection.module.css";

export default function NewCollection() {

  const [products, setProducts] = useState([]);

  async function getData() {

    

      const menResponse = await axios.get("https://dummyjson.com/products/category/mens-shoes");

      const womenResponse = await axios.get("https://dummyjson.com/products/category/womens-shoes");

      const allProducts = [
        ...menResponse.data.products,
        ...womenResponse.data.products,
      ];

      setProducts(allProducts);

    }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>
    <section className={styles.collection} id="products">

      <div className={styles.heading}>

        <div>
          <span className={styles.line}></span>

          <h2>
            New <span>Collection</span>
          </h2>
        </div>

        <Link to="/products">
          View All Products →
        </Link>

      </div>

      <div className={styles.productsGrid}>

        {products.slice(0, 5).map((product) => {
          return (
            <>
            {/* {product.length > 0 ? :  */}<Card key={product.id} product={product}/> 


            {/* <div className={`${styles.spinner}`}> <div class="spinner-border text-danger text-center"></div> </div>
            
            }
             */}
            
            </>
          );
        })}

      </div>

    </section>
    
    </>
  );
}
