import React from "react";
import { Link } from "react-router-dom";
import About from "./about";
import mainbg from "./New folder/mainbg.jpg"

export default function Footer() {
  return (
    <footer style={{ padding: "40px", background: "#222", color: "#eee", marginTop: "60px" ,backgroundImage: `url(${mainbg})`,}}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))", gap: "40px", maxWidth: "1200px", margin: "0 auto" }}>
        <div>
          <h3 style={{ marginBottom: "10px", color: "#0b0a0aff" }}>DesiDelights</h3>
          <p style={{color:"#0b0536ff"}}>Your favorite food delivered fresh, fast, and with love. Making every meal a delightful experience.</p>
        </div>
        <div>
          <h4 style={{ marginBottom: "10px", color: "#0b0a0aff" }}>Company</h4>
          
          <Link to="/about" style={{ textDecoration: "none", color: "#333" }}>About us</Link>
          
          <p style={{color:"#0b0536ff"}}>Careers</p><p style={{color:"#0b0536ff"}}>Press</p>
        </div>
        <div>
          <h4 style={{ marginBottom: "10px", color: "#0b0a0aff" }}>Support</h4>
          <p style={{color:"#0b0536ff"}}>Help Center</p><Link to="/about" style={{ textDecoration: "none", color: "#333" }}>Contact us</Link><p style={{color:"#0b0536ff"}}>Safety</p>
        </div>
        <div>
          <h4 style={{ marginBottom: "10px", color: "#0b0a0aff" }}>Legal</h4>
          <p style={{color:"#0b0536ff"}}>Privacy Policy</p><p style={{color:"#0b0536ff"}}>Terms of Service</p><p style={{color:"#0b0536ff"}}>Cookie Policy</p>
        </div>
      </div>
      <p style={{ textAlign: "center", marginTop: "40px", fontSize: "14px" ,color:"red"}}>© 2025.DesiDelights </p>
    
    </footer>
    
  );
}
