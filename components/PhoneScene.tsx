"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValueEvent,
  AnimatePresence,
  type MotionValue,
} from "framer-motion";
import SoTrueShowcase, { type SoTrueSlide, ChalkCallout, ChalkHint } from "./SoTrueShowcase";
import ResumeContent from "./ResumeContent";

/* ── Spring config — matches Apple's characteristic "heavy elastic" feel ── */
const SPRING = { stiffness: 80, damping: 22, mass: 1.1 };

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
  type ModalType = "about" | null;
  const [openModal, setOpenModal] = useState<ModalType>(null);
  const [isSoTrueAppOpen, setIsSoTrueAppOpen] = useState(false);
  const [soTrueSlide, setSoTrueSlide] = useState<SoTrueSlide | null>(null);
  const [soTrueScrollActive, setSoTrueScrollActive] = useState(false);
  const [isBrutalPhaseActive, setIsBrutalPhaseActive] = useState(false);

  // Landscape animations
  const [isLandscapeAnimating, setIsLandscapeAnimating] = useState(false);
  const [isLandscapeActive, setIsLandscapeActive] = useState(false);

  const openSoTrueInPhone = useCallback(() => {
    setIsSoTrueAppOpen(true);
    setActiveIconMenu(null);
  }, []);

  const closeSoTrueApp = useCallback(() => {
    setIsSoTrueAppOpen(false);
    setSoTrueSlide(null);
    setOpenModal(null);
  }, []);

  const closeAllModals = useCallback(() => {
    setOpenModal(null);
    setActiveIconMenu(null);
    setIsSoTrueAppOpen(false);
    setSoTrueSlide(null);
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

  /* Phase 03 (0.58–0.76): SoTrue in-phone tour + side callouts; scroll past → home screen */
  useMotionValueEvent(sp, "change", (latest) => {
    const inPhase03 = latest >= 0.58 && latest <= 0.76;
    setSoTrueScrollActive(inPhase03);
    if (!inPhase03) {
      setIsSoTrueAppOpen(false);
      setSoTrueSlide(null);
    }
  });

  const scrollUp = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    phoneScrollRef.current?.scrollBy({ top: -120, behavior: "smooth" });
  };

  const scrollDown = (e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    phoneScrollRef.current?.scrollBy({ top: 120, behavior: "smooth" });
  };

  useMotionValueEvent(sp, "change", (latest) => {
    setIsBrutalPhaseActive(latest >= 0.76 && latest <= 0.97);
  });

  useEffect(() => {
    const viewport = phoneScrollRef.current;
    if (!viewport || !isBrutalPhaseActive) return;

    const onWheel = (e: WheelEvent) => {
      const { scrollTop, scrollHeight, clientHeight } = viewport;
      const atTop = scrollTop <= 0;
      const atBottom = scrollTop + clientHeight >= scrollHeight - 1;
      const scrollingUp = e.deltaY < 0;
      const scrollingDown = e.deltaY > 0;

      if ((scrollingUp && atTop) || (scrollingDown && atBottom)) return;

      e.preventDefault();
      e.stopPropagation();
      viewport.scrollTop += e.deltaY;
    };

    viewport.addEventListener("wheel", onWheel, { passive: false });
    return () => viewport.removeEventListener("wheel", onWheel);
  }, [isBrutalPhaseActive]);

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
     APP HOME SCREEN (Phase 03: 0.58 - 0.76)
  ───────────────────────────────────────────────────────────── */
  const homeScreenOpacity = useTransform(
    sp,
    [0.0, 0.52, 0.58, 0.76, 0.80, 1.0],
    [0, 0, 1, 1, 0, 0]
  );

  const homeChalkOpacity = useTransform(
    sp,
    [0.0, 0.58, 0.62, 0.74, 0.78, 1.0],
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

  const brutalScrollHintOpacity = useTransform(
    sp,
    [0.80, 0.84, 0.95, 0.98],
    [0, 1, 1, 0]
  );


  return (
    <section ref={ref} className="phone-scene-section" id="phone-scene">
      <div
        className={`phone-scene-sticky${isSoTrueAppOpen ? " phone-scene-sticky--sotrue" : ""}`}
      >

        {/* ── Ambient radial glow ─── */}
        <motion.div
          className="scene-glow"
          style={{ opacity: glowOpacity }}
          aria-hidden
        />

        {/* ── Phase labels + headings ──────────────────────── */}
        {!isSoTrueAppOpen && (
          <>
            <PhaseText sp={sp} inP={0.06} outP={0.30} phase={PHASES[0]} />
            <PhaseText sp={sp} inP={0.33} outP={0.56} phase={PHASES[1]} />
            <PhaseText sp={sp} inP={0.58} outP={0.79} phase={PHASES[2]} />
            <PhaseText sp={sp} inP={0.82} outP={0.97} phase={PHASES[3]} />
          </>
        )}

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
          <span className="handwritten-text">tap for full about me ✨</span>
          <svg className="handwritten-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M15 3h6v6M10 14L21 3M9 21H3v-6M14 10l-11 11" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.button>
        {/* ── Phone stage ─────────────────────────────── */}
        <div className="phone-stage" aria-label="Scroll-driven phone animation">
          <div
            className={`phones-anchor${isSoTrueAppOpen ? " phones-anchor--sotrue-focus" : ""}`}
          >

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
                    opacity: isSoTrueAppOpen ? 0 : homeScreenOpacity,
                    pointerEvents: isSoTrueAppOpen ? "none" : "auto",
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
                              onClick={openSoTrueInPhone}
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
                      <div className="mock-app-icon primary-app-icon">
                        <img
                          src="/app-icon.png"
                          alt="App Icon"
                          style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "inherit" }}
                        />
                      </div>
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
                              onClick={openSoTrueInPhone}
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

                </motion.div>

                {/* ── SOTRUE APP (opens inside phone on icon tap) ── */}
                <AnimatePresence>
                  {isSoTrueAppOpen && (
                    <motion.div
                      className="app-open-screen sotrue-screen"
                      initial={{ opacity: 0, scale: 0.88 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.92 }}
                      transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    >
                      <div className="sotrue-inphone-viewport">
                        <SoTrueShowcase
                          variant="phone"
                          onClose={closeSoTrueApp}
                          onSlideChange={(nextSlide) => setSoTrueSlide(nextSlide)}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── BRUTALIST APP SCREEN (Opens and scales up in Phase 04) ── */}
                <motion.div
                  className="app-open-screen brutal-screen"
                  style={{
                    opacity: isSoTrueAppOpen ? 0 : newspaperOpacity,
                    scale: newspaperScale,
                    originY: "top",
                    originX: "center",
                    pointerEvents: isSoTrueAppOpen ? "none" : "auto",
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
                      type="button"
                      onClick={scrollUp}
                      className="brutal-explore-btn"
                      aria-label="Scroll Up"
                    >
                      ▲
                    </button>
                    <button
                      type="button"
                      onClick={scrollDown}
                      className="brutal-explore-btn"
                      aria-label="Scroll Down"
                    >
                      ▼
                    </button>
                  </div>

                  {/* Resume content — scrollable inside phone */}
                  <div className="brutal-phone-viewport" ref={phoneScrollRef}>
                    <ResumeContent />
                  </div>

                  <motion.div
                    className="brutal-scroll-hint"
                    style={{ opacity: brutalScrollHintOpacity }}
                    aria-hidden
                  >
                    <span className="brutal-scroll-hint-text">Swipe to read</span>
                    <span className="brutal-scroll-hint-divider">·</span>
                    <span className="brutal-scroll-hint-text">Tap ✨ for full screen</span>
                  </motion.div>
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

          {!isSoTrueAppOpen && !activeIconMenu && (
            <motion.div
              className="home-chalk-hints"
              style={{ opacity: homeChalkOpacity }}
              aria-hidden
            >
              <div className="home-chalk-hint home-chalk-hint--arnav">
                <ChalkHint text="Tap A to know me" side="left" />
              </div>
              <div className="home-chalk-hint home-chalk-hint--sotrue">
                <ChalkHint text="Tap to see what I've built" side="right" />
              </div>
            </motion.div>
          )}

          {isSoTrueAppOpen && soTrueSlide && (
            <div className="sotrue-side-callouts" aria-hidden>
              <div className="sotrue-side-callout sotrue-side-callout--left">
                <AnimatePresence mode="wait">
                  {soTrueSlide.side === "left" && (
                    <ChalkCallout
                      key={`callout-${soTrueSlide.src}`}
                      slide={soTrueSlide}
                      side="left"
                    />
                  )}
                </AnimatePresence>
              </div>
              <div className="sotrue-side-callout sotrue-side-callout--right">
                <AnimatePresence mode="wait">
                  {soTrueSlide.side === "right" && (
                    <ChalkCallout
                      key={`callout-${soTrueSlide.src}`}
                      slide={soTrueSlide}
                      side="right"
                    />
                  )}
                </AnimatePresence>
              </div>
            </div>
          )}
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
                <ResumeContent />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}

