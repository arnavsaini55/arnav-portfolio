"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const AUTO_ADVANCE_MS = 4500;

type SlideSide = "left" | "right";
type ShowcaseVariant = "phone" | "fullscreen";

type SoTrueSlide = {
  src: string;
  alt: string;
  brief: string;
  detail: string;
  side: SlideSide;
};

const SLIDES: SoTrueSlide[] = [
  {
    src: "/sotrue/01-home-discovery.jpeg",
    alt: "SoTrue home and discovery screen",
    brief: "home & discovery ✨",
    detail:
      "Personalized feeds, quick-search tags, and top recommendations — the main content hub I built for both platforms.",
    side: "left",
  },
  {
    src: "/sotrue/02-content-carousel.jpeg",
    alt: "SoTrue content carousel",
    brief: "content carousel ",
    detail:
      "Horizontal show carousels with hero cards, play overlays, and slice previews for binge-worthy discovery.",
    side: "right",
  },
  {
    src: "/sotrue/03-video-playback.jpeg",
    alt: "SoTrue video playback screen",
    brief: "video playback ",
    detail:
      "Resume progress, slice navigation, full-screen controls, and mini-player — real streaming UX on real devices.",
    side: "left",
  },
  {
    src: "/sotrue/04-profile-gamification.jpeg",
    alt: "SoTrue gamified profile",
    brief: "gamified profiles 🏆",
    detail:
      "XP tiers, streaks, collections grid, and progress bars — engagement systems that keep users coming back.",
    side: "right",
  },
  {
    src: "/sotrue/05-realtime-chat.jpeg",
    alt: "SoTrue real-time group chat",
    brief: "real-time chat 💬",
    detail:
      "WebSocket-powered group messaging with live delivery — conversations that update instantly across devices.",
    side: "left",
  },
  {
    src: "/sotrue/05b-chat-background.jpeg",
    alt: "SoTrue customizable chat background",
    brief: "custom chat backgrounds ✨",
    detail:
      "Per-chat wallpaper templates with blur overlays — users personalize every conversation's look and feel.",
    side: "right",
  },
  {
    src: "/sotrue/06-filmmaker-onboarding.jpeg",
    alt: "SoTrue filmmaker onboarding",
    brief: "filmmaker flows →",
    detail:
      "Creator verification, benefit cards, and onboarding screens — polished flows for solo creators and studios.",
    side: "right",
  },
  {
    src: "/sotrue/07-filmmaker-type.jpeg",
    alt: "SoTrue filmmaker type selection",
    brief: "onboarding UX",
    detail:
      "Role-based signup with animated cards — solo filmmaker vs. company paths, built with reusable RN components.",
    side: "left",
  },
  {
    src: "/sotrue/08-user-profile.jpeg",
    alt: "SoTrue user profile screen",
    brief: "profiles & collections",
    detail:
      "Rich user profiles with edit flows, stats, tier badges, and private/public collection management.",
    side: "right",
  },
];

type SoTrueShowcaseProps = {
  variant?: ShowcaseVariant;
  onClose?: () => void;
  onSlideChange?: (slide: SoTrueSlide, index: number) => void;
};

export type { SoTrueSlide };

