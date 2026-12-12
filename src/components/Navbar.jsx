import { Link, NavLink } from "react-router-dom";
import { ShoppingBag, Store } from "lucide-react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { totalItems } = useCart();

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <Store size={26} />
        ShopEase
      </Link>

      <nav>
        <NavLink to="/">Home</NavLink>
        <NavLink to="/#products">Products</NavLink>
        <Link to="/cart" className="cart-link">
          <ShoppingBag size={21} />
          Cart
          <span className="cart-count">{totalItems}</span>
        </Link>
      </nav>
    </header>
  );
}