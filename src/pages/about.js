import React from "react";
import mainbg from "./New folder/mainbg.jpg"

export default function About() {
  return (
    <div>
      {/* About Section */}
      <section style={{ padding: "60px 40px", background: "#f8f9fa", textAlign: "center" ,backgroundImage: `url(${mainbg})`}}>
        <h2 style={{ fontSize: "36px", marginBottom: "20px", color: "#222" }}>About DesiDelights</h2>
        <p style={{ maxWidth: "800px", margin: "0 auto 30px auto", fontSize: "18px", color: "#555", lineHeight: "1.6" }}>
          At <span style={{ fontWeight: "bold", color: "#e63946" }}>DesiDelights</span>, we believe that food is more than
          just fuel — it’s an experience. Our mission is to connect people with their favorite flavors, delivering fresh
          and delicious meals straight to their doorstep. Whether it's sushi, pasta, tacos, or local street food, we bring
          joy in every bite.
        </p>

        {/* 👇 About Page Image */}
        {/* <img
          src=""
          alt="About FoodieHub"
          style={{ maxWidth: "600px", width: "100%", borderRadius: "12px", marginBottom: "30px" }}
        /> */}

        <p style={{ maxWidth: "700px", margin: "0 auto", fontSize: "16px", color: "#666" }}>
          Founded in 2025, DesiDelights has grown into a platform loved by foodies across the city. With hundreds of dishes
          to choose from, we make sure your cravings are satisfied — quickly, reliably, and with a smile.
        </p>
      </section>

      {/* Contact Section */}
      <section style={{ padding: "60px 40px", background: "#fff", textAlign: "center" ,backgroundImage: `url(${mainbg})`}}>
        <h2 style={{ fontSize: "32px", marginBottom: "20px", color: "#222" }}>Contact Us</h2>
        <p style={{ marginBottom: "30px", color: "#555" }}>
          Have questions, feedback, or partnership ideas? Get in touch with us!
        </p>

        {/* 👇 Contact Image */}
        {/* <img
          src=""
          alt="Contact FoodieHub"
          style={{ maxWidth: "400px", width: "100%", borderRadius: "12px", marginBottom: "30px" }}
        /> */}

        {/* Contact Form */}
        <form
          style={{
            maxWidth: "500px",
            margin: "0 auto",
            display: "flex",
            flexDirection: "column",
            gap: "15px",
          }}
          onSubmit={(e) => {
            e.preventDefault();
            alert("Thank you! We’ll get back to you soon.");
          }}
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "6px" }}
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "6px" }}
          />
          <textarea
            placeholder="Your Message"
            rows="4"
            required
            style={{ padding: "12px", border: "1px solid #ccc", borderRadius: "6px" }}
          ></textarea>
          <button
            type="submit"
            style={{
              padding: "12px",
              background: "#e63946",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Send Message
          </button>
        </form>
      </section>
    </div>
  );
}
