import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Dishes from "./pages/Dishes";
import Cart from "./pages/Cart";
import Footer from "./pages/Footer";
import mainbg from "./pages/New folder/mainbg.jpg";
import About from "./pages/about";
import logo from "./pages/New folder/desidelights.jpg"; 

export default function App() {
  const [cart, setCart] = useState([]);

  const addToCart = (dish) => {
    setCart([...cart, dish]);
  };

  return (
    <Router>
      <div style={{ fontFamily: "Arial, sans-serif", margin: 0, padding: 0 }}>
        {/* Navbar */}
        <header
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "15px 40px",
            borderBottom: "1px solid #eee",
            position: "sticky",
            top: 0,
            background: "#0f254eff",
            zIndex: 10,
            backgroundImage: `url(${mainbg})`,
          }}
        >
          
          <div>
            <img
              src={logo}
              alt="DesiDelights Logo"
              style={{
                height: "50px", 
                width: "auto",
                borderRadius: "8px",
              }}
            />
          </div>

          {/* Navbar Links */}
          <nav style={{ display: "flex", gap: "20px", fontSize: "16px" }}>
            <Link to="/" style={{textDecoration: "none",
    color: "#fff",
    backgroundColor: "#e63946",
    padding: "10px 20px",
    borderRadius: "5px",
    display: "inline-block",
    textAlign: "center",
    fontWeight: "bold",}}>
              Home
            </Link>
            <Link to="/dishes" style={{textDecoration: "none",
    color: "#fff",
    backgroundColor: "#e63946",
    padding: "10px 20px",
    borderRadius: "5px",
    display: "inline-block",
    textAlign: "center",
    fontWeight: "bold",}}>
              Order
            </Link>
            <Link to="/cart" style={{textDecoration: "none",
    color: "#fff",
    backgroundColor: "#e63946",
    padding: "10px 20px",
    borderRadius: "5px",
    display: "inline-block",
    textAlign: "center",
    fontWeight: "bold",}}>
              Cart ({cart.length})
            </Link>
            {/* <Link to="/about"style={{textDecoration: "none",
    color: "#fff",
    backgroundColor: "#007bff",
    padding: "10px 20px",
    borderRadius: "5px",
    display: "inline-block",
    textAlign: "center",
    fontWeight: "bold",}}>
              About us
            </Link> */}
          </nav>
        </header>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/dishes" element={<Dishes addToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} />} />
          <Route path="/about" element={<About />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}
