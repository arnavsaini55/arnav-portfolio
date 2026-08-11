"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  type MotionValue,
} from "framer-motion";

/* ── Spring config — matches Apple's characteristic "heavy elastic" feel ── */
const SPRING = { stiffness: 80, damping: 22, mass: 1.1 };
const TAP_SPRING = { stiffness: 150, damping: 15 };

/* ── Phase metadata ─────────────────────────────────────────────────────── */
const PHASES = [
  {
    id: "01",
    label: "ONE IDEA",
    heading: "Every product starts\nas a single screen.",
  },
  {
    id: "02",
    label: "TWO PLATFORMS",
    heading: "It has to feel\nnative on both.",
  },
  {
    id: "03",
    label: "ONE CODEBASE",
    heading: "Both screens merge\ninto one cohesive experience.",
  },
  {
    id: "04",
    label: "THE PORTFOLIO DISPATCH",
    heading: "Arnav's Work\nPublished Daily.",
  },
] as const;

/* ── Phase text block ───────────────────────────────────────────────────── */
function PhaseText({
  sp,
  inP,
  outP,
  phase,
}: {
  sp: MotionValue<number>;
  inP: number;
  outP: number;
  phase: (typeof PHASES)[number];
}) {
  const rawOpacity = useTransform(
    sp,
    [inP, inP + 0.06, outP - 0.04, outP],
    [0, 1, 1, 0]
  );
  const rawY = useTransform(sp, [inP, inP + 0.08], ["44px", "0px"]);
  const opacity = useSpring(rawOpacity, SPRING);
  const y = useSpring(rawY, SPRING);

  return (
    <motion.div className="phase-text" style={{ opacity, y }} aria-hidden>
      <span className="phase-label">
        {phase.id} · {phase.label}
      </span>
      <h2 className="phase-heading">{phase.heading}</h2>
    </motion.div>
  );
}

