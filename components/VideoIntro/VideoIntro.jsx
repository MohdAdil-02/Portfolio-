"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import gsap from "gsap";
import dynamic from "next/dynamic";
import styles from "./VideoIntro.module.css";

const CinematicLayer = dynamic(() => import("../CinematicLayer/CinematicLayer"), { ssr: false });

const VIDEO_SRC = "/videos/hero-talking-head.mp4";
const POSTER_SRC = "/videos/hero-poster.webp";

export default function VideoIntro({
  eyebrow = "Frontend Engineer & Creative Developer",
  firstName = "Alex",
  lastName = "Rivera",
  subtitle = "I design and build cinematic, high-performance interfaces where motion, sound and story meet the web.",
  nextSectionId = "next-section",
}) {
  const sectionRef = useRef(null);
  const fgVideoRef = useRef(null);
  const bgVideoRef = useRef(null);
  const eyebrowRef = useRef(null);
  const nameLine1Ref = useRef(null);
  const nameLine2Ref = useRef(null);
  const subtitleRef = useRef(null);
  const controlsRef = useRef(null);
  const scrollIndicatorRef = useRef(null);
  const soundHintRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [showSoundHint, setShowSoundHint] = useState(true);
  const [videoError, setVideoError] = useState(false);
  const [canAutoplay, setCanAutoplay] = useState(false);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setCanAutoplay(!motion.matches);
      if (motion.matches) {
        fgVideoRef.current?.pause();
        bgVideoRef.current?.pause();
      }
    };
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  const handleVideoError = useCallback(() => {
    setVideoError(true);
    // eslint-disable-next-line no-console
    console.error(
      `[VideoIntro] Could not load "${VIDEO_SRC}". Check that the file exists at ` +
        `public${VIDEO_SRC} and is a browser-playable H.264 MP4.`
    );
  }, []);

  // --- GSAP entrance timeline -------------------------------------------------
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      tl.set(sectionRef.current, { autoAlpha: 0 })
        .to(sectionRef.current, { autoAlpha: 1, duration: 1.1 })
        .from(
          eyebrowRef.current,
          { y: 18, autoAlpha: 0, duration: 0.8 },
          0.35
        )
        .from(
          nameLine1Ref.current,
          { y: 60, autoAlpha: 0, duration: 1.1, ease: "power4.out" },
          0.5
        )
        .from(
          nameLine2Ref.current,
          { y: 60, autoAlpha: 0, duration: 1.1, ease: "power4.out" },
          0.65
        )
        .from(
          subtitleRef.current,
          { y: 24, autoAlpha: 0, duration: 0.9 },
          0.95
        )
        .from(
          controlsRef.current,
          { y: 16, autoAlpha: 0, duration: 0.8 },
          1.1
        )
        .from(
          scrollIndicatorRef.current,
          { autoAlpha: 0, duration: 1 },
          1.3
        );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // --- Auto-hide the "tap for sound" badge after a few seconds --------------
  useEffect(() => {
    if (!canAutoplay || !showSoundHint) return;
    const timer = setTimeout(() => {
      gsap.to(soundHintRef.current, {
        autoAlpha: 0,
        y: 8,
        duration: 0.6,
        ease: "power2.in",
        onComplete: () => setShowSoundHint(false),
      });
    }, 4500);
    return () => clearTimeout(timer);
  }, [canAutoplay, showSoundHint]);

  // --- Controls -----------------------------------------------------
  // Once the video completes one full playthrough, mute it, then continue
  // the loop silently — avoids the talking-head audio repeating endlessly.
  const handleVideoEnded = useCallback(() => {
    const video = fgVideoRef.current;
    if (!video) return;
    video.muted = true;
    setIsMuted(true);
    video.currentTime = 0;
    video.play().catch(() => {});
  }, []);

  const togglePlay = useCallback(() => {
    const video = fgVideoRef.current;
    const bgVideo = bgVideoRef.current;
    if (!video) return;

    if (video.paused) {
      video.play().catch(() => {});
      if (bgVideo?.currentSrc) bgVideo.play().catch(() => {});
    } else {
      video.pause();
      bgVideo?.pause();
    }
  }, []);

  const toggleMute = useCallback(() => {
    const video = fgVideoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    setIsMuted(next);
    if (!next) {
      // Sound just turned on — the hint has served its purpose.
      setShowSoundHint(false);
    }
  }, []);

  const scrollToNext = useCallback(() => {
    const target = document.getElementById(nextSectionId);
    if (target) {
      target.scrollIntoView();
    } else {
      window.scrollTo({ top: window.innerHeight });
    }
  }, [nextSectionId]);

  return (
    <section id="home" ref={sectionRef} className={styles.hero} aria-label="Intro">
      {/* Sticky pinned video stage */}
      <div className={styles.stage}>
        {/* Ambient blurred duplicate — sets the atmosphere */}
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={canAutoplay ? VIDEO_SRC : undefined}
          autoPlay={canAutoplay}
          loop
          muted
          playsInline
          aria-hidden="true"
          tabIndex={-1}
          onError={handleVideoError}
        />

        {/* Foreground talking-head video */}
        <video
          ref={fgVideoRef}
          className={styles.fgVideo}
          src={VIDEO_SRC}
          poster={POSTER_SRC}
          autoPlay={canAutoplay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          muted={isMuted}
          playsInline
          preload="none"
          onError={handleVideoError}
          onEnded={handleVideoEnded}
        />

        {/* Fallback shown if the video file is missing or unplayable, so the
            layout never breaks and the problem is obvious at a glance. */}
        {videoError && (
          <div className={styles.videoFallback} role="alert">
            <p className={styles.videoFallbackTitle}>Video unavailable</p>
            <p className={styles.videoFallbackText}>
              Couldn&apos;t load <code>{VIDEO_SRC}</code>. Confirm the file
              exists at <code>public{VIDEO_SRC}</code> and is an H.264 MP4.
            </p>
          </div>
        )}

        {/* Cinematic gradient overlays for legibility + mood */}
        <div className={styles.gradientBottom} />
        <div className={styles.gradientTop} />
        <div className={styles.vignette} />

        {/* Three.js floating ember / bokeh layer */}
        {canAutoplay && <CinematicLayer className={styles.particleLayer} />}

        {/* Sound hint badge */}
        {canAutoplay && showSoundHint && (
          <button
            ref={soundHintRef}
            type="button"
            className={styles.soundHint}
            onClick={toggleMute}
          >
            <span className={styles.soundHintPulse} />
            Tap for sound
          </button>
        )}

        {/* Content overlay */}
        <div className={styles.content}>
          <p ref={eyebrowRef} className={styles.eyebrow}>
            {eyebrow}
          </p>

          <h1 className={styles.name}>
            <span ref={nameLine1Ref} className={styles.nameLine}>
              {firstName}
            </span>
            <span ref={nameLine2Ref} className={styles.nameLine}>
              {lastName}
            </span>
          </h1>

          <p ref={subtitleRef} className={styles.subtitle}>
            {subtitle}
          </p>
          <a className={styles.workLink} href={`#${nextSectionId}`}>Explore my work</a>
        </div>

        {/* Playback controls */}
        <div ref={controlsRef} className={styles.controls}>
          <button
            type="button"
            className={styles.glassButton}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <IconPause /> : <IconPlay />}
          </button>
          <button
            type="button"
            className={styles.glassButton}
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <IconMuted /> : <IconUnmuted />}
          </button>
        </div>

        {/* Scroll indicator */}
        <button
          ref={scrollIndicatorRef}
          type="button"
          className={styles.scrollIndicator}
          onClick={scrollToNext}
          aria-label="Scroll to next section"
        >
          <span className={styles.scrollLabel}>Scroll</span>
          <span className={styles.scrollLine}>
            <span className={styles.scrollPulse} />
          </span>
        </button>
      </div>
    </section>
  );
}

/* --- Minimal inline icon set (no external icon dependency) --------------- */

function IconPlay() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M4 2.5L13.5 8L4 13.5V2.5Z" fill="currentColor" />
    </svg>
  );
}

function IconPause() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="3.5" y="2.5" width="3" height="11" rx="0.75" fill="currentColor" />
      <rect x="9.5" y="2.5" width="3" height="11" rx="0.75" fill="currentColor" />
    </svg>
  );
}

function IconMuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 6h2.6L9 3v10L4.6 10H2V6Z" fill="currentColor" />
      <path
        d="M11 5.5c1.4 1.4 1.4 3.6 0 5"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.35"
      />
      <path
        d="M2.5 2.5l11 11"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function IconUnmuted() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M2 6h2.6L9 3v10L4.6 10H2V6Z" fill="currentColor" />
      <path
        d="M11 5.3c1.6 1.5 1.6 3.9 0 5.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M12.8 3.3c2.7 2.6 2.7 6.8 0 9.4"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}
