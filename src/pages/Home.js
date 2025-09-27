import React from "react";
import { useNavigate } from "react-router-dom";
import HomeImage from "./New folder/HomeImage.jpg"
import mainbg from "./New folder/mainbg.jpg"

export default function Home() {
  const navigate = useNavigate();

  return (
    <div>
    
    <section style={{ 
      // textAlign: "center", 
      // padding: "80px 20px",
      //  background: "#67bed7ff" ,
      //  backgroundImage:{HomeImage},
        textAlign: "center",
          padding: "80px 20px",
          backgroundImage: `url(${HomeImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
          color: "#7b6969ff", // makes text visible on image
           }}>
        {/* <img 
      // src={HomeImage} 
      // alt="Hero Banner"
      //  style={{ maxWidth: "600px", width: "100%", borderRadius: "12px", marginBottom: "30px" }} 
      //  /> */}
      <h1 style={{ fontSize: "48px", marginBottom: "20px", color: "#222" }}>Craving Something?</h1>
      <p style={{ fontSize: "20px", marginBottom: "30px", color: "#171515ff" }}>Get your favorite meals delivered fresh and fast <br /> from the best kitchens near you</p>

      
      <button onClick={() => navigate("/dishes")} style={{ padding: "15px 30px", background: "#e63946", color: "#fff", border: "none", borderRadius: "8px", fontSize: "18px", cursor: "pointer" }}>
        Order Now
      </button>
    </section>
    </div>
  );
}
