"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Contact.module.css";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Email", value: "mohdadilansari02@gmail.com", href: "mailto:mohdadilansari02@gmail.com" },
  { label: "Phone", value: "+91 7266929361", href: "tel:+917266929361" },
  { label: "LinkedIn", value: "View profile", href: "https://www.linkedin.com/in/mohd-adil-ansari-/" },
  { label: "GitHub", value: "View profile", href: "https://github.com/MohdAdil-02" },
  { label: "LeetCode", value: "View profile", href: "https://leetcode.com/u/MohdAdil02/" },
  { label: "Instagram", value: "View profile", href: "https://www.instagram.com/md.adil_02/" },
];

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.reveal}`, {
        y: 30,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className={styles.contact}>
      <div className={styles.inner}>
        <p className={`${styles.eyebrow} ${styles.reveal}`}>Contact</p>
        <h2 className={`${styles.heading} ${styles.reveal}`}>
          Let&apos;s build something worth shipping.
        </h2>
        <p className={`${styles.body} ${styles.reveal}`}>
          Open to full-stack and AI-integrated engineering roles. Reach out
          directly, or find me on the links below.
        </p>

        <div className={`${styles.linkGrid} ${styles.reveal}`}>
          {LINKS.map((link) => (
            <a key={link.label} href={link.href} className={styles.linkCard}>
              <span className={styles.linkLabel}>{link.label}</span>
              <span className={styles.linkValue}>{link.value}</span>
            </a>
          ))}
        </div>

        <a
          href="mailto:mohdadilansari02@gmail.com"
          className={`${styles.bigCta} ${styles.reveal}`}
        >
          Let&apos;s talk
        </a>
      </div>

      <div className={styles.footer}>
        <div className={styles.footerBgImage} aria-hidden="true" />
        <div className={styles.footerBgOverlay} aria-hidden="true" />
        <h3 className={styles.footerName}>MOHD ADIL ANSARI</h3>
        <div className={styles.footerBottom}>
          <span>© 2026 Mohd Adil Ansari. All rights reserved.</span>
          <span className={styles.footerTag}>
            Designed &amp; developed with precision.
          </span>
        </div>
      </div>
    </section>
  );
}
