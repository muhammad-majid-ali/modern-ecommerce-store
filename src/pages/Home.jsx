import { useMemo, useState } from "react";
import { Search, Truck, ShieldCheck, Headphones } from "lucide-react";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">NEW COLLECTION 2026</span>
          <h1>Discover Your Style. Shop Smarter.</h1>
          <p>
            Explore premium products, discover amazing deals,
            and enjoy a better shopping experience.
          </p>
          <a href="#products" className="primary-btn">
            Explore Products
          </a>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
            alt="Modern fashion store"
          />
        </div>
      </section>

      <section className="features">
        <div><Truck /><span>Free Shipping</span></div>
        <div><ShieldCheck /><span>Secure Shopping</span></div>
        <div><Headphones /><span>Customer Support</span></div>
      </section>

      <section className="products-section" id="products">
        <div className="section-heading">
          <div>
            <span className="category">OUR COLLECTION</span>
            <h2>Featured Products</h2>
          </div>

          <div className="search-box">
            <Search size={19} />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
            />
          </div>
        </div>

        <div className="filters">
          {["All", "Shoes", "Accessories", "Electronics"].map((item) => (
            <button
              key={item}
              className={category === item ? "filter active" : "filter"}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="product-grid">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products found. Try another search.</p>
          )}
        </div>
      </section>
    </>
  );
}