/* ── Main component ─────────────────────────────────────────────────────── */
export default function PhoneScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  /*
   * Scroll progress breakdown (500 vh section):
   *   0.00 – 0.08 : dramatic entry zoom-in
   *   0.08 – 0.26 : Phase 01  — single iPhone, centered
   *   0.26 – 0.33 : transition 01 → 02
   *   0.33 – 0.52 : Phase 02  — two phones spread apart (iOS left, Android right)
   *   0.52 – 0.58 : transition 02 → 03 (merge back into one centered phone)
   *   0.58 – 0.76 : Phase 03  — merged centered phone displaying app home screen & tap gesture
   *   0.76 – 0.82 : transition 03 → 04 (the tap opens the app, zooming screen in)
   *   0.82 – 0.96 : Phase 04  — App screen fills viewport with Newspaper portfolio
   *   0.96 – 1.00 : fade out
   */

  const glowOpacity = useTransform(
    sp,
    [0.02, 0.08, 0.96, 1.0],
    [0, 0.55, 0.55, 0]
  );

  /* ─────────────────────────────────────────────────────────────
     iOS PHONE TRANSFORMS
  ───────────────────────────────────────────────────────────── */
  const rawIphoneScale = useTransform(
    sp,
    [0.0, 0.05, 0.12, 0.26, 0.33, 0.52, 0.58, 0.76, 0.82, 0.97],
    [0.22, 0.65, 1.00, 1.00, 0.85, 0.85, 1.00, 1.00, 1.15, 1.15]
  );
  const iphoneScale = useSpring(rawIphoneScale, SPRING);

  const rawIphoneX = useTransform(
    sp,
    [0.0, 0.26, 0.33, 0.52, 0.58, 0.97],
    ["0vw", "0vw", "-13vw", "-13vw", "0vw", "0vw"]
  );
  const iphoneX = useSpring(rawIphoneX, SPRING);

  const rawIphoneRotateY = useTransform(
    sp,
    [0.0, 0.06, 0.13, 0.26],
    [-18, -8, 0, 0]
  );
  const iphoneRotateY = useSpring(rawIphoneRotateY, SPRING);

  const rawIphoneRotate = useTransform(
    sp,
    [0.26, 0.33, 0.52, 0.58],
    [0, -4, -4, 0]
  );
  const iphoneRotate = useSpring(rawIphoneRotate, SPRING);

  const rawIphoneY = useTransform(
    sp,
    [0.0, 0.08],
    ["60px", "0px"]
  );
  const iphoneY = useSpring(rawIphoneY, SPRING);

  const iphoneOpacity = useTransform(sp, [0.01, 0.06, 0.95, 0.99], [0, 1, 1, 0]);

  /* ─────────────────────────────────────────────────────────────
     ANDROID PHONE TRANSFORMS
  ───────────────────────────────────────────────────────────── */
  const rawAndroidX = useTransform(
    sp,
    [0.26, 0.33, 0.52, 0.58],
    ["0vw", "13vw", "13vw", "0vw"]
  );
  const androidX = useSpring(rawAndroidX, SPRING);

  const rawAndroidRotate = useTransform(
    sp,
    [0.26, 0.33, 0.52, 0.58],
    [0, 4, 4, 0]
  );
  const androidRotate = useSpring(rawAndroidRotate, SPRING);

  const rawAndroidScale = useTransform(
    sp,
    [0.26, 0.33, 0.52, 0.58],
    [0.5, 0.85, 0.85, 1.00]
  );
  const androidScale = useSpring(rawAndroidScale, SPRING);

  const androidOpacity = useTransform(
    sp,
    [0.26, 0.33, 0.52, 0.58],
    [0, 1, 1, 0] // android fades out completely when merging into iOS phone at 0.58
  );

  /* ─────────────────────────────────────────────────────────────
     APP HOME SCREEN & TAP INDICATION (Phase 03: 0.58 - 0.76)
  ───────────────────────────────────────────────────────────── */
  // The app icon scale on the home screen
  const rawHomeIconScale = useTransform(
    sp,
    [0.0, 0.58, 0.61, 0.69, 0.72, 0.76, 0.80, 1.0],
    [0.8, 0.8, 1.0, 1.0, 0.85, 1.1, 0.0, 0.0]
  );
  const homeIconScale = useSpring(rawHomeIconScale, TAP_SPRING);

  // The virtual finger/pointer cursor coordinates (centered on the App Icon)
  // Let's have it start off-screen bottom, hover over, tap at 0.69, and fade out
  const rawPointerY = useTransform(
    sp,
    [0.0, 0.58, 0.64, 0.69, 0.73, 0.76, 1.0],
    ["180px", "180px", "0px", "0px", "10px", "100px", "100px"]
  );
  const rawPointerX = useTransform(
    sp,
    [0.0, 0.58, 0.64, 0.69, 1.0],
    ["60px", "60px", "0px", "0px", "0px"]
  );
  const pointerX = useSpring(rawPointerX, TAP_SPRING);
  const pointerY = useSpring(rawPointerY, TAP_SPRING);

  const pointerOpacity = useTransform(
    sp,
    [0.0, 0.58, 0.62, 0.72, 0.76, 1.0],
    [0, 0, 1, 1, 0, 0]
  );

  const rawPointerScale = useTransform(
    sp,
    [0.0, 0.67, 0.69, 0.71, 1.0],
    [1.0, 1.0, 0.75, 1.0, 1.0]
  );
  const pointerScale = useSpring(rawPointerScale, TAP_SPRING);

  // Tap ripple effect scale
  const rippleScale = useTransform(
    sp,
    [0.0, 0.69, 0.74, 1.0],
    [0.8, 0.8, 2.5, 2.5]
  );
  const rippleOpacity = useTransform(
    sp,
    [0.0, 0.68, 0.69, 0.74, 1.0],
    [0, 0, 0.8, 0, 0]
  );

  // Home screen container opacity (fades out as newspaper app takes over)
  const homeScreenOpacity = useTransform(
    sp,
    [0.0, 0.52, 0.58, 0.76, 0.80, 1.0],
    [0, 0, 1, 1, 0, 0]
  );

  /* ─────────────────────────────────────────────────────────────
     APP OPENED NEWSPAPER SCENE (Phase 04: 0.82 - 0.96)
  ───────────────────────────────────────────────────────────── */
  const rawNewspaperScale = useTransform(
    sp,
    [0.0, 0.76, 0.84, 1.0],
    [0.0, 0.0, 1.0, 1.0]
  );
  const newspaperScale = useSpring(rawNewspaperScale, { stiffness: 120, damping: 22 });
  const newspaperOpacity = useTransform(
    sp,
    [0.0, 0.76, 0.81, 0.97, 1.0],
    [0, 0, 1, 1, 0]
  );

  return (
    <section ref={ref} className="phone-scene-section" id="phone-scene">
      <div className="phone-scene-sticky">

        {/* ── Ambient radial glow ─── */}
        <motion.div
          className="scene-glow"
          style={{ opacity: glowOpacity }}
          aria-hidden
        />

        {/* ── Phase labels + headings ──────────────────────── */}
        <PhaseText sp={sp} inP={0.06} outP={0.30} phase={PHASES[0]} />
        <PhaseText sp={sp} inP={0.33} outP={0.56} phase={PHASES[1]} />
        <PhaseText sp={sp} inP={0.58} outP={0.79} phase={PHASES[2]} />
        <PhaseText sp={sp} inP={0.82} outP={0.97} phase={PHASES[3]} />

        {/* ── Phone stage ─────────────────────────────── */}
        <div className="phone-stage" aria-label="Scroll-driven phone animation">
          <div className="phones-anchor">

            {/* ── iOS phone (foreground, z=3) ──────────────── */}
            <motion.div
              className="phone-abs"
              style={{
                x: iphoneX,
                y: iphoneY,
                rotateY: iphoneRotateY,
                rotate: iphoneRotate,
                scale: iphoneScale,
                opacity: iphoneOpacity,
                zIndex: 3,
                transformStyle: "preserve-3d",
              }}
            >
              <div
                className="phone-frame"
                style={{
                  backgroundImage: "url('/iphone-frame.png')",
                  backgroundSize: "100% 100%",
                  backgroundRepeat: "no-repeat",
                }}
              >
                {/* ── HOME SCREEN (Visible inside iOS phone during Phase 03) ── */}
                <motion.div
                  className="iphone-home-screen"
                  style={{
                    opacity: homeScreenOpacity,
                  }}
                >
                  <div className="home-screen-header">
                    <span className="status-time">9:41</span>
                    <span className="status-icons">📶 🔋</span>
                  </div>
                  
                  {/* Grid of mock application icons */}
                  <div className="app-grid">
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                    
                    {/* The Special Tapped App Icon */}
                    <motion.div 
                      className="mock-app-icon primary-app-icon"
                      style={{ scale: homeIconScale }}
                    >
                      <span className="app-icon-symbol">&lt;/&gt;</span>
                    </motion.div>
                    
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                    <div className="mock-app-icon gray-icon" />
                  </div>

                  {/* Tap cursor indicator overlay */}
                  <motion.div
                    className="tap-pointer-container"
                    style={{
                      x: pointerX,
                      y: pointerY,
                      opacity: pointerOpacity,
                      scale: pointerScale,
                    }}
                  >
                    <div className="tap-pointer-dot" />
                    <motion.div 
                      className="tap-ripple"
                      style={{
                        scale: rippleScale,
                        opacity: rippleOpacity,
                      }}
                    />
                  </motion.div>
                </motion.div>

                {/* ── NEWSPAPER APP SCREEN (Opens and scales up in Phase 04) ── */}
                <motion.div
                  className="app-open-screen newspaper-screen"
                  style={{
                    opacity: newspaperOpacity,
                    scale: newspaperScale,
                    originY: "top",
                    originX: "center",
                  }}
                >
                  {/* iOS Status Bar Mockup */}
                  <div className="app-status-bar dark-text">
                    <span className="status-time">9:41</span>
                    <div className="status-icons">
                      <span className="status-signal">📶</span>
                      <span className="status-wifi">📶</span>
                      <span className="status-battery">🔋</span>
                    </div>
                  </div>

                  {/* Newspaper Inner Content */}
                  <div className="newspaper-paper">
                    
                    {/* Masthead */}
                    <div className="newspaper-header">
                      <div className="newspaper-meta-top">
                        <span>THE INDEPENDENT PORTFOLIO</span>
                        <span>EST. 2026</span>
                      </div>
                      <h1 className="newspaper-title">THE ARNAV DISPATCH</h1>
                      <div className="newspaper-meta-bottom">
                        <span>VOL. I ... NO. 1</span>
                        <span>DELIVERED DAILY</span>
                        <span>PRICE: FREE</span>
                      </div>
                    </div>

                    {/* Headline Article */}
                    <div className="newspaper-article lead-article">
                      <h2 className="article-title">
                        ENGINEER CRAFTS HIGH-PERFORMANCE INTERFACES
                      </h2>
                      <p className="article-subtitle">
                        Solving complex animations at 60 frames per second using state-of-the-art architectures.
                      </p>
                      <div className="article-divider" />
                      <div className="article-body-columns">
                        <p className="article-paragraph">
                          <span className="drop-cap">A</span>rnav Saini, a pioneering mobile and front-end architect, has unveiled an optimized scroll-driven architecture that demonstrates extreme visual performance. By merging advanced hardware transforms with fluid engineering design, this solution scales dynamically from desktop viewports down to small cellular devices.
                        </p>
                        <p className="article-paragraph">
                          The implementation respects native touch physics, creating a cohesive experience across platforms, delivering lightweight components that load instantly.
                        </p>
                      </div>
                    </div>

                    <div className="section-divider" />

                    {/* Works Grid styled like Classifieds / Advertisements */}
                    <div className="newspaper-section-title">SELECTED WORKS CATALOGUE</div>
                    
                    <div className="newspaper-works-grid">
                      
                      {/* Project 1 */}
                      <div className="newspaper-work-card">
                        <div className="work-card-header">
                          <span className="work-bullet">■</span>
                          <span className="work-date">ITEM NO. 01</span>
                        </div>
                        <h3 className="work-card-title">SCROLL-DRIVEN UI</h3>
                        <p className="work-card-description">
                          Highly performant mobile mockup engine displaying multi-axis transformations, fluid spring dynamics, and spatial timeline interpolation.
                        </p>
                        <div className="work-card-tags">
                          <span>NEXTJS</span>
                          <span>FRAMER</span>
                          <span>WEBGL</span>
                        </div>
                      </div>

                      {/* Project 2 */}
                      <div className="newspaper-work-card">
                        <div className="work-card-header">
                          <span className="work-bullet">■</span>
                          <span className="work-date">ITEM NO. 02</span>
                        </div>
                        <h3 className="work-card-title">DESIGN SYSTEM</h3>
                        <p className="work-card-description">
                          Production component framework configured with Tailwind tokens, robust screen reader access, and customized utility structures.
                        </p>
                        <div className="work-card-tags">
                          <span>CSS4</span>
                          <span>RADIX</span>
                          <span>ARIA</span>
                        </div>
                      </div>

                      {/* Project 3 */}
                      <div className="newspaper-work-card">
                        <div className="work-card-header">
                          <span className="work-bullet">■</span>
                          <span className="work-date">ITEM NO. 03</span>
                        </div>
                        <h3 className="work-card-title">API PLATFORM</h3>
                        <p className="work-card-description">
                          High throughput edge middleware managing sub-millisecond route resolution, real-time sync, and globally distributed state layers.
                        </p>
                        <div className="work-card-tags">
                          <span>GRAPHQL</span>
                          <span>REDIS</span>
                          <span>EDGE</span>
                        </div>
                      </div>

                    </div>

                    {/* Newspaper Editorial Footer */}
                    <div className="newspaper-footer">
                      <span className="editorial-seal">★ QUALITY ENGINEERING ★</span>
                      <p className="editorial-note">
                        Designed &amp; programmed by Arnav. Proudly built on clean paradigms.
                      </p>
                    </div>

                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* ── Android phone (background, z=2) ──────────── */}
            <motion.div
              className="phone-abs"
              style={{
                x: androidX,
                rotate: androidRotate,
                scale: androidScale,
                opacity: androidOpacity,
                zIndex: 2,
              }}
            >
              <div
                className="phone-frame"
                style={{
                  backgroundImage: "url('/android-frame.png')",
                  backgroundSize: "100% 100%",
                  backgroundRepeat: "no-repeat",
                }}
              />
            </motion.div>

          </div>{/* /phones-anchor */}
        </div>{/* /phone-stage */}

        {/* ── Scroll progress indicator ── */}
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX: sp }}
          aria-hidden
        />

      </div>{/* /phone-scene-sticky */}
    </section>
  );
}
