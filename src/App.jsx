import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="*" element={<h2 className="empty-state">404 - Page Not Found</h2>} />
        </Routes>
      </main>

      <footer className="footer">
        <h2>ShopEase</h2>
        <p>Modern shopping. Better experiences.</p>
        <p>© 2026 ShopEase. Built with React.</p>
      </footer>
    </>
  );
}