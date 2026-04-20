import ProductCard from "../components/Productcard/ProductCard";
import Sidebar from "../components/Sidebar/Sidebar";
import styles from "./shop.module.css";

export default async function Shop() {
    const url = 'http://127.0.0.1:8000/api/products';
    const response = await fetch(url);
    const products = await response.json();

    return (
      <main className={styles.shopPage}>
        <Sidebar />
        <div className={styles.productsGrid}>
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    );
}