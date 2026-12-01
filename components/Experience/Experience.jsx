"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCE = [
  {
    index: "01",
    period: "2026",
    type: "Sponsored Hackathon",
    role: "Full-Stack Developer",
    org: "GenIgnite Hackathon",
    points: [
      "Built and shipped a full-stack AI website builder in 24 hours under hackathon time constraints, from concept to a working demo.",
      "Owned the project end-to-end — frontend UI, Gemini API integration, and live-preview editing — as part of a rapid-prototyping team.",
      "Demonstrated rapid prototyping, AI integration, and full-stack delivery under pressure.",
    ],
    tags: ["React", "Node.js", "Express.js", "Gemini API"],
  },
  {
    index: "02",
    period: "2025",
    type: "Certification",
    role: "AI Virtual Internship",
    org: "IBM · IBM Developer Skills Network (via FSP)",
    points: [
      "Completed a structured virtual internship program in Artificial Intelligence, issued by IBM and the IBM Developer Skills Network.",
    ],
    tags: ["Artificial Intelligence", "IBM SkillsBuild"],
  },
  {
    index: "03",
    period: "2023 — 2027",
    type: "Education",
    role: "B.Tech, Computer Science & Engineering",
    org: "Lloyd Institute of Engineering and Technology, Greater Noida",
    points: ["Maintaining a CGPA of 8.3 across the program."],
    tags: ["Data Structures & Algorithms", "CGPA 8.3"],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        y: 40,
        autoAlpha: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 72%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Experience</p>
        <h2 className={styles.heading}>Where the work happened</h2>

        <div className={styles.list}>
          {EXPERIENCE.map((entry) => (
            <article key={entry.index} className={styles.card}>
              <div className={styles.cardHeader}>
                <span className={styles.cardIndex}>{entry.index}</span>
                <div className={styles.cardMeta}>
                  <span className={styles.cardPeriod}>{entry.period}</span>
                  <span className={styles.cardType}>{entry.type}</span>
                </div>
              </div>

              <h3 className={styles.cardRole}>{entry.role}</h3>
              <p className={styles.cardOrg}>{entry.org}</p>

              <ul className={styles.cardPoints}>
                {entry.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              <div className={styles.tagRow}>
                {entry.tags.map((tag) => (
                  <span key={tag} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
