"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  AnimatePresence,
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
    label: "ABOUT ME & MY WORK",
    heading: "I build mobile experiences\nthat feel fast and alive.",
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
  const phoneScrollRef = useRef<HTMLDivElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Icon context menu state
  type IconMenu = "a-icon" | "sotrue-icon" | null;
  const [activeIconMenu, setActiveIconMenu] = useState<IconMenu>(null);

  // Modal types
  type ModalType = "about" | "sotrue" | "fullscreen" | null;
  const [openModal, setOpenModal] = useState<ModalType>(null);
  
  // Landscape animations
  const [isLandscapeAnimating, setIsLandscapeAnimating] = useState(false);
  const [isLandscapeActive, setIsLandscapeActive] = useState(false);

  const closeAllModals = useCallback(() => {
    setOpenModal(null);
    setActiveIconMenu(null);
    setIsLandscapeActive(false);
    setIsLandscapeAnimating(false);
  }, []);

  // Close context menu on outside click
  useEffect(() => {
    if (!activeIconMenu) return;
    const handler = () => setActiveIconMenu(null);
    window.addEventListener("click", handler);
    return () => window.removeEventListener("click", handler);
  }, [activeIconMenu]);

  const { scrollYProgress: sp } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const scrollUp = () => {
    if (phoneScrollRef.current) {
      phoneScrollRef.current.scrollBy({ top: -140, behavior: "smooth" });
    }
  };

  const scrollDown = () => {
    if (phoneScrollRef.current) {
      phoneScrollRef.current.scrollBy({ top: 140, behavior: "smooth" });
    }
  };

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
    [0, 1, 1, 0]
  );

  /* ─────────────────────────────────────────────────────────────
     APP HOME SCREEN & TAP INDICATION (Phase 03: 0.58 - 0.76)
  ───────────────────────────────────────────────────────────── */
  const rawHomeIconScale = useTransform(
    sp,
    [0.0, 0.58, 0.61, 0.69, 0.72, 0.76, 0.80, 1.0],
    [0.8, 0.8, 1.0, 1.0, 0.85, 1.1, 0.0, 0.0]
  );
  const homeIconScale = useSpring(rawHomeIconScale, TAP_SPRING);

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

  const homeScreenOpacity = useTransform(
    sp,
    [0.0, 0.52, 0.58, 0.76, 0.80, 1.0],
    [0, 0, 1, 1, 0, 0]
  );

  /* ─────────────────────────────────────────────────────────────
     APP OPENED SCENE (Phase 04: 0.82 - 0.96)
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

  // Handwritten button visible when app is fully open
  const handwrittenBtnOpacity = useTransform(
    sp,
    [0.80, 0.84, 0.95, 0.98],
    [0, 1, 1, 0]
  );

  /* ── About Me content ─────────────────────────────────────── */
  const renderAboutContent = () => (
    <>
      <div className="brutal-header">
        <h1 className="brutal-title">Arnav Saini</h1>
        <p className="brutal-subtitle">Mobile Developer</p>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">About Me</h2>
        <p className="brutal-text highlight">
          I build mobile experiences that feel fast, thoughtful, and alive.
        </p>
        <p className="brutal-text">
          I'm a Mobile Developer focused on building modern, scalable, and visually polished applications.
        </p>
        <p className="brutal-text">
          My primary expertise is <strong>React Native</strong>, where I work across both the product and engineering sides of mobile development—from designing responsive interfaces and building reusable components to integrating APIs, managing application state, handling real-time communication, and solving performance problems.
        </p>
        <p className="brutal-text font-italic">
          I enjoy taking an idea and turning it into something people can actually use.
        </p>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">What I do</h2>
        <p className="brutal-text">
          My work sits at the intersection of <strong>product, design, and engineering</strong>.
        </p>
        <div className="brutal-tag-container">
          <span className="brutal-tag">React Native &amp; TypeScript</span>
          <span className="brutal-tag">React &amp; JavaScript</span>
          <span className="brutal-tag">Redux Toolkit</span>
          <span className="brutal-tag">Node.js &amp; Express</span>
          <span className="brutal-tag">Firebase</span>
          <span className="brutal-tag">MongoDB &amp; PostgreSQL</span>
          <span className="brutal-tag">REST APIs &amp; WebSockets</span>
          <span className="brutal-tag">iOS &amp; Android</span>
          <span className="brutal-tag">UI/UX Implementation</span>
          <span className="brutal-tag">Performance Optimization</span>
        </div>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">Beyond React Native</h2>
        <p className="brutal-text">
          Although React Native is my primary area of expertise, I don't want to limit myself to one ecosystem.
        </p>
        <p className="brutal-text">
          I'm actively exploring <strong>Swift, SwiftUI, native iOS development, backend architecture, AI integration, and modern application architecture</strong>.
        </p>
        <p className="brutal-text">
          I believe a good mobile engineer should understand what happens beyond the UI. That's why I like working across the stack—from the interface a user sees to the API and infrastructure powering it.
        </p>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">How I approach development</h2>
        
        <div className="brutal-pillar">
          <span className="brutal-pillar-num">01</span>
          <h3 className="brutal-pillar-title">Experience</h3>
          <p className="brutal-text">
            The application should feel intuitive. Animations should feel natural, interactions should make sense, and the interface should communicate clearly with the user.
          </p>
        </div>

        <div className="brutal-pillar">
          <span className="brutal-pillar-num">02</span>
          <h3 className="brutal-pillar-title">Engineering</h3>
          <p className="brutal-text">
            The code should be maintainable. I prefer reusable components, clear architecture, predictable state management, and solutions that can scale beyond the first version of a feature.
          </p>
        </div>

        <div className="brutal-pillar">
          <span className="brutal-pillar-num">03</span>
          <h3 className="brutal-pillar-title">Performance</h3>
          <p className="brutal-text">
            A beautiful application means very little if it feels slow. I pay attention to rendering, memory usage, network behaviour, animations, media playback, and the differences between development and production environments.
          </p>
        </div>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">Things I've built</h2>
        
        <div className="brutal-card">
          <h4 className="brutal-card-title">Video &amp; Streaming Apps</h4>
          <p className="brutal-text">Media players, content feeds, discovery experiences, playback controls, and streaming-focused interfaces.</p>
        </div>

        <div className="brutal-card">
          <h4 className="brutal-card-title">Social &amp; Community Applications</h4>
          <p className="brutal-text">Real-time communication, feeds, profiles, interactions, and messaging.</p>
        </div>

        <div className="brutal-card">
          <h4 className="brutal-card-title">Donation Platforms</h4>
          <p className="brutal-text">Applications involving payments, authentication, databases, and user-driven workflows.</p>
        </div>

        <div className="brutal-card">
          <h4 className="brutal-card-title">AI-powered Applications</h4>
          <p className="brutal-text">Projects integrating AI capabilities into mobile and web experiences.</p>
        </div>

        <div className="brutal-card">
          <h4 className="brutal-card-title">Backend Systems</h4>
          <p className="brutal-text">REST APIs, authentication, databases, real-time communication, and third-party integrations.</p>
        </div>
      </div>

      <div className="brutal-section brutal-footer">
        <h2 className="brutal-sec-title">What I'm building toward</h2>
        <p className="brutal-text">
          I'm currently focused on becoming a stronger <strong>Mobile Engineer</strong> with deep expertise in React Native while expanding into <strong>native iOS development, SwiftUI, backend engineering, and AI-powered products</strong>.
        </p>
        <p className="brutal-text highlight-yellow font-bold text-center">
          I don't just want to build another app. I want to build experiences worth using.
        </p>
      </div>
    </>
  );

  /* ── SoTrue content ──────────────────────────────────────── */
  const renderSoTrueContent = () => (
    <>
      <div className="sotrue-modal-header">
        <div className="sotrue-logo-badge">ST</div>
        <div>
          <h1 className="sotrue-modal-title">SoTrue</h1>
          <p className="sotrue-modal-role">Mobile Developer · Cross-Platform Video &amp; Streaming</p>
        </div>
      </div>

      <div className="sotrue-divider" />

      <div className="sotrue-section">
        <span className="sotrue-section-label">THE PRODUCT</span>
        <p className="sotrue-body">
          SoTrue is a cross-platform video and streaming product. I worked as a Mobile Developer building real features used by real users on both iOS and Android.
        </p>
      </div>

      <div className="sotrue-section">
        <span className="sotrue-section-label">WHAT I WORKED ON</span>
        <div className="sotrue-feature-grid">
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">🎬</span>
            <strong>Video Playback</strong>
            <p>Autoplay, seeking, progress tracking, full-screen, mini-player, and playback controls</p>
          </div>
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">🏠</span>
            <strong>Home &amp; Discovery</strong>
            <p>Content feeds, content discovery experiences, and recommendation surfaces</p>
          </div>
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">💬</span>
            <strong>Real-Time Chat</strong>
            <p>WebSocket-powered messaging, notifications via Firebase FCM</p>
          </div>
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">🔐</span>
            <strong>Auth &amp; Profiles</strong>
            <p>Authentication flows, user profiles, and account management screens</p>
          </div>
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">⚡</span>
            <strong>Performance</strong>
            <p>Rendering, memory, and playback optimization for real devices and networks</p>
          </div>
          <div className="sotrue-feature-card">
            <span className="sotrue-feature-icon">🛠</span>
            <strong>Native Ecosystem</strong>
            <p>Android Gradle, CocoaPods, native dependencies, and RN native integrations</p>
          </div>
        </div>
      </div>

      <div className="sotrue-section">
        <span className="sotrue-section-label">TECH STACK</span>
        <div className="sotrue-stack">
          {["React Native","TypeScript","Redux Toolkit","Firebase FCM","WebSockets","REST APIs","Redux","CocoaPods","Android Gradle","React Navigation"].map(t => (
            <span key={t} className="sotrue-stack-pill">{t}</span>
          ))}
        </div>
      </div>

      <div className="sotrue-insight">
        <span className="sotrue-insight-icon">💡</span>
        <p>
          Working on a production application taught me how different software engineering is when real users, devices, networks, and release builds are involved.
        </p>
      </div>
    </>
  );

  const renderPortfolioContent = () => renderAboutContent();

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

        {/* Handwritten Fullscreen Note */}
        <motion.button
          className="handwritten-fullscreen-btn"
          style={{ opacity: handwrittenBtnOpacity }}
          onClick={() => {
            setIsLandscapeAnimating(true);
            setTimeout(() => {
              setIsLandscapeActive(true);
            }, 800); // match duration of rotation
          }}
          whileHover={{ scale: 1.05, rotate: -2 }}
          whileTap={{ scale: 0.95 }}
        >
          <span className="handwritten-text">make full screen ✨</span>
          <svg className="handwritten-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 3h6v6M10 14L21 3M9 21H3v-6M14 10l-11 11" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
        {/* ── Phone stage ─────────────────────────────── */}
        <div className="phone-stage" aria-label="Scroll-driven phone animation">
          <div className="phones-anchor">

            {/* ── iOS phone (foreground, z=3) ──────────────── */}
            <motion.div
              className="phone-abs"
              style={{
                x: isLandscapeAnimating ? 0 : iphoneX,
                y: isLandscapeAnimating ? 0 : iphoneY,
                rotateY: isLandscapeAnimating ? 0 : iphoneRotateY,
                rotate: isLandscapeAnimating ? 90 : iphoneRotate,
                scale: isLandscapeAnimating ? 1.8 : iphoneScale,
                opacity: isLandscapeAnimating ? 1 : iphoneOpacity,
                zIndex: isLandscapeAnimating ? 9999 : 3,
                transformStyle: "preserve-3d",
              }}
              transition={{ type: "spring", stiffness: 70, damping: 20 }}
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

                    {/* ── "A" Arnav Icon ── */}
                    <div
                      className="mock-app-icon-wrapper"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIconMenu(activeIconMenu === "a-icon" ? null : "a-icon");
                      }}
                    >
                      <div className="mock-app-icon arnav-icon">
                        <span className="arnav-icon-letter">A</span>
                      </div>
                      <span className="app-icon-label">Arnav</span>
                      <AnimatePresence>
                        {activeIconMenu === "a-icon" && (
                          <motion.div
                            className="icon-context-menu"
                            initial={{ opacity: 0, scale: 0.85, y: 6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.85, y: 6 }}
                            transition={{ type: "spring", stiffness: 300, damping: 24 }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              className="icon-ctx-btn"
                              onClick={() => {
                                setIsLandscapeAnimating(true);
                                setActiveIconMenu(null);
                                setTimeout(() => {
                                  setIsLandscapeActive(true);
                                }, 800);
                              }}
                            >
                              <span className="icon-ctx-emoji">👤</span>
                              About Me
                            </button>
                            <div className="icon-ctx-divider" />
                            <button
                              className="icon-ctx-btn"
                              onClick={() => { setOpenModal("sotrue"); setActiveIconMenu(null); }}
                            >
                              <span className="icon-ctx-emoji">🎬</span>
                              SoTrue
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* ── SoTrue App Icon (Animated Tap) ── */}
                    <div
                      className="mock-app-icon-wrapper"
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveIconMenu(activeIconMenu === "sotrue-icon" ? null : "sotrue-icon");
                      }}
                    >
                      <motion.div
                        className="mock-app-icon primary-app-icon"
                        style={{ scale: homeIconScale, overflow: "hidden" }}
                      >
                        <img
                          src="/app-icon.png"
                          alt="App Icon"
                          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }}
                        />
                      </motion.div>
                      <span className="app-icon-label">sotrue</span>
                      <AnimatePresence>
                        {activeIconMenu === "sotrue-icon" && (
                          <motion.div
                            className="icon-context-menu"
                            initial={{ opacity: 0, scale: 0.85, y: 6 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.85, y: 6 }}
                            transition={{ type: "spring", stiffness: 300, damping: 24 }}
                            onClick={(e) => e.stopPropagation()}
                          >
                            <button
                              className="icon-ctx-btn"
                              onClick={() => {
                                setIsLandscapeAnimating(true);
                                setActiveIconMenu(null);
                                setTimeout(() => {
                                  setIsLandscapeActive(true);
                                }, 800);
                              }}
                            >
                              <span className="icon-ctx-emoji">👤</span>
                              About Me
                            </button>
                            <div className="icon-ctx-divider" />
                            <button
                              className="icon-ctx-btn"
                              onClick={() => { setOpenModal("sotrue"); setActiveIconMenu(null); }}
                            >
                              <span className="icon-ctx-emoji">🎬</span>
                              SoTrue
                            </button>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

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

                {/* ── BRUTALIST APP SCREEN (Opens and scales up in Phase 04) ── */}
                <motion.div
                  className="app-open-screen brutal-screen"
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

                  {/* Explore Buttons Overlay */}
                  <div className="brutal-explore-controls">
                    <button 
                      onClick={scrollUp} 
                      className="brutal-explore-btn"
                      aria-label="Scroll Up"
                    >
                      ▲
                    </button>
                    <button 
                      onClick={scrollDown} 
                      className="brutal-explore-btn"
                      aria-label="Scroll Down"
                    >
                      ▼
                    </button>
                  </div>

                  {/* Brutalist Inner Scrollable Content */}
                  <div className="brutal-phone-viewport" ref={phoneScrollRef}>
                    {renderPortfolioContent()}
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

      {/* ── Handwritten "Make Full Screen" opens About modal ── */}
      {/* (kept for back-compat; fullscreen button now opens about modal) */}

      {/* ── About Me Modal ── */}
      <AnimatePresence>
        {(isModalOpen || openModal === "about" || isLandscapeActive) && (
          <motion.div
            className="brutal-modal-overlay landscape-fullscreen-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => { setIsModalOpen(false); closeAllModals(); }}
          >
            <motion.div
              className="brutal-modal-window landscape-fullscreen-window"
              initial={{ scale: 0.9, y: 50 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 180 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="brutal-modal-close"
                onClick={() => { setIsModalOpen(false); closeAllModals(); }}
                aria-label="Close modal"
              >
                ✕ CLOSE FULL SCREEN
              </button>
              <div className="brutal-modal-content">
                {renderAboutContent()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SoTrue Modal ── */}
      <AnimatePresence>
        {openModal === "sotrue" && (
          <motion.div
            className="sotrue-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAllModals}
          >
            <motion.div
              className="sotrue-modal-window"
              initial={{ scale: 0.92, y: 60 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 60 }}
              transition={{ type: "spring", damping: 26, stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="sotrue-modal-close"
                onClick={closeAllModals}
                aria-label="Close SoTrue modal"
              >
                ✕
              </button>
              <div className="sotrue-modal-content">
                {renderSoTrueContent()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

