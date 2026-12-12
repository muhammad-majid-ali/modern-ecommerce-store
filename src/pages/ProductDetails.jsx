import { useParams, Link } from "react-router-dom";
import { ShoppingCart, ArrowLeft, Star } from "lucide-react";
import products from "../data/products";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return <div className="empty-state">Product not found.</div>;
  }

  return (
    <section className="details-container">
      <Link to="/" className="back-link">
        <ArrowLeft size={18} /> Back to products
      </Link>

      <div className="details-card">
        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <span className="category">{product.category}</span>
          <h1>{product.name}</h1>

          <div className="rating">
            <Star size={17} fill="currentColor" />
            {product.rating} / 5
          </div>

          <h2>${product.price.toFixed(2)}</h2>
          <p>{product.description}</p>

          <button
            className="primary-btn"
            onClick={() => addToCart(product)}
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}