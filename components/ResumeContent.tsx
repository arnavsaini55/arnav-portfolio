/* Resume content sourced from Resume/Arnav_SDE.pdf */

const CONTACT = [
  { label: "+91 7985989364", href: "tel:+917985989364" },
  { label: "arnavsaini.saini123@gmail.com", href: "mailto:arnavsaini.saini123@gmail.com" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/arnav-saini-2bb90023a/" },
  { label: "GitHub", href: "https://github.com/arnavsaini55" },
] as const;

const EXPERIENCE = [
  {
    title: "Founding Mobile Engineer (Mobile)",
    company: "SoTrue Technologies Pvt Ltd",
    location: "Delhi, India",
    period: "July 2025 – Present",
    downloads: "500+ downloads on Google Play",
    links: [
      { label: "Google Play Store", href: "https://play.google.com/store/apps/details?id=in.co.sotrue.app" },
      { label: "Apple App Store", href: "https://apps.apple.com/in/app/sotrue-app/id6760991159" },
    ],
    bullets: [
      "Developed and shipped a production-grade cross-platform short-form video streaming application using React Native CLI and TypeScript, deployed on Google Play Store (500+ downloads) and Apple App Store.",
      "Engineered a high-performance reel-style video feed with HLS adaptive streaming, custom media playback, autoplay, video preloading, and optimized rendering.",
      "Built a real-time multi-user chat system using WebSockets with instant messaging, reliable synchronization, automatic reconnection, and scalable communication across Android and iOS.",
      "Implemented scalable architecture using Redux Toolkit, REST APIs, Firebase Cloud Messaging (FCM), and secure state management for production.",
      "Built interactive features including gesture controls, haptic feedback, media handling, and performance optimizations while collaborating with backend and product teams.",
    ],
  },
  {
    title: "Frontend Developer Intern",
    company: "Code Alpha",
    location: "Remote",
    period: "March 2024 – Jun 2024",
    bullets: [
      "Developed responsive web applications using modern frontend technologies and integrated REST APIs.",
      "Built a music streaming web application leveraging external APIs for content retrieval and playback.",
      "Collaborated in an agile environment, focusing on UI development, API integration, and performance optimization.",
    ],
  },
] as const;

const PROJECTS = [
  {
    title: "AlgoBuddy – AI-Powered Coding Assistant",
    stack: "React Native, Node.js, PostgreSQL, OpenAI API, Firebase, Razorpay",
    bullets: [
      "Building a full-stack AI-powered learning platform that helps developers optimize and improve code quality using generative AI.",
      "Integrated OpenAI APIs for AI-assisted code generation, optimization, and problem-solving workflows.",
      "Implemented secure JWT-based authentication, Firebase services, and Razorpay payment integration.",
      "Developed an in-app code editor with AI-powered coding assistance and real-time user interactions.",
    ],
  },
  {
    title: "ZapTasks",
    stack: "React Native, Redux Toolkit, Firebase, OpenAI API",
    bullets: [
      "Developed a cross-platform task management application for Android and iOS using React Native.",
      "Implemented scalable state management using Redux Toolkit for efficient task handling and synchronization.",
      "Integrated Firebase Authentication and Firestore for secure user management and real-time data storage.",
      "Added AI-powered chat functionality using OpenAI APIs to assist users with task planning and productivity workflows.",
    ],
  },
] as const;

const SKILLS = [
  { label: "Languages", value: "Java, JavaScript, TypeScript, Python, SQL" },
  { label: "Mobile", value: "React Native CLI, Android, iOS, Redux Toolkit, Firebase, REST APIs" },
  { label: "Backend", value: "Node.js, Express.js, PostgreSQL, MongoDB" },
  { label: "AI/ML", value: "OpenAI SDK, LangChain, Retrieval-Augmented Generation (RAG)" },
  {
    label: "Tools",
    value: "Git, GitHub, Android Studio, Xcode, Docker, VS Code, Google Play Console, Apple Store Connect",
  },
] as const;

export default function ResumeContent() {
  return (
    <>
      <div className="brutal-header">
        <h1 className="brutal-title">Arnav Saini</h1>
        <p className="brutal-subtitle">Mobile Developer</p>
        <div className="brutal-contact-row">
          {CONTACT.map((item) => (
            <a key={item.label} href={item.href} className="brutal-contact-link" target="_blank" rel="noreferrer">
              {item.label}
            </a>
          ))}
        </div>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">Education</h2>
        <div className="brutal-entry">
          <div className="brutal-entry-head">
            <h3 className="brutal-entry-title">ABES Engineering College</h3>
            <span className="brutal-entry-period">Aug 2021 – July 2025</span>
          </div>
          <p className="brutal-text">Bachelor of Technology (B.Tech) in Computer Science Engineering</p>
          <p className="brutal-text brutal-muted">Ghaziabad, India</p>
        </div>
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">Experience</h2>
        {EXPERIENCE.map((job) => (
          <div key={job.title} className="brutal-entry">
            <div className="brutal-entry-head">
              <h3 className="brutal-entry-title">{job.title}</h3>
              <span className="brutal-entry-period">{job.period}</span>
            </div>
            <p className="brutal-text">
              <strong>{job.company}</strong> · {job.location}
            </p>
            {"downloads" in job && job.downloads && (
              <p className="brutal-text brutal-muted">{job.downloads}</p>
            )}
            {"links" in job && job.links && (
              <p className="brutal-text brutal-muted">
                {job.links.map((link, index) => (
                  <span key={link.label}>
                    {index > 0 && " · "}
                    <a href={link.href} className="brutal-contact-link" target="_blank" rel="noreferrer">
                      {link.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
            <ul className="brutal-bullet-list">
              {job.bullets.map((bullet) => (
                <li key={bullet} className="brutal-text">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="brutal-section">
        <h2 className="brutal-sec-title">Projects I am proud of</h2>
        {PROJECTS.map((project) => (
          <div key={project.title} className="brutal-card">
            <h4 className="brutal-card-title">{project.title}</h4>
            <p className="brutal-text brutal-muted">{project.stack}</p>
            <ul className="brutal-bullet-list">
              {project.bullets.map((bullet) => (
                <li key={bullet} className="brutal-text">
                  {bullet}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="brutal-section brutal-footer">
        <h2 className="brutal-sec-title">Technical Skills</h2>
        {SKILLS.map((skill) => (
          <p key={skill.label} className="brutal-text">
            <strong>{skill.label}:</strong> {skill.value}
          </p>
        ))}
      </div>
    </>
  );
}
