import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import { useCart } from "../context/CartContext";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const { addToCart, cart } = useCart();

  useEffect(() => {
    API.get("/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={styles.container}>
      
      {/* 🔥 HEADER */}
      <div style={styles.navbar}>
        <h1 style={styles.logo}>🛒 SmartCart</h1>
      </div>

      {/* Title */}
      <h2 style={styles.heading}>🛍️ Products</h2>

      {/* Cart Button */}
      <Link to="/cart">
        <button style={styles.cartBtn}>
          🛒 Cart ({cart.length})
        </button>
      </Link>

      {/* Product Grid */}
      <div style={styles.grid}>
        {products.map((product) => (
          <div
            key={product.id}
            style={styles.card}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            {/* 🖼 Product Image */}
            <img
              src={product.image}
              alt={product.name}
              style={styles.image}
            />

            {/* Clickable Name */}
            <Link
              to={`/product/${product.id}`}
              style={{ textDecoration: "none" }}
            >
              <h3 style={styles.title}>{product.name}</h3>
            </Link>

            <p style={styles.price}>₹{product.price}</p>

            <button
              style={styles.addBtn}
              onClick={() => addToCart(product)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;

/* ================= STYLES ================= */

const styles = {
  container: {
    padding: "20px",
    textAlign: "center",
    backgroundColor: "#f4f6f8",
    minHeight: "100vh",
  },

  navbar: {
    width: "100%",
    padding: "15px 0",
    backgroundColor: "#1f2937",
    color: "white",
    marginBottom: "20px",
    borderRadius: "8px",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  logo: {
    margin: 0,
    fontSize: "24px",
  },

  heading: {
    fontSize: "30px",
    marginBottom: "20px",
    fontWeight: "bold",
  },

  cartBtn: {
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    padding: "10px 18px",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "20px",
    fontSize: "16px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    marginTop: "20px",
  },

  card: {
    backgroundColor: "white",
    padding: "15px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
    transition: "transform 0.3s ease",
    cursor: "pointer",
  },

  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "10px",
    marginBottom: "10px",
  },

  title: {
    fontSize: "20px",
    color: "#222",
    marginBottom: "10px",
  },

  price: {
    fontSize: "18px",
    color: "#555",
    marginBottom: "15px",
  },

  addBtn: {
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    padding: "10px 14px",
    borderRadius: "6px",
    cursor: "pointer",
    fontSize: "14px",
  },
};