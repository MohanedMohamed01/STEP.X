
import axios from "axios";
import { useEffect, useState } from "react";

import Card from "../Card/Card";
import styles from "./Products.module.css";

export default function Products() {

  const [products, setProducts] = useState([]);

  async function getData() {

    try {

      const menResponse = await axios.get( "https://dummyjson.com/products/category/mens-shoes");

      const womenResponse = await axios.get( "https://dummyjson.com/products/category/womens-shoes" );

      const allProducts = [
        ...menResponse.data.products,
        ...womenResponse.data.products,
      ];

      console.log(allProducts);

      setProducts(allProducts);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return (
    <>

    <div className={styles.products}>

      <div className={styles.heading}>
        <span>EXPLORE OUR COLLECTION</span>

        <h1>
          All <span>Products</span>
        </h1>

        <p>Discover your next favorite sneakers.</p>
      </div>


      {

        products.length > 0 ?  <div className={styles.productsGrid}>

        {products.map((product) => {
          return (
            <Card key={product.id} product={product}/>
           );
        })}

      </div>

    : <div className={`${styles.spinner}`}> <div class="spinner-border text-danger text-center"></div> </div>
      }

    </div>
    </>
  );
}
