"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Experience.module.css";

gsap.registerPlugin(ScrollTrigger);

const TIMELINE = [
  {
    year: "2026",
    title: "Full-Stack Developer",
    org: "GenIgnite Hackathon (Sponsored)",
    points: [
      "Built and shipped a full-stack AI website builder in 24 hours under hackathon time constraints, from concept to a working demo.",
      "Owned the project end-to-end — frontend UI, Gemini API integration, and live-preview editing — as part of a rapid-prototyping team.",
    ],
  },
  {
    year: "2026",
    title: "AI-Powered Full-Stack Website Builder",
    org: "Personal Project — React, Tailwind, Node.js, Express.js, Gemini API",
    points: [
      "Generates, edits, and manages complete websites from a single natural-language prompt, no code required.",
      "Designed a no-code visual interface in React and Tailwind that abstracts underlying code complexity from the user.",
      "Built live in-browser editing using iFrames and the postMessage API, so users click and edit text directly on the live preview.",
    ],
  },
  {
    year: "2026",
    title: "Mini Search Engine",
    org: "Personal Project — React, Tailwind, Node.js, Express.js",
    points: [
      "Built a search backend using an inverted index with write-time indexing for fast keyword lookups at query time.",
      "Designed a tokenization and normalization pipeline (lowercasing, stop-word removal) shared across indexing and querying.",
      "Implemented term-frequency ranking to score and sort documents by relevance across multi-keyword queries.",
    ],
  },
  {
    year: "2023 — 2027",
    title: "B.Tech, Computer Science & Engineering",
    org: "Lloyd Institute of Engineering and Technology, Greater Noida",
    points: ["CGPA 8.3"],
  },
];

export default function Experience() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(`.${styles.item}`, {
        x: -24,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.15,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 70%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" ref={sectionRef} className={styles.experience}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Experience</p>
        <h2 className={styles.heading}>Where the work happened</h2>

        <div className={styles.timeline}>
          {TIMELINE.map((entry) => (
            <div key={entry.title} className={styles.item}>
              <div className={styles.itemMarker}>
                <span className={styles.itemDot} />
                <span className={styles.itemLine} />
              </div>
              <div className={styles.itemContent}>
                <span className={styles.itemYear}>{entry.year}</span>
                <h3 className={styles.itemTitle}>{entry.title}</h3>
                <p className={styles.itemOrg}>{entry.org}</p>
                <ul className={styles.itemPoints}>
                  {entry.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
