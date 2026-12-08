
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import "./navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const links = [
    { label: "Home", href: "/" },
    { label: "About RIHVA", href: "/about" },
  ];

  return (
    <>
      <header className="rihva-navbar">

        {/* LOGO */}
        <Link
          href="/"
          className="rihva-nav-logo"
          aria-label="RIHVA homepage"
        >
          <Image
            src="/rihva-logo.png"
            alt="RIHVA"
            width={145}
            height={55}
            priority
          />
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="rihva-desktop-nav" aria-label="Main navigation">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={pathname === link.href ? "nav-active" : ""}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* RIGHT SIDE */}
        <div className="rihva-nav-right">

          <Link href="/#vision" className="rihva-discover">
            Discover RIHVA
            <span>↗</span>
          </Link>

          {/* HAMBURGER BUTTON */}
          <button
            className={`rihva-menu-toggle ${
              menuOpen ? "is-open" : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="rihva-mobile-menu"
          >
            <span></span>
            <span></span>
          </button>

        </div>
      </header>

      {/* MOBILE FULLSCREEN MENU */}
      <div
        id="rihva-mobile-menu"
        className={`rihva-mobile-menu ${
          menuOpen ? "menu-visible" : ""
        }`}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >

        <div className="rihva-menu-content">

          <div className="rihva-menu-heading">
            <span>EXPLORE RIHVA</span>
            <span>DELHI, INDIA</span>
          </div>

          <nav className="rihva-mobile-links" aria-label="Mobile navigation">

            {links.map((link, index) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className={
                  pathname === link.href ? "mobile-active" : ""
                }
                style={{ "--item-index": index }}
                tabIndex={menuOpen ? 0 : -1}
              >
                <span className="mobile-link-number">
                  0{index + 1}
                </span>

                <span className="mobile-link-text">
                  {link.label}
                </span>

                <span className="mobile-link-arrow">↗</span>
              </Link>
            ))}

          </nav>

          <div className="rihva-menu-bottom">
            <div>
              <span>FOLLOW OUR JOURNEY</span>
              <a
                href="https://www.instagram.com/rihva/"
                target="_blank"
                rel="noreferrer"
              >
                INSTAGRAM ↗
              </a>
            </div>

            <p>© 2026 RIHVA · DELHI, INDIA</p>
          </div>

        </div>
      </div>
    </>
  );
}
