"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/**
 * CinematicLayer
 * A transparent, fullscreen Three.js overlay that renders slow-floating
 * warm ember / cool monitor-blue bokeh particles with additive blending.
 * Purely decorative — pointer-events are disabled so it never blocks the UI.
 */
export default function CinematicLayer({ className }) {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    // Respect reduced-motion preference: render a single static frame only.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = mount.clientWidth;
    let height = mount.clientHeight;

    // --- Renderer -----------------------------------------------------
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: false,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // --- Scene / Camera -------------------------------------------------
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.z = 12;

    // --- Particle geometry ----------------------------------------------
    const PARTICLE_COUNT = width < 640 ? 60 : 140;
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT); // per-particle phase offset
    const speeds = new Float32Array(PARTICLE_COUNT);
    const sizes = new Float32Array(PARTICLE_COUNT);
    const colorMix = new Float32Array(PARTICLE_COUNT); // 0 = ember, 1 = blue

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3 + 0] = (Math.random() - 0.5) * 16; // x
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8; // z
      seeds[i] = Math.random() * Math.PI * 2;
      speeds[i] = 0.15 + Math.random() * 0.35;
      sizes[i] = 0.35 + Math.random() * 1.4;
      colorMix[i] = Math.random();
    }

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("aSeed", new THREE.BufferAttribute(seeds, 1));
    geometry.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aMix", new THREE.BufferAttribute(colorMix, 1));

    // Soft round glow sprite, generated on a canvas (no external asset needed).
    const spriteTexture = makeGlowTexture();

    const emberColor = new THREE.Color(0xff8a4c);
    const blueColor = new THREE.Color(0x6cb8ff);

    const material = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uTexture: { value: spriteTexture },
        uEmber: { value: emberColor },
        uBlue: { value: blueColor },
        uPixelRatio: { value: Math.min(window.devicePixelRatio, 1.75) },
      },
      vertexShader: /* glsl */ `
        uniform float uTime;
        uniform float uPixelRatio;
        attribute float aSeed;
        attribute float aSpeed;
        attribute float aSize;
        attribute float aMix;
        varying float vMix;
        varying float vFlicker;

        void main() {
          vMix = aMix;

          vec3 p = position;
          // Slow dreamy sine-wave drift, unique per particle via aSeed.
          p.x += sin(uTime * aSpeed + aSeed) * 0.6;
          p.y += cos(uTime * aSpeed * 0.8 + aSeed) * 0.4 + sin(uTime * 0.05) * 0.5;
          p.z += sin(uTime * aSpeed * 0.5 + aSeed * 2.0) * 0.3;

          vFlicker = 0.65 + 0.35 * sin(uTime * 1.3 + aSeed * 3.0);

          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aSize * uPixelRatio * (220.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform sampler2D uTexture;
        uniform vec3 uEmber;
        uniform vec3 uBlue;
        varying float vMix;
        varying float vFlicker;

        void main() {
          vec4 tex = texture2D(uTexture, gl_PointCoord);
          vec3 color = mix(uEmber, uBlue, vMix);
          float alpha = tex.a * vFlicker * 0.85;
          gl_FragColor = vec4(color * tex.a, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
    });

    const points = new THREE.Points(geometry, material);
    scene.add(points);

    // --- Mouse parallax ---------------------------------------------------
    const pointer = { x: 0, y: 0 };
    const targetCamera = { x: 0, y: 0 };

    function handlePointerMove(e) {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    // --- Resize -------------------------------------------------------
    function handleResize() {
      width = mount.clientWidth;
      height = mount.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    }
    window.addEventListener("resize", handleResize);

    // --- Render loop -----------------------------------------------------
    let rafId;
    const clock = new THREE.Clock();

    function tick() {
      const elapsed = clock.getElapsedTime();
      material.uniforms.uTime.value = elapsed;

      // Gentle eased parallax toward pointer position.
      targetCamera.x += (pointer.x * 0.8 - targetCamera.x) * 0.02;
      targetCamera.y += (-pointer.y * 0.5 - targetCamera.y) * 0.02;
      camera.position.x = targetCamera.x;
      camera.position.y = targetCamera.y;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(tick);
    }

    if (prefersReducedMotion) {
      renderer.render(scene, camera);
    } else {
      tick();
    }

    // --- Cleanup -----------------------------------------------------
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      geometry.dispose();
      material.dispose();
      spriteTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === mount) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={className} aria-hidden="true" />;
}

/** Generates a soft radial-gradient glow sprite on an offscreen canvas. */
function makeGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.25, "rgba(255,255,255,0.6)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}
