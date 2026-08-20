import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

import heroShoe from "./assets/hero-shoe.png";
import whiteShoe from "./assets/white-shoe.png";
import redShoe from "./assets/red-shoe.png";

const products = [
  {
    name: "Violet Strike",
    type: "Firm Ground Boots",
    image: heroShoe,
    accent: "Built for explosive movement",
  },
  {
    name: "Arena White",
    type: "Speed Football Boots",
    image: whiteShoe,
    accent: "Lightweight feel. Sharp touch.",
  },
  {
    name: "Air Strike",
    type: "Match Football Boots",
    image: redShoe,
    accent: "Made for attacking players",
  },
];

function App() {
  return (
    <div className="site">
      <header className="navbar">
        <a className="brand" href="#home" aria-label="Fighters Club home">
          <span className="brand-mark">FC</span>
          <span>
            <strong>FIGHTERS</strong>
            <small>CLUB</small>
          </span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          <a className="active" href="#home">Home</a>
          <a href="#featured">Shoes</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-whatsapp" href="#whatsapp">
          Join WhatsApp
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">FOOTBALL FOOTWEAR • INDIA</p>
            <h1>PLAY HARD.<br /><span>PLAY LIKE A FIGHTER.</span></h1>
            <p className="hero-text">
              Football shoes for players who demand grip, speed and confidence
              on every pitch. Discover the latest Fighters Club collection.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#featured">Explore Collection <span>→</span></a>
              <a className="secondary-button" href="#whatsapp">Talk to Us on WhatsApp</a>
            </div>

            <div className="hero-stats">
              <div><strong>01</strong><span>Built for football</span></div>
              <div><strong>INDIA</strong><span>Shipping across India</span></div>
              <div><strong>FC</strong><span>Fighters Club</span></div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-glow" />
            <img src={heroShoe} alt="Fighters Club purple football boots" />
            <div className="hero-badge">
              <span>NEW</span>
              <strong>DROP</strong>
            </div>
          </div>
        </section>

        <section className="intro" id="about">
          <div>
            <p className="eyebrow">THE FIGHTERS CLUB</p>
            <h2>Gear up. Step in.<br />Own the pitch.</h2>
          </div>
          <p>
            Fighters Club brings football footwear closer to players across
            India. Browse our latest boots and connect with us directly for
            availability, sizes and purchase details.
          </p>
        </section>

        <section className="featured" id="featured">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FEATURED COLLECTION</p>
              <h2>Made for the game.</h2>
            </div>
            <a href="#contact">View all shoes →</a>
          </div>

          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">
                  <span className="product-number">0{index + 1}</span>
                  <img src={product.image} alt={product.name} />
                </div>
                <div className="product-info">
                  <div>
                    <p>{product.type}</p>
                    <h3>{product.name}</h3>
                  </div>
                  <span className="product-arrow">↗</span>
                </div>
                <div className="product-accent">{product.accent}</div>
              </article>
            ))}
          </div>
        </section>

        <section className="whatsapp" id="whatsapp">
          <div>
            <p className="eyebrow">STAY CONNECTED</p>
            <h2>Never miss a new drop.</h2>
            <p>Join the Fighters Club WhatsApp group for new shoes, sizes and availability.</p>
          </div>
          <a className="whatsapp-button" href="#" onClick={(e) => e.preventDefault()}>
            Join WhatsApp Group <span>↗</span>
          </a>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-brand">
          <span className="brand-mark">FC</span>
          <div><strong>FIGHTERS CLUB</strong><span>Football footwear • India</span></div>
        </div>
        <div className="footer-copy">© 2026 Fighters Club. All rights reserved.</div>
      </footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
