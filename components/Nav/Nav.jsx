"use client";

import { useEffect, useState } from "react";
import styles from "./Nav.module.css";

const LINKS = [
  { label: "Home", href: "#home" },
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`${styles.nav} ${scrolled ? styles.navScrolled : ""}`}>
      <a
        href="#home"
        className={styles.brand}
        onClick={closeMenu}
      >
        M<span className={styles.brandAccent}>A</span>A
      </a>

      <nav className={styles.links} aria-label="Main navigation">
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className={styles.link}
            onClick={closeMenu}
          >
            {link.label}
          </a>
        ))}
      </nav>

      <a
        href="#contact"
        className={styles.cta}
        onClick={closeMenu}
      >
        Let&apos;s talk
      </a>

      <button
        type="button"
        className={styles.menuButton}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls={open ? "mobile-navigation" : undefined}
        onClick={() => setOpen((v) => !v)}
      >
        <span className={`${styles.bar} ${open ? styles.barOpenTop : ""}`} />
        <span className={`${styles.bar} ${open ? styles.barOpenMid : ""}`} />
        <span className={`${styles.bar} ${open ? styles.barOpenBottom : ""}`} />
      </button>

      {open && (
        <nav id="mobile-navigation" className={styles.mobileMenu} aria-label="Mobile navigation">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={closeMenu}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            Let&apos;s talk
          </a>
        </nav>
      )}
    </header>
  );
}
