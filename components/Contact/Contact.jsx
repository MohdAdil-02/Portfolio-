"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Contact.module.css";

gsap.registerPlugin(ScrollTrigger);

const LINKS = [
  { label: "Email", value: "mohdadilansari02@gmail.com", href: "mailto:mohdadilansari02@gmail.com" },
  { label: "Phone", value: "+91 7266929361", href: "tel:+917266929361" },
  { label: "LinkedIn", value: "View profile", href: "#" },
  { label: "GitHub", value: "View profile", href: "#" },
  { label: "LeetCode", value: "View profile", href: "#" },
];

export default function Contact() {
  const sectionRef = useRef(null);

  useEffect(() => {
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

        <p className={`${styles.footer} ${styles.reveal}`}>
          Mohd Adil Ansari — Full-Stack Developer
        </p>
      </div>
    </section>
  );
}