function ChalkArrow({ direction }: { direction: "left" | "right" | "up" }) {
  if (direction === "up") {
    return (
      <svg
        className="sotrue-chalk-arrow sotrue-chalk-arrow--up"
        viewBox="0 0 32 48"
        fill="none"
        aria-hidden
      >
        <path
          d="M16 44 C 12 28, 20 16, 16 4"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M8 12 L 16 4 L 24 12"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (direction === "right") {
    return (
      <svg
        className="sotrue-chalk-arrow"
        viewBox="0 0 80 32"
        fill="none"
        aria-hidden
      >
        <path
          d="M4 20 C 20 8, 40 28, 72 14"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M64 8 L 74 14 L 64 20"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      className="sotrue-chalk-arrow"
      viewBox="0 0 80 32"
      fill="none"
      aria-hidden
    >
      <path
        d="M76 20 C 60 8, 40 28, 8 14"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 8 L 6 14 L 16 20"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ChalkHint({
  text,
  side,
  arrowDirection,
}: {
  text: string;
  side: SlideSide;
  arrowDirection?: "left" | "right" | "up";
}) {
  const arrowDir = arrowDirection ?? (side === "left" ? "right" : "left");

  return (
    <motion.div
      className={`sotrue-chalk-callout sotrue-chalk-callout--${side}`}
      initial={{ opacity: 0, x: side === "left" ? -20 : 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: side === "left" ? -12 : 12 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <p className="sotrue-chalk-brief">{text}</p>
      <ChalkArrow direction={arrowDir} />
    </motion.div>
  );
}

export function ChalkCallout({
  slide,
  side,
}: {
  slide: SoTrueSlide;
  side: SlideSide;
}) {
  const arrowDir = side === "left" ? "right" : "left";

  return (
    <motion.div
      className={`sotrue-chalk-callout sotrue-chalk-callout--${side}`}
      initial={{ opacity: 0, x: side === "left" ? -24 : 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: side === "left" ? -16 : 16 }}
      transition={{ type: "spring", stiffness: 120, damping: 18 }}
    >
      <p className="sotrue-chalk-brief">{slide.brief}</p>
      <ChalkArrow direction={arrowDir} />
      <p className="sotrue-chalk-detail">{slide.detail}</p>
    </motion.div>
  );
}

export default function SoTrueShowcase({
  variant = "fullscreen",
  onClose,
  onSlideChange,
}: SoTrueShowcaseProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const isPhone = variant === "phone";

  const slide = SLIDES[index];
  const total = SLIDES.length;

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % total);
  }, [total]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + total) % total);
  }, [total]);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [paused, goNext, index]);

  useEffect(() => {
    onSlideChange?.(slide, index);
  }, [slide, index, onSlideChange]);

  useEffect(() => {
    if (isPhone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goNext, goPrev, onClose, isPhone]);

  return (
    <div
      className={`sotrue-showcase${isPhone ? " sotrue-showcase--phone" : ""}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {!isPhone && (
        <>
          <div className="sotrue-showcase-header">
            <div className="sotrue-logo-badge">ST</div>
            <div>
              <h1 className="sotrue-modal-title">SoTrue</h1>
              <p className="sotrue-modal-role">
                Mobile Developer · Cross-Platform Video &amp; Streaming
              </p>
            </div>
          </div>

          <p className="sotrue-showcase-hint">
            tap left or right to explore · auto-advances every few seconds
          </p>
        </>
      )}

      <div className={`sotrue-showcase-stage${isPhone ? " sotrue-showcase-stage--phone" : ""}`}>
        {!isPhone && (
          <button
            type="button"
            className="sotrue-nav-zone sotrue-nav-zone--left"
            onClick={goPrev}
            aria-label="Previous screen"
          >
            <span className="sotrue-nav-chevron">‹</span>
          </button>
        )}

        <div className={`sotrue-showcase-center${isPhone ? " sotrue-showcase-center--phone" : ""}`}>
          {!isPhone && (
            <div className="sotrue-showcase-callout-slot sotrue-showcase-callout-slot--left">
              <AnimatePresence mode="wait">
                {slide.side === "left" && (
                  <ChalkCallout
                    key={`callout-${index}`}
                    slide={slide}
                    side="left"
                  />
                )}
              </AnimatePresence>
            </div>
          )}

          <div className={isPhone ? "sotrue-inphone-screen" : "sotrue-phone-mockup"}>
            <AnimatePresence mode="wait">
              <motion.img
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                className="sotrue-screen-img"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              />
            </AnimatePresence>
          </div>

          {!isPhone && (
            <div className="sotrue-showcase-callout-slot sotrue-showcase-callout-slot--right">
              <AnimatePresence mode="wait">
                {slide.side === "right" && (
                  <ChalkCallout
                    key={`callout-${index}`}
                    slide={slide}
                    side="right"
                  />
                )}
              </AnimatePresence>
            </div>
          )}

          {isPhone && (
            <>
              <button
                type="button"
                className="sotrue-nav-zone sotrue-nav-zone--phone sotrue-nav-zone--phone-left"
                onClick={goPrev}
                aria-label="Previous screen"
              />
              <button
                type="button"
                className="sotrue-nav-zone sotrue-nav-zone--phone sotrue-nav-zone--phone-right"
                onClick={goNext}
                aria-label="Next screen"
              />
            </>
          )}
        </div>

        {!isPhone && (
          <button
            type="button"
            className="sotrue-nav-zone sotrue-nav-zone--right"
            onClick={goNext}
            aria-label="Next screen"
          >
            <span className="sotrue-nav-chevron">›</span>
          </button>
        )}
      </div>

      <div className={`sotrue-showcase-footer${isPhone ? " sotrue-showcase-footer--phone" : ""}`}>
        <div className="sotrue-showcase-dots" role="tablist" aria-label="Screen navigation">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to screen ${i + 1}: ${s.brief}`}
              className={`sotrue-dot${i === index ? " sotrue-dot--active" : ""}`}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>

        <div className="sotrue-showcase-meta">
          <span className="sotrue-showcase-counter">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
          </span>

          {isPhone && onClose && (
            <div className="sotrue-inphone-actions">
              <button
                type="button"
                className="sotrue-inphone-close-btn"
                onClick={onClose}
                aria-label="Close SoTrue app"
              >
                ✕
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
