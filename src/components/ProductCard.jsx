import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`}>
        <img src={product.image} alt={product.name} />
      </Link>

      <div className="product-info">
        <span className="category">{product.category}</span>
        <h3>{product.name}</h3>

        <div className="rating">
          <Star size={15} fill="currentColor" />
          {product.rating}
        </div>

        <div className="product-bottom">
          <strong>${product.price.toFixed(2)}</strong>
          <button
            className="icon-button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            <ShoppingCart size={19} />
          </button>
        </div>
      </div>
    </article>
  );
}