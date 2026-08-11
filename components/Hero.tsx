"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Fade + lift the hero out as user scrolls into Phase 01
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.6], ["0px", "-70px"]);

  return (
    <section ref={ref} className="hero-section" id="hero">
      <motion.div className="hero-content" style={{ opacity, y }}>
        {/* Monospace eyebrow — matches orange "MOBILE DEVELOPER · IOS & ANDROID" */}
        <motion.p
          className="hero-eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          Mobile Developer · iOS &amp; Android
        </motion.p>

        {/* Main heading — "Hello, I'm Arnav" bright + rest muted */}
        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          Hello, I&apos;m <span className="hero-name">Arnav</span>{" "}
          <span className="hero-title-muted">
            — I build apps people carry in their pocket.
          </span>
        </motion.h1>

        <motion.p
          className="hero-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          Scroll down to see how.
        </motion.p>
      </motion.div>

      {/* Bottom scroll cue */}
      <motion.div
        className="scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
      >
        <span className="scroll-cue-label">SCROLL</span>
        <span className="scroll-cue-bar" />
      </motion.div>
    </section>
  );
}
