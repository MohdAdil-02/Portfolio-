"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Achievements.module.css";

gsap.registerPlugin(ScrollTrigger);

const ACHIEVEMENTS = [
  {
    value: "24h",
    title: "Hackathon to Production",
    detail:
      "Took an AI website builder from idea to working demo in 24 hours at the GenIgnite Hackathon, owning frontend, API integration and live-preview editing.",
  },
  {
    value: "IBM",
    title: "AI Virtual Internship",
    detail:
      "Completed the Artificial Intelligence virtual internship via FSP, issued by IBM and the IBM Developer Skills Network, 2025.",
  },
  {
    value: "8.3",
    title: "Academic Standing",
    detail:
      "Maintaining an 8.3 CGPA in B.Tech Computer Science & Engineering at Lloyd Institute of Engineering and Technology.",
  },
];

export default function Achievements() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        y: 36,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.14,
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
    <section id="achievements" ref={sectionRef} className={styles.achievements}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Achievements</p>
        <h2 className={styles.heading}>A few markers along the way</h2>

        <div className={styles.grid}>
          {ACHIEVEMENTS.map((a) => (
            <div key={a.title} className={styles.card}>
              <span className={styles.cardValue}>{a.value}</span>
              <h3 className={styles.cardTitle}>{a.title}</h3>
              <p className={styles.cardDetail}>{a.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
