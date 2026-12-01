"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./About.module.css";

gsap.registerPlugin(ScrollTrigger);

const PHOTO_SRC = "/images/about-photo.jpg.png";

const MARQUEE_SKILLS = [
  "Full-Stack Development",
  "React.js",
  "Next.js",
  "Node.js",
  "Express.js",
  "AI Integration",
  "Gemini API",
  "MongoDB",
  "PostgreSQL",
  "Data Structures & Algorithms",
  "REST APIs",
  "TypeScript",
];

export default function About() {
  const sectionRef = useRef(null);
  const [photoOk, setPhotoOk] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.reveal}`, {
        y: 40,
        autoAlpha: 0,
        duration: 1,
        ease: "power3.out",
        stagger: 0.12,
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
    <section id="about" ref={sectionRef} className={styles.about}>
      <div className={styles.inner}>
        <p className={`${styles.eyebrow} ${styles.reveal}`}>About</p>

        <div className={`${styles.marquee} ${styles.reveal}`} aria-hidden="true">
          <div className={styles.marqueeTrack}>
            {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((skill, i) => (
              <span key={`${skill}-${i}`} className={styles.marqueeItem}>
                {skill}
                <span className={styles.marqueeDot}>·</span>
              </span>
            ))}
          </div>
        </div>

        <div className={styles.grid}>
          <div className={styles.textCol}>
            <h2 className={`${styles.heading} ${styles.reveal}`}>
              I build full-stack, AI-integrated products —{" "}
              <span className={styles.accent}>from prompt to live preview.</span>
            </h2>

            <p className={`${styles.body} ${styles.reveal}`}>
              I&apos;m Mohd Adil Ansari, a full-stack developer and
              final-year Computer Science student building web
              applications with React, Node.js, Express.js and modern LLM
              APIs. I&apos;ve shipped a full-stack AI website builder from
              concept to a working demo in a 24-hour hackathon, and built
              a search-engine backend from first principles — inverted
              indexing, tokenization and relevance ranking included. I
              move comfortably across the stack: no-code UI design on one
              end, ranking algorithms and indexing pipelines on the
              other.
            </p>

            <div className={`${styles.statRow} ${styles.reveal}`}>
              <div className={styles.stat}>
                <span className={styles.statValue}>8.3</span>
                <span className={styles.statLabel}>CGPA · B.Tech CSE</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>2027</span>
                <span className={styles.statLabel}>Graduating</span>
              </div>
              <div className={styles.statDivider} />
              <div className={styles.stat}>
                <span className={styles.statValue}>24h</span>
                <span className={styles.statLabel}>Hackathon build</span>
              </div>
            </div>
          </div>

          {photoOk && (
            <div className={`${styles.photoCol} ${styles.reveal}`}>
              <div className={styles.photoFrame}>
                <img
                  src={PHOTO_SRC}
                  alt="Mohd Adil Ansari"
                  className={styles.photo}
                  onError={() => setPhotoOk(false)}
                />
                <div className={styles.photoOverlay} />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
