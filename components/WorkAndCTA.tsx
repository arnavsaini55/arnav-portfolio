"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const projects = [
  {
    title: "Scroll-Driven UI",
    description:
      "A silky scroll-animated interface powered by Framer Motion and Next.js 16, delivering 60 fps transforms across every breakpoint.",
    tags: ["Next.js", "Framer Motion", "TypeScript"],
    gradient: "from-violet-600 to-indigo-500",
    accent: "#7c3aed",
  },
  {
    title: "Design System",
    description:
      "A component library built with Tailwind v4 tokens, accessible by default, and tree-shakeable for production bundles.",
    tags: ["Tailwind CSS", "Radix UI", "Storybook"],
    gradient: "from-sky-500 to-cyan-400",
    accent: "#0ea5e9",
  },
  {
    title: "API Platform",
    description:
      "A high-throughput REST &amp; GraphQL layer using Edge Functions, Redis caching, and real-time WebSocket subscriptions.",
    tags: ["Edge Functions", "Redis", "GraphQL"],
    gradient: "from-emerald-500 to-teal-400",
    accent: "#10b981",
  },
];

export default function WorkAndCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.15], [0, 1]);
  const y = useTransform(scrollYProgress, [0, 0.15], [60, 0]);

  return (
    <section
      ref={ref}
      className="work-section"
      id="work"
    >
      <motion.div style={{ opacity, y }} className="work-inner">
        {/* Section header */}
        <div className="work-header">
          <span className="work-eyebrow">Selected work</span>
          <h2 className="work-title">Projects I&apos;m proud of</h2>
        </div>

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
              <div
                className={`card-strip bg-gradient-to-r ${project.gradient}`}
              />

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
            <a
              href="mailto:hello@arnavsaini.dev"
              className="btn-primary"
            >
              Say hello →
            </a>
            <a
              href="/resume.pdf"
              download
              className="btn-ghost"
            >
              Download résumé ↓
            </a>
          </div>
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
              href="https://linkedin.com/in/arnavsaini"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              LinkedIn
            </a>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
