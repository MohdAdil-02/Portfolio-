"use client";

import { useRef } from "react";
import Image from "next/image";
import styles from "./VideoIntro.module.css";

export default function VideoIntro() {
  const dialog = useRef(null);
  const video = useRef(null);
  const playButton = useRef(null);

  function openIntro() {
    dialog.current.showModal();
    video.current.play().catch(() => {});
  }

  function onClose() {
    video.current.pause();
    playButton.current.focus({ preventScroll: true });
  }

  return (
    <section id="home" className={styles.hero} aria-labelledby="intro-title">
      <div className={styles.stage}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>Full-stack developer &amp; AI engineer</p>
          <h1 id="intro-title" className={styles.name}>
            Mohd Adil <span>Ansari<span className={styles.period}>.</span></span>
          </h1>
          <p className={styles.subtitle}>
            I build AI-powered web apps and search systems, from a prompt-to-website builder to an inverted index built from scratch.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#work">Explore my work</a>
            <a className={styles.secondary} href="#contact">Get in touch</a>
          </div>
        </div>

        <figure className={styles.media}>
          <div className={styles.frame}>
            <Image
              src="/videos/hero-poster.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 760px) 92vw, (max-width: 1300px) 48vw, 620px"
              className={styles.poster}
            />
            <button ref={playButton} type="button" onClick={openIntro} className={styles.play}>
              <span className={styles.playIcon} aria-hidden="true" />
              Watch intro
            </button>
          </div>
          <figcaption className={styles.caption}>Video introduction</figcaption>
        </figure>
      </div>

      <dialog ref={dialog} className={styles.dialog} aria-labelledby="video-title" onClose={onClose}>
        <header>
          <h2 id="video-title">Video introduction</h2>
          <form method="dialog">
            <button type="submit">Close</button>
          </form>
        </header>
        <video ref={video} src="/videos/hero-talking-head.mp4" poster="/videos/hero-poster.webp" preload="none" controls playsInline />
        <a href="#about" onClick={() => dialog.current.close()}>Read my introduction</a>
      </dialog>
    </section>
  );
}
