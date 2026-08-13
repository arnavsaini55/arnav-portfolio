import type { CSSProperties } from "react";

const experience = [
  {
    title: "Founding Mobile Engineer (Mobile)",
    company: "SoTrue Technologies Pvt Ltd",
    location: "Delhi, India",
    period: "July 2025 – Present",
    highlights: [
      "Architected a full-stack social-OTT mobile application combining short-form video, group chat, and social profiles using React Native CLI and TypeScript, deployed on Google Play Store and Apple App Store with 500+ downloads and 450–470 daily active users.",
      "Built scalable group chat infrastructure supporting real-time messaging and media sharing across rooms of 15–20+ concurrent users using WebSockets, with automatic reconnection and reliable message synchronization across Android and iOS.",
      "Re-engineered the media player using React Native Turbo Modules to migrate off deprecated native bridge dependencies and eliminate recurring production crashes, designing a custom decoupled overlay control system to isolate gesture, haptic, and playback logic.",
      "Implemented gesture-driven playback control detecting partial swipe gestures (10–14% threshold) to auto-pause video mid-scroll and prevent audio leakage, alongside native connectivity detection via Android Manifest to gracefully degrade chat and playback under poor network conditions.",
      "Collaborated cross-functionally with backend and product teams to ship features across a full mobile release cycle, from architecture design through Play Store/App Store submission, including camera-based profile capture, chat templates, and a UGC engagement layer."
    ],
    accent: "#e85d3a",
  },
  {
    title: "Frontend Developer Intern",
    company: "Code Alpha",
    location: "Remote",
    period: "March 2024 – Jun 2024",
    highlights: [
      "Developed responsive web applications using modern frontend technologies and integrated REST APIs.",
      "Built a music streaming web application leveraging external APIs for content retrieval and playback.",
      "Collaborated in an agile environment, focusing on UI development, API integration, and performance optimization."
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
