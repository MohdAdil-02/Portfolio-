"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import styles from "./Work.module.css";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    index: "01",
    tag: "AI · Full-Stack",
    title: "AI-Powered Full-Stack Website Builder",
    description:
      "A full-stack app that generates, edits, and manages complete websites from a single natural-language prompt — no code required. Includes a no-code visual interface and live in-browser editing via iFrames and postMessage.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js", "Gemini API"],
    image: "/images/experience-bg.jpg.png",
  },
  {
    index: "02",
    tag: "Systems · Search",
    title: "Mini Search Engine",
    description:
      "A search backend built from first principles: an inverted index with write-time indexing, a shared tokenization/normalization pipeline, and term-frequency ranking to score and sort documents by relevance.",
    stack: ["React", "Tailwind CSS", "Node.js", "Express.js"],
    image: "/images/project-search-engine.jpg",
  },
  {
    index: "03",
    tag: "Hackathon",
    title: "GenIgnite Hackathon — AI Website Builder Demo",
    description:
      "Took the AI website builder from idea to a working demo in 24 hours as part of a sponsored hackathon — owning frontend UI, Gemini API integration, and live-preview editing under time pressure.",
    stack: ["React", "Gemini API", "Rapid Prototyping"],
    image: "/images/project-hackathon.jpg",
  },
];

function ProjectThumb({ src }) {
  const [ok, setOk] = useState(true);
  if (!ok) return null;
  return (
    <div className={styles.thumb}>
      <img src={src} alt="" loading="lazy" decoding="async" onError={() => setOk(false)} />
      <div className={styles.thumbOverlay} />
    </div>
  );
}

export default function Work() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(`.${styles.card}`, {
        y: 46,
        autoAlpha: 0,
        duration: 0.9,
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
    <section id="work" ref={sectionRef} className={styles.work}>
      <div className={styles.inner}>
        <p className={styles.eyebrow}>Featured Work</p>
        <h2 className={styles.heading}>Things I&apos;ve built</h2>

        <div className={styles.list}>
          {PROJECTS.map((project) => (
            <article key={project.index} className={styles.card}>
              <ProjectThumb src={project.image} />

              <div className={styles.cardTop}>
                <span className={styles.cardIndex}>{project.index}</span>
                <span className={styles.cardTag}>{project.tag}</span>
              </div>

              <h3 className={styles.cardTitle}>{project.title}</h3>
              <p className={styles.cardDescription}>{project.description}</p>

              <div className={styles.cardFooter}>
                <div className={styles.stackRow}>
                  {project.stack.map((tech) => (
                    <span key={tech} className={styles.stackTag}>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
