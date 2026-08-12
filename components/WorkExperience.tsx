import type { CSSProperties } from "react";

const experience = [
  {
    title: "Founding Mobile Engineer (Mobile)",
    company: "SoTrue Technologies Pvt Ltd",
    location: "Delhi, India",
    period: "July 2025 – Present",
    highlights: [
      "Shipped a production-grade cross-platform short-form video app on Google Play and the App Store with React Native CLI and TypeScript.",
      "Built a high-performance reel feed with HLS adaptive streaming, custom playback, autoplay, and video preloading.",
      "Engineered real-time multi-user chat over WebSockets with reliable sync and automatic reconnection across Android and iOS.",
    ],
    accent: "#e85d3a",
  },
  {
    title: "Frontend Developer Intern",
    company: "Code Alpha",
    location: "Remote",
    period: "March 2024 – Jun 2024",
    highlights: [
      "Developed responsive web applications with modern frontend tooling and REST API integration.",
      "Built a music streaming web app leveraging external APIs for content retrieval and playback.",
      "Collaborated in an agile team on UI development, API integration, and performance optimization.",
    ],
    accent: "#7c3aed",
  },
] as const;

export default function WorkExperience() {
  return (
    <>
      <span className="work-eyebrow">SoTrue · Code Alpha</span>
      <h2 className="work-title">Work experience</h2>
      <div className="work-experience-list">
        {experience.map((job) => (
          <article
            key={job.title}
            className="experience-card"
            style={{ "--experience-accent": job.accent } as CSSProperties}
          >
            <div className="experience-card-head">
              <div>
                <h3 className="experience-title">{job.title}</h3>
                <p className="experience-meta">
                  {job.company} · {job.location}
                </p>
              </div>
              <span className="experience-period">{job.period}</span>
            </div>
            <ul className="experience-bullets">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
