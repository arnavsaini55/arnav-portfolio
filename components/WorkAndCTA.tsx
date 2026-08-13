"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WorkExperience from "./WorkExperience";
import HelloPhones from "./HelloPhones";

const projects = [
  {
    title: "SoTrue – Short-Form Video Streaming",
    description:
      "Production-grade cross-platform reel-style video app with HLS adaptive streaming, real-time WebSocket chat, and Redux-powered architecture — shipped on Google Play and the App Store.",
    tags: ["React Native", "TypeScript", "WebSockets", "HLS", "Redux Toolkit", "Firebase"],
    stripClass: "bg-linear-to-r from-orange-500 to-amber-400",
    accent: "#e85d3a",
  },
  {
    title: "AlgoBuddy – AI-Powered Coding Assistant",
    description:
      "Full-stack AI learning platform with an in-app code editor, OpenAI-assisted code generation and optimization, JWT authentication, and Razorpay payment integration.",
    tags: ["React Native", "Node.js", "PostgreSQL", "OpenAI API", "Firebase", "Razorpay"],
    stripClass: "bg-linear-to-r from-violet-600 to-indigo-500",
    accent: "#7c3aed",
  },
  {
    title: "ZapTasks",
    description:
      "Cross-platform task management app with Redux Toolkit state, Firebase Authentication and Firestore sync, plus AI-powered chat for task planning and productivity.",
    tags: ["React Native", "Redux Toolkit", "Firebase", "OpenAI API"],
    stripClass: "bg-linear-to-r from-emerald-500 to-teal-400",
    accent: "#10b981",
  },
];

export default function WorkAndCTA() {
  const [helloOpen, setHelloOpen] = useState(false);

  return (
    <section
      className="work-section"
      id="work"
    >
      <div className="work-inner">
        {/* Section header */}
        <motion.div
          className="work-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <WorkExperience />
        </motion.div>

        {/* Projects header */}
        <motion.div
          className="work-header"
          style={{ marginTop: "4rem", marginBottom: "2rem" }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="work-eyebrow">Featured Works</span>
          <h2 className="work-title">Projects I am proud of</h2>
        </motion.div>

        {/* Project cards */}
        <div className="project-grid">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
            >
              {/* Card gradient top strip */}
              <div className={`card-strip ${project.stripClass}`} />
              <div className="card-body">
                <h3 className="card-title">{project.title}</h3>
                <p
                  className="card-desc"
                  dangerouslySetInnerHTML={{ __html: project.description }}
                />
                <div className="card-tags">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tag"
                      style={{ borderColor: project.accent + "44", color: project.accent }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          className="cta-block"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <h2 className="cta-heading">Let&apos;s build something great.</h2>
          <p className="cta-sub">
            Open to full-time roles and select freelance projects.
          </p>
          <div className="cta-buttons">
            <button
              type="button"
              className="btn-primary"
              onClick={() => setHelloOpen((open) => !open)}
              aria-expanded={helloOpen}
            >
              {helloOpen ? "Hide contact" : "Say hello →"}
            </button>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost"
            >
              Download Resume ↓
            </a>
          </div>

          <AnimatePresence>
            {helloOpen && <HelloPhones visible={helloOpen} />}
          </AnimatePresence>

          <div className="social-links">
            <a
              href="https://github.com/arnavsaini55"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              GitHub
            </a>
            <span className="social-sep">·</span>
            <a
              href="https://www.linkedin.com/in/arnav-saini-2bb90023a/"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
