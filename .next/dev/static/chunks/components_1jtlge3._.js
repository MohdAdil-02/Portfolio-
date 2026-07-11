(globalThis["TURBOPACK"] || (globalThis["TURBOPACK"] = [])).push([typeof document === "object" ? document.currentScript : undefined,
"[project]/components/CinematicLayer/CinematicLayer.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>CinematicLayer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/three/build/three.module.js [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CinematicLayer({ className }) {
    _s();
    const mountRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "CinematicLayer.useEffect": ()=>{
            const mount = mountRef.current;
            if (!mount) return;
            // Respect reduced-motion preference: render a single static frame only.
            const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            let width = mount.clientWidth;
            let height = mount.clientHeight;
            // --- Renderer -----------------------------------------------------
            const renderer = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["WebGLRenderer"]({
                alpha: true,
                antialias: false,
                powerPreference: "high-performance"
            });
            renderer.setSize(width, height);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
            renderer.setClearColor(0x000000, 0);
            mount.appendChild(renderer.domElement);
            // --- Scene / Camera -------------------------------------------------
            const scene = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Scene"]();
            const camera = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PerspectiveCamera"](50, width / height, 0.1, 100);
            camera.position.z = 12;
            // --- Particle geometry ----------------------------------------------
            const PARTICLE_COUNT = width < 640 ? 60 : 140;
            const positions = new Float32Array(PARTICLE_COUNT * 3);
            const seeds = new Float32Array(PARTICLE_COUNT); // per-particle phase offset
            const speeds = new Float32Array(PARTICLE_COUNT);
            const sizes = new Float32Array(PARTICLE_COUNT);
            const colorMix = new Float32Array(PARTICLE_COUNT); // 0 = ember, 1 = blue
            for(let i = 0; i < PARTICLE_COUNT; i++){
                positions[i * 3 + 0] = (Math.random() - 0.5) * 16; // x
                positions[i * 3 + 1] = (Math.random() - 0.5) * 10; // y
                positions[i * 3 + 2] = (Math.random() - 0.5) * 8; // z
                seeds[i] = Math.random() * Math.PI * 2;
                speeds[i] = 0.15 + Math.random() * 0.35;
                sizes[i] = 0.35 + Math.random() * 1.4;
                colorMix[i] = Math.random();
            }
            const geometry = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferGeometry"]();
            geometry.setAttribute("position", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](positions, 3));
            geometry.setAttribute("aSeed", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](seeds, 1));
            geometry.setAttribute("aSpeed", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](speeds, 1));
            geometry.setAttribute("aSize", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](sizes, 1));
            geometry.setAttribute("aMix", new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["BufferAttribute"](colorMix, 1));
            // Soft round glow sprite, generated on a canvas (no external asset needed).
            const spriteTexture = makeGlowTexture();
            const emberColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0xff8a4c);
            const blueColor = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Color"](0x6cb8ff);
            const material = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ShaderMaterial"]({
                uniforms: {
                    uTime: {
                        value: 0
                    },
                    uTexture: {
                        value: spriteTexture
                    },
                    uEmber: {
                        value: emberColor
                    },
                    uBlue: {
                        value: blueColor
                    },
                    uPixelRatio: {
                        value: Math.min(window.devicePixelRatio, 1.75)
                    }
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
                blending: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AdditiveBlending"]
            });
            const points = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Points"](geometry, material);
            scene.add(points);
            // --- Mouse parallax ---------------------------------------------------
            const pointer = {
                x: 0,
                y: 0
            };
            const targetCamera = {
                x: 0,
                y: 0
            };
            function handlePointerMove(e) {
                pointer.x = e.clientX / window.innerWidth * 2 - 1;
                pointer.y = e.clientY / window.innerHeight * 2 - 1;
            }
            window.addEventListener("pointermove", handlePointerMove, {
                passive: true
            });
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
            const clock = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Clock"]();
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
            return ({
                "CinematicLayer.useEffect": ()=>{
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
                }
            })["CinematicLayer.useEffect"];
        }
    }["CinematicLayer.useEffect"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: mountRef,
        className: className,
        "aria-hidden": "true"
    }, void 0, false, {
        fileName: "[project]/components/CinematicLayer/CinematicLayer.jsx",
        lineNumber: 191,
        columnNumber: 10
    }, this);
}
_s(CinematicLayer, "V9/qkEdV8GfsDZk7lMTA1T8g5Ps=");
_c = CinematicLayer;
/** Generates a soft radial-gradient glow sprite on an offscreen canvas. */ function makeGlowTexture() {
    const size = 128;
    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.25, "rgba(255,255,255,0.6)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
    const texture = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$three$2f$build$2f$three$2e$module$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CanvasTexture"](canvas);
    texture.needsUpdate = true;
    return texture;
}
var _c;
__turbopack_context__.k.register(_c, "CinematicLayer");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
"[project]/components/VideoIntro/VideoIntro.module.css [app-client] (css module)", ((__turbopack_context__) => {

__turbopack_context__.v({
  "bgVideo": "VideoIntro-module__EWLV3a__bgVideo",
  "content": "VideoIntro-module__EWLV3a__content",
  "controls": "VideoIntro-module__EWLV3a__controls",
  "eyebrow": "VideoIntro-module__EWLV3a__eyebrow",
  "fgVideo": "VideoIntro-module__EWLV3a__fgVideo",
  "glassButton": "VideoIntro-module__EWLV3a__glassButton",
  "gradientBottom": "VideoIntro-module__EWLV3a__gradientBottom",
  "gradientTop": "VideoIntro-module__EWLV3a__gradientTop",
  "hero": "VideoIntro-module__EWLV3a__hero",
  "name": "VideoIntro-module__EWLV3a__name",
  "nameLine": "VideoIntro-module__EWLV3a__nameLine",
  "particleLayer": "VideoIntro-module__EWLV3a__particleLayer",
  "pulseDot": "VideoIntro-module__EWLV3a__pulseDot",
  "scrollFall": "VideoIntro-module__EWLV3a__scrollFall",
  "scrollIndicator": "VideoIntro-module__EWLV3a__scrollIndicator",
  "scrollLabel": "VideoIntro-module__EWLV3a__scrollLabel",
  "scrollLine": "VideoIntro-module__EWLV3a__scrollLine",
  "scrollPulse": "VideoIntro-module__EWLV3a__scrollPulse",
  "soundHint": "VideoIntro-module__EWLV3a__soundHint",
  "soundHintPulse": "VideoIntro-module__EWLV3a__soundHintPulse",
  "stage": "VideoIntro-module__EWLV3a__stage",
  "subtitle": "VideoIntro-module__EWLV3a__subtitle",
  "videoFallback": "VideoIntro-module__EWLV3a__videoFallback",
  "videoFallbackText": "VideoIntro-module__EWLV3a__videoFallbackText",
  "videoFallbackTitle": "VideoIntro-module__EWLV3a__videoFallbackTitle",
  "vignette": "VideoIntro-module__EWLV3a__vignette",
});
}),
"[project]/components/VideoIntro/VideoIntro.jsx [app-client] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>VideoIntro
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/gsap/index.js [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CinematicLayer$2f$CinematicLayer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/components/CinematicLayer/CinematicLayer.jsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__ = __turbopack_context__.i("[project]/components/VideoIntro/VideoIntro.module.css [app-client] (css module)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const VIDEO_SRC = "/videos/hero-talking-head.mp4";
const POSTER_SRC = undefined;
function VideoIntro({ eyebrow = "Frontend Engineer & Creative Developer", firstName = "Mohd Adil", lastName = "Ansari", subtitle = "I design and build cinematic, high-performance interfaces where motion, sound and story meet the web.", nextSectionId = "next-section" }) {
    _s();
    const sectionRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const fgVideoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const bgVideoRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const eyebrowRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const nameLine1Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const nameLine2Ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const subtitleRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const controlsRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const scrollIndicatorRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const soundHintRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [isPlaying, setIsPlaying] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [isMuted, setIsMuted] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [showSoundHint, setShowSoundHint] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [videoError, setVideoError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const handleVideoError = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VideoIntro.useCallback[handleVideoError]": ()=>{
            setVideoError(true);
            // eslint-disable-next-line no-console
            console.error(`[VideoIntro] Could not load "${VIDEO_SRC}". Check that the file exists at ` + `public${VIDEO_SRC} and is a browser-playable H.264 MP4.`);
        }
    }["VideoIntro.useCallback[handleVideoError]"], []);
    // --- GSAP entrance timeline -------------------------------------------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VideoIntro.useEffect": ()=>{
            const ctx = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].context({
                "VideoIntro.useEffect.ctx": ()=>{
                    const tl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].timeline({
                        defaults: {
                            ease: "power3.out"
                        }
                    });
                    tl.set(sectionRef.current, {
                        autoAlpha: 0
                    }).to(sectionRef.current, {
                        autoAlpha: 1,
                        duration: 1.1
                    }).from(eyebrowRef.current, {
                        y: 18,
                        autoAlpha: 0,
                        duration: 0.8
                    }, 0.35).from(nameLine1Ref.current, {
                        y: 60,
                        autoAlpha: 0,
                        duration: 1.1,
                        ease: "power4.out"
                    }, 0.5).from(nameLine2Ref.current, {
                        y: 60,
                        autoAlpha: 0,
                        duration: 1.1,
                        ease: "power4.out"
                    }, 0.65).from(subtitleRef.current, {
                        y: 24,
                        autoAlpha: 0,
                        duration: 0.9
                    }, 0.95).from(controlsRef.current, {
                        y: 16,
                        autoAlpha: 0,
                        duration: 0.8
                    }, 1.1).from(scrollIndicatorRef.current, {
                        autoAlpha: 0,
                        duration: 1
                    }, 1.3);
                }
            }["VideoIntro.useEffect.ctx"], sectionRef);
            return ({
                "VideoIntro.useEffect": ()=>ctx.revert()
            })["VideoIntro.useEffect"];
        }
    }["VideoIntro.useEffect"], []);
    // --- Auto-hide the "tap for sound" badge after a few seconds --------------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "VideoIntro.useEffect": ()=>{
            if (!showSoundHint) return;
            const timer = setTimeout({
                "VideoIntro.useEffect.timer": ()=>{
                    __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$gsap$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["default"].to(soundHintRef.current, {
                        autoAlpha: 0,
                        y: 8,
                        duration: 0.6,
                        ease: "power2.in",
                        onComplete: {
                            "VideoIntro.useEffect.timer": ()=>setShowSoundHint(false)
                        }["VideoIntro.useEffect.timer"]
                    });
                }
            }["VideoIntro.useEffect.timer"], 4500);
            return ({
                "VideoIntro.useEffect": ()=>clearTimeout(timer)
            })["VideoIntro.useEffect"];
        }
    }["VideoIntro.useEffect"], [
        showSoundHint
    ]);
    // --- Controls -----------------------------------------------------
    const togglePlay = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VideoIntro.useCallback[togglePlay]": ()=>{
            const video = fgVideoRef.current;
            const bgVideo = bgVideoRef.current;
            if (!video) return;
            if (video.paused) {
                video.play();
                bgVideo?.play();
                setIsPlaying(true);
            } else {
                video.pause();
                bgVideo?.pause();
                setIsPlaying(false);
            }
        }
    }["VideoIntro.useCallback[togglePlay]"], []);
    const toggleMute = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VideoIntro.useCallback[toggleMute]": ()=>{
            const video = fgVideoRef.current;
            if (!video) return;
            const next = !video.muted;
            video.muted = next;
            setIsMuted(next);
            if (!next) {
                // Sound just turned on — the hint has served its purpose.
                setShowSoundHint(false);
            }
        }
    }["VideoIntro.useCallback[toggleMute]"], []);
    const scrollToNext = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "VideoIntro.useCallback[scrollToNext]": ()=>{
            const target = document.getElementById(nextSectionId);
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            } else {
                window.scrollTo({
                    top: window.innerHeight,
                    behavior: "smooth"
                });
            }
        }
    }["VideoIntro.useCallback[scrollToNext]"], [
        nextSectionId
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
        ref: sectionRef,
        className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].hero,
        "aria-label": "Intro",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].stage,
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                    ref: bgVideoRef,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].bgVideo,
                    src: VIDEO_SRC,
                    autoPlay: true,
                    loop: true,
                    muted: true,
                    playsInline: true,
                    "aria-hidden": "true",
                    tabIndex: -1,
                    onError: handleVideoError
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 145,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("video", {
                    ref: fgVideoRef,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].fgVideo,
                    src: VIDEO_SRC,
                    poster: POSTER_SRC,
                    autoPlay: true,
                    loop: true,
                    muted: isMuted,
                    playsInline: true,
                    preload: "auto",
                    onError: handleVideoError
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 159,
                    columnNumber: 9
                }, this),
                videoError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].videoFallback,
                    role: "alert",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].videoFallbackTitle,
                            children: "Video unavailable"
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 176,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].videoFallbackText,
                            children: [
                                "Couldn't load ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: VIDEO_SRC
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                    lineNumber: 178,
                                    columnNumber: 34
                                }, this),
                                ". Confirm the file exists at ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("code", {
                                    children: [
                                        "public",
                                        VIDEO_SRC
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                    lineNumber: 179,
                                    columnNumber: 25
                                }, this),
                                " and is an H.264 MP4."
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 177,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 175,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].gradientBottom
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 185,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].gradientTop
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 186,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].vignette
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 187,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$components$2f$CinematicLayer$2f$CinematicLayer$2e$jsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].particleLayer
                }, void 0, false, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 190,
                    columnNumber: 9
                }, this),
                showSoundHint && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: soundHintRef,
                    type: "button",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].soundHint,
                    onClick: toggleMute,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].soundHintPulse
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 200,
                            columnNumber: 13
                        }, this),
                        "Tap for sound"
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 194,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].content,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            ref: eyebrowRef,
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].eyebrow,
                            children: eyebrow
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 207,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].name,
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    ref: nameLine1Ref,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nameLine,
                                    children: firstName
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                    lineNumber: 212,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    ref: nameLine2Ref,
                                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].nameLine,
                                    children: lastName
                                }, void 0, false, {
                                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                    lineNumber: 215,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 211,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            ref: subtitleRef,
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].subtitle,
                            children: subtitle
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 220,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 206,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    ref: controlsRef,
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].controls,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].glassButton,
                            onClick: togglePlay,
                            "aria-label": isPlaying ? "Pause video" : "Play video",
                            children: isPlaying ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconPause, {}, void 0, false, {
                                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                lineNumber: 233,
                                columnNumber: 26
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconPlay, {}, void 0, false, {
                                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                lineNumber: 233,
                                columnNumber: 42
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 227,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                            type: "button",
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].glassButton,
                            onClick: toggleMute,
                            "aria-label": isMuted ? "Unmute video" : "Mute video",
                            children: isMuted ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconMuted, {}, void 0, false, {
                                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                lineNumber: 241,
                                columnNumber: 24
                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(IconUnmuted, {}, void 0, false, {
                                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                lineNumber: 241,
                                columnNumber: 40
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 235,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 226,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                    ref: scrollIndicatorRef,
                    type: "button",
                    className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scrollIndicator,
                    onClick: scrollToNext,
                    "aria-label": "Scroll to next section",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scrollLabel,
                            children: "Scroll"
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 253,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                            className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scrollLine,
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: __TURBOPACK__imported__module__$5b$project$5d2f$components$2f$VideoIntro$2f$VideoIntro$2e$module$2e$css__$5b$app$2d$client$5d$__$28$css__module$29$__["default"].scrollPulse
                            }, void 0, false, {
                                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                                lineNumber: 255,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                            lineNumber: 254,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                    lineNumber: 246,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
            lineNumber: 143,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
        lineNumber: 141,
        columnNumber: 5
    }, this);
}
_s(VideoIntro, "RF+ruuCncW5UbWZdHunReA2YQzE=");
_c = VideoIntro;
/* --- Minimal inline icon set (no external icon dependency) --------------- */ function IconPlay() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M4 2.5L13.5 8L4 13.5V2.5Z",
            fill: "currentColor"
        }, void 0, false, {
            fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
            lineNumber: 268,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
        lineNumber: 267,
        columnNumber: 5
    }, this);
}
_c1 = IconPlay;
function IconPause() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "3.5",
                y: "2.5",
                width: "3",
                height: "11",
                rx: "0.75",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 276,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("rect", {
                x: "9.5",
                y: "2.5",
                width: "3",
                height: "11",
                rx: "0.75",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 277,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
        lineNumber: 275,
        columnNumber: 5
    }, this);
}
_c2 = IconPause;
function IconMuted() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 6h2.6L9 3v10L4.6 10H2V6Z",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 285,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M11 5.5c1.4 1.4 1.4 3.6 0 5",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round",
                opacity: "0.35"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 286,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2.5 2.5l11 11",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 293,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
        lineNumber: 284,
        columnNumber: 5
    }, this);
}
_c3 = IconMuted;
function IconUnmuted() {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M2 6h2.6L9 3v10L4.6 10H2V6Z",
                fill: "currentColor"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 306,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M11 5.3c1.6 1.5 1.6 3.9 0 5.4",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 307,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M12.8 3.3c2.7 2.6 2.7 6.8 0 9.4",
                stroke: "currentColor",
                strokeWidth: "1.3",
                strokeLinecap: "round",
                opacity: "0.55"
            }, void 0, false, {
                fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
                lineNumber: 313,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/components/VideoIntro/VideoIntro.jsx",
        lineNumber: 305,
        columnNumber: 5
    }, this);
}
_c4 = IconUnmuted;
var _c, _c1, _c2, _c3, _c4;
__turbopack_context__.k.register(_c, "VideoIntro");
__turbopack_context__.k.register(_c1, "IconPlay");
__turbopack_context__.k.register(_c2, "IconPause");
__turbopack_context__.k.register(_c3, "IconMuted");
__turbopack_context__.k.register(_c4, "IconUnmuted");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),
]);

//# sourceMappingURL=components_1jtlge3._.js.map