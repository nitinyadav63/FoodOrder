import React from "react";
import mainbg from "./New folder/mainbg.jpg"
import Spring from "./New folder/springroll.jpg"
import pasta from "./New folder/pasta.jpg"
import alooti from "./New folder/aloo.jpg"
import vegburger from "./New folder/burger.jpg"
import sandwich from "./New folder/sandwiches.jpg"
import paneerwrap from "./New folder/paneerwrap.jpg"
import vegmomo from "./New folder/vegmomo.jpg"
import paneermomo from "./New folder/paneermomo.jpg"
import soyachap from "./New folder/soya.jpg"
import vegthali from "./New folder/Veg_Thali.jpg"
import chloechawal from "./New folder/chloechawal.jpg"
import alooparatha from "./New folder/alooparatha.jpg"
import paneerparatha from "./New folder/paneerparatha.jpg"
import rajmachawal from "./New folder/rajmachawal.jpg"
import gulab from "./New folder/gulabjamaun.jpg"
import Rasgulla from "./New folder/rasgulla.jpg"

export default function Dishes({ addToCart }) {
  const dishes = [
     { name: "Spring Roll", desc: "Crispy rolls filled with fresh vegetables", price: "40", image: Spring },
  { name: "Pasta", desc: "Creamy pasta tossed with cheese sauce", price: "120", image: pasta },
  { name: "Aloo Tikki", desc: "Spiced potato patties, shallow fried to perfection", price: "30", image: alooti },
  { name: "Veg Burger", desc: "Juicy vegetable patty with fresh lettuce and sauce", price: "60", image: vegburger },
  { name: "Sandwiches", desc: "Toasted sandwich with fresh vegetables and cheese", price: "50", image: sandwich },
  { name: "Paneer Wrap", desc: "Soft wrap filled with spiced paneer and veggies", price: "70", image: paneerwrap },
  { name: "Veg Momo", desc: "Steamed dumplings filled with seasoned vegetables", price: "50", image: vegmomo },
  { name: "Paneer Momo", desc: "Steamed dumplings filled with spicy paneer", price: "60", image: paneermomo },
  { name: "Soya Chaap", desc: "Grilled soya chunks marinated in Indian spices", price: "80", image: soyachap },
  { name: "Veg Thali", desc: "A wholesome meal with rice, dal, curry & sides", price: "150", image: vegthali },
  { name: "Chole Chawal", desc: "Spicy chickpea curry served with steamed rice", price: "100", image: chloechawal },
  { name: "Aloo Paratha", desc: "Indian flatbread stuffed with spiced potatoes", price: "40", image: alooparatha },
  { name: "Paneer Paratha", desc: "Indian flatbread stuffed with spiced paneer", price: "60", image: paneerparatha },
  { name: "Rajma Chawal", desc: "Kidney beans curry served with steamed rice", price: "110", image: rajmachawal },
  { name: "Gulab Jamun", desc: "Soft milk dumplings soaked in sugar syrup", price: "20", image: gulab },
  { name: "Rasgulla", desc: "Spongy cheese balls soaked in sugar syrup", price: "20", image: Rasgulla },
  

  ];

  return (
    <section id="dishesSection" style={{ padding: "60px 40px", background: "#be5252ff" ,backgroundImage: `url(${mainbg})`,}}>
      <h2 style={{ fontSize: "32px", marginBottom: "20px", textAlign: "center" }}>Popular Dishes</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))", gap: "25px", maxWidth: "1000px", margin: "0 auto" }}>
        {dishes.map((d, i) => (
          <div key={i} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "20px", background: "#fff", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
            <img src={d.image} alt={d.name} style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "8px", marginBottom: "15px" }} />
            <h3 style={{ fontSize: "22px", marginBottom: "10px" }}>{d.name}</h3>
            <p style={{ marginBottom: "10px", color: "#666" }}>{d.desc}</p>
            <p style={{ fontWeight: "bold", marginBottom: "5px", color: "#e63946" }}>₹{d.price}</p>
            <button onClick={() => addToCart(d)} style={{ marginTop: "10px", padding: "10px 20px", background: "#e63946", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
