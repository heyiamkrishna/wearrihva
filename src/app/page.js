
"use client";

import { useEffect, useState } from "react";
import "./home.css";
import Navbar from "./components/Navbar";

export default function Home() {
  const [time, setTime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prev) => (prev + 1) % 4);
    }, 500);

    return () => clearInterval(interval);
  }, []);

  return (
    <main className="home">

      {/* Animated background */}
      <div className="background-pattern">
        {Array.from({ length: 100 }).map((_, i) => (
          <span
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              top: `${(i * 19) % 100}%`,
              animationDelay: `${(i % 10) * 0.4}s`,
            }}
          >
            {i % 3 === 0 ? "R" : i % 3 === 1 ? "01" : "V"}
          </span>
        ))}
      </div>

   <Navbar/>

      {/* Hero */}
      <section className="hero">

        <div className="announcement">
          <span className="live-dot"></span>
          A NEW FASHION EXPERIENCE IS COMING
        </div>

        <div className="hero-title">
          <h1>RIHVA</h1>
          <div className="title-line"></div>
        </div>

        <h2>
          Redefining the way
          <br />
          <span>you express yourself.</span>
        </h2>

        <p className="hero-description">
          Contemporary fashion. Individual expression.
          <br />
          A new chapter in everyday clothing is taking shape.
        </p>

        {/* Launch animation */}
        <div className="launch-container">
          <div className="launch-label">
            <span className="launch-dot"></span>
            WEBSITE UNDER DEVELOPMENT
          </div>

          <h3 className="launch-text">
            LAUNCHING SOON
            <span className="launch-dots">
              {".".repeat(time)}
            </span>
          </h3>

          <p className="launch-subtitle">
            Something worth waiting for.
          </p>
        </div>

        <a href="/about" className="about-link">
          GET TO KNOW US <span>↗</span>
        </a>

      </section>

      {/* Bottom footer */}
      <footer className="footer">
        <span>© 2026 RIHVA. ALL RIGHTS RESERVED.</span>
        <span>MADE FOR INDIVIDUAL EXPRESSION.</span>
        <a href="/about">ABOUT RIHVA ↗</a>
      </footer>

    </main>
  );
}
