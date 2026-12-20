import { useState, useEffect, useRef } from "react";
import profilePhoto from "../Assets/Naveen_uday.png";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

const PROJECTS = [
  {
    index: "01",
    title: "Enterprise Front-End Development",
    category: "Frontend Engineering / Enterprise Applications",
    year: "2024–Present",
    description:
      "Developed and enhanced enterprise application user interfaces using React and JavaScript, delivering multiple user stories and defect fixes within committed timelines while maintaining quality, ownership, and strong collaboration across teams.",
    tags: ["React", "JavaScript", "Enterprise UI", "User Stories"],
    img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&h=600&fit=crop&auto=format",
  },
  {
    index: "02",
    title: "Stabilization, Hypercare & Issue Resolution",
    category: "Application Support / Quality Engineering",
    year: "2024–Present",
    description:
      "Resolved high-impact production issues, supported application stabilization and hypercare, monitored integrations, and performed regression testing to protect release quality and meet SLA expectations for critical enterprise workflows.",
    tags: ["Defect Fixes", "Regression Testing", "Monitoring", "Stabilization"],
    img: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=900&h=600&fit=crop&auto=format",
  },
  {
    index: "03",
    title: "AI-Assisted Development Workflow",
    category: "AI + Front-End Engineering",
    year: "2024–Present",
    description:
      "Leveraged Kiro AI and generative AI tools to analyze codebases, identify reusable components, accelerate implementation, troubleshoot defects, and improve development productivity while following architecture, coding standards, and delivery expectations.",
    tags: ["Kiro AI", "Generative AI", "Prompt Engineering", "Agentic AI"],
    img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&h=600&fit=crop&auto=format",
  },
];

const SKILLS = [
  { label: "React", level: 96 },
  { label: "JavaScript", level: 94 },
  { label: "HTML5 / CSS3", level: 95 },
  { label: "React Native", level: 82 },
  { label: "Git / GitHub", level: 92 },
  { label: "Unit Testing", level: 86 },
  { label: "Regression Testing", level: 88 },
  { label: "AI-Assisted Development", level: 90 },
];

const TOOLS = [
  "React", "JavaScript", "HTML5", "CSS3", "React Native", "Git/GitHub",
  "Kiro AI", "Generative AI", "LLMs", "Prompt Engineering", "Agentic AI",
  "Unit Testing", "Regression Testing", "Agile Development",
];

const ACHIEVEMENTS = [
  "Recognized for strong ownership, dependability, proactive issue resolution, and timely delivery.",
  "Successfully contributed to multiple enterprise applications and MVP deliveries.",
  "Demonstrated rapid upskilling in React Native and AI/GenAI technologies.",
  "Achieved Secure Behavior Score Elite through consistent commitment to organizational security practices.",
  "Completed advanced learning and certifications in React, Generative AI, GitHub Copilot, and related technologies.",
  "Contributed positively to team collaboration, technical discussions, code reviews, deployments, and release support.",
];

function useScrolledPast(threshold = 60) {
  const [past, setPast] = useState(false);
  useEffect(() => {
    const handler = () => setPast(window.scrollY > threshold);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, [threshold]);
  return past;
}

function Nav() {
  const scrolled = useScrolledPast(60);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      style={{
        background: scrolled ? "rgba(13,12,10,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2a2824" : "1px solid transparent",
      }}
    >
      <nav aria-label="Primary" className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
        <a
          href="#"
          className="font-mono text-sm tracking-widest text-accent uppercase"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)", letterSpacing: "0.2em" }}
        >
          AV
        </a>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-xs tracking-widest uppercase transition-colors duration-200"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-ink-muted)",
                  letterSpacing: "0.15em",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-ink)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ink-muted)")}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-1"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
        >
          <span className="block w-5 h-px" style={{ background: "var(--color-ink)" }} />
          <span className="block w-5 h-px" style={{ background: "var(--color-ink)" }} />
        </button>
      </nav>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="md:hidden px-6 pb-6 pt-2 flex flex-col gap-4"
          style={{ borderTop: "1px solid var(--color-rule)" }}
        >
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-xs tracking-widest uppercase"
              style={{
                fontFamily: "var(--font-mono)",
                color: "var(--color-ink-muted)",
                letterSpacing: "0.15em",
              }}
              onClick={() => setMenuOpen(false)}
            >
              {l.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

function SectionLabel({ num, title }: { num: string; title: string }) {
  return (
    <div className="flex items-center gap-4 mb-14 md:mb-20">
      <span
        className="text-xs"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
      >
        {num}
      </span>
      <span
        className="flex-1 h-px"
        style={{ background: "var(--color-rule)" }}
      />
      <span
        className="text-xs tracking-widest uppercase"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)", letterSpacing: "0.15em" }}
      >
        {title}
      </span>
    </div>
  );
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-end px-6 md:px-10 pb-20 md:pb-24 max-w-6xl mx-auto pt-32">
      <div className="mb-6">
        <span
          className="text-xs tracking-widest uppercase"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)", letterSpacing: "0.2em" }}
        >
          Enterprise Front-End Developer
        </span>
      </div>

      <h1
        className="text-5xl sm:text-6xl md:text-8xl lg:text-9xl leading-none font-light mb-8"
        style={{ fontFamily: "var(--font-display)" }}
      >
        Naveen
        <br />
        <span className="italic" style={{ color: "var(--color-ink-muted)" }}>
          Udayakumar
        </span>
      </h1>

      <div className="grid md:grid-cols-2 gap-8 items-end">
        <p
          className="text-base md:text-lg leading-relaxed max-w-md"
          style={{ color: "var(--color-ink-muted)" }}
        >
          Building enterprise-grade React experiences with a strong focus on quality, AI-assisted engineering, and scalable front-end delivery.
        </p>
        <div className="flex flex-col sm:flex-row md:justify-end items-start sm:items-center gap-4">
          <a
            href="#work"
            className="inline-flex items-center gap-3 px-6 py-3 text-xs tracking-widest uppercase transition-all duration-200 group"
            style={{
              border: "1px solid var(--color-accent)",
              color: "var(--color-accent)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.15em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "var(--color-accent)";
              e.currentTarget.style.color = "var(--color-ground)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "transparent";
              e.currentTarget.style.color = "var(--color-accent)";
            }}
          >
            View Work
            <span>→</span>
          </a>
          <a
            href="#contact"
            className="text-xs tracking-widest uppercase transition-colors duration-200"
            style={{
              fontFamily: "var(--font-mono)",
              color: "var(--color-ink-muted)",
              letterSpacing: "0.15em",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--color-ink)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--color-ink-muted)")}
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="mt-20 flex items-center gap-3">
        <span
          className="block w-px h-12 animate-pulse"
          style={{ background: "var(--color-rule)" }}
        />
        <span
          className="text-xs"
          style={{ fontFamily: "var(--font-mono)", color: "var(--color-rule)", letterSpacing: "0.1em" }}
        >
          scroll
        </span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
      <SectionLabel num="00" title="About" />

      <div className="grid md:grid-cols-12 gap-10 md:gap-16">
        {/* Image col */}
        <div className="md:col-span-4">
          <div
            className="relative overflow-hidden flex items-center justify-center"
            style={{ aspectRatio: "3/4", background: "linear-gradient(135deg, rgba(255,255,255,0.04), rgba(255,255,255,0.01))" }}
          >
            <img
              src={profilePhoto}
              alt="Naveen Udayakumar"
              className="w-full h-full object-cover opacity-90"
            />
            <div
              className="absolute bottom-0 left-0 right-0 h-px"
              style={{ background: "var(--color-accent)", opacity: 0.4 }}
            />
          </div>
          <div className="mt-4 flex flex-col gap-1">
            {[
              ["Location", "Chennai, Tamil Nadu, India"],
              ["Phone", "+91 7338982355"],
              ["Email", "naveengautham97@gmail.com"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between py-2" style={{ borderBottom: "1px solid var(--color-rule)" }}>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}>
                  {k}
                </span>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink)" }}>
                  {v}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Text col */}
        <div className="md:col-span-8 flex flex-col justify-center">
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Front-end developer
            <br />
            <em>driven by execution.</em>
          </h2>

          <div
            className="space-y-4 text-base leading-relaxed"
            style={{ color: "var(--color-ink-muted)" }}
          >
            <p>
              Front-End Developer with a strong enterprise delivery background, focused on building and enhancing user interfaces using React and JavaScript while delivering assigned user stories and defect fixes on time with ownership and quality.
            </p>
            <p>
              Contributed to application stabilization, high-impact issue resolution, regression testing, and integration monitoring, while leveraging Kiro AI and other GenAI workflows to improve development productivity, reduce rework, and accelerate UI implementation through codebase analysis and reusable component identification.
            </p>
            <p>
              I continue to apply practical learning in Generative AI, LLMs, Prompt Engineering, and Agentic AI to real-world front-end engineering, while consistently improving technical depth across React, JavaScript, and AI-assisted development practices.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            {["React", "JavaScript", "HTML5", "CSS3", "AI-Assisted Development", "Generative AI"].map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 text-xs"
                style={{
                  border: "1px solid var(--color-rule)",
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-ink-muted)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
      <SectionLabel num="01" title="Selected Work" />

      <div className="space-y-0">
        {PROJECTS.map((project, i) => (
          <article
            key={project.index}
            className="group relative cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <div
              className="grid md:grid-cols-12 gap-6 py-8 md:py-10 transition-all duration-300"
              style={{
                borderTop: "1px solid var(--color-rule)",
                background: hovered === i ? "var(--color-ground-raised)" : "transparent",
              }}
            >
              {/* Number */}
              <div className="md:col-span-1 flex items-start pt-1">
                <span
                  className="text-xs"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
                >
                  {project.index}
                </span>
              </div>

              {/* Content */}
              <div className="md:col-span-5">
                <h3
                  className="text-2xl md:text-3xl font-light mb-2 transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-display)",
                    color: hovered === i ? "var(--color-ink)" : "var(--color-ink)",
                  }}
                >
                  {project.title}
                </h3>
                <p
                  className="text-xs mb-4"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}
                >
                  {project.category} — {project.year}
                </p>
                <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-xs"
                      style={{
                        fontFamily: "var(--font-mono)",
                        color: "var(--color-ink-muted)",
                        border: "1px solid var(--color-rule)",
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="md:col-span-5 md:col-start-8">
                <div
                  className="overflow-hidden"
                  style={{
                    aspectRatio: "16/9",
                    background: "var(--color-ground-raised)",
                  }}
                >
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: hovered === i ? "scale(1.04)" : "scale(1)",
                      opacity: hovered === i ? 0.9 : 0.6,
                    }}
                  />
                </div>
              </div>

              {/* Arrow indicator */}
              <div className="hidden md:flex md:col-span-1 items-center justify-end">
                <span
                  className="text-sm transition-all duration-300"
                  style={{
                    color: "var(--color-accent)",
                    opacity: hovered === i ? 1 : 0,
                    transform: hovered === i ? "translateX(0)" : "translateX(-8px)",
                  }}
                >
                  →
                </span>
              </div>
            </div>
          </article>
        ))}
        <div style={{ borderTop: "1px solid var(--color-rule)" }} />
      </div>
    </section>
  );
}

function Skills() {
  const [animated, setAnimated] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setAnimated(true); },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} id="skills" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
      <SectionLabel num="02" title="Expertise" />

      <div className="grid md:grid-cols-2 gap-16 md:gap-24">
        {/* Skill bars */}
        <div>
          <h2
            className="text-3xl md:text-4xl font-light mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Craft, by
            <br />
            <em>discipline</em>
          </h2>
          <div className="space-y-7">
            {SKILLS.map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between mb-2">
                  <span
                    className="text-xs"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink)" }}
                  >
                    {skill.label}
                  </span>
                  <span
                    className="text-xs"
                    style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}
                  >
                    {skill.level}
                  </span>
                </div>
                <div
                  className="h-px relative overflow-hidden"
                  style={{ background: "var(--color-rule)" }}
                >
                  <div
                    className="absolute top-0 left-0 h-full transition-all duration-1000 ease-out"
                    style={{
                      width: animated ? `${skill.level}%` : "0%",
                      background: "var(--color-accent)",
                      transitionDelay: `${SKILLS.indexOf(skill) * 80}ms`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tools */}
        <div>
          <h2
            className="text-3xl md:text-4xl font-light mb-12"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Tools &amp;
            <br />
            <em>technologies</em>
          </h2>
          <div className="flex flex-wrap gap-2 mb-12">
            {TOOLS.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1.5 text-xs transition-colors duration-200 cursor-default"
                style={{
                  fontFamily: "var(--font-mono)",
                  color: "var(--color-ink-muted)",
                  border: "1px solid var(--color-rule)",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "var(--color-rule)";
                  e.currentTarget.style.color = "var(--color-ink-muted)";
                }}
              >
                {tool}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { val: "7+", label: "Years experience" },
              { val: "React", label: "Core focus" },
              { val: "AI", label: "Dev workflow" },
              { val: "Clean UI", label: "Design ethos" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-5"
                style={{ border: "1px solid var(--color-rule)" }}
              >
                <div
                  className="text-3xl font-light mb-1"
                  style={{ fontFamily: "var(--font-display)", color: "var(--color-accent)" }}
                >
                  {stat.val}
                </div>
                <div
                  className="text-xs"
                  style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
      <SectionLabel num="03" title="Achievements" />

      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <h2
            className="text-3xl md:text-4xl font-light mb-8"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Ownership,
            <br />
            <em>impact, and growth.</em>
          </h2>
          <p className="text-base leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
            Continued to deliver value through strong accountability, team collaboration, and a committed focus on quality, learning, and stability across enterprise product work.
          </p>
        </div>

        <div className="space-y-4">
          {ACHIEVEMENTS.map((achievement) => (
            <div
              key={achievement}
              className="flex gap-4 p-4"
              style={{ border: "1px solid var(--color-rule)" }}
            >
              <span
                className="text-sm"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                →
              </span>
              <p className="text-sm leading-relaxed" style={{ color: "var(--color-ink-muted)" }}>
                {achievement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  const inputStyle = {
    background: "transparent",
    border: "none",
    borderBottom: "1px solid var(--color-rule)",
    color: "var(--color-ink)",
    fontFamily: "var(--font-body)",
    fontSize: "0.9rem",
    outline: "none",
    width: "100%",
    padding: "10px 0",
    transition: "border-color 0.2s",
  };

  return (
    <section id="contact" className="px-6 md:px-10 py-24 md:py-32 max-w-6xl mx-auto">
      <SectionLabel num="04" title="Contact" />

      <div className="grid md:grid-cols-12 gap-12 md:gap-20">
        <div className="md:col-span-5">
          <h2
            className="text-4xl md:text-5xl font-light leading-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let's build
            <br />
            <em>something</em>
            <br />
            together.
          </h2>
          <p className="text-sm leading-relaxed mb-10" style={{ color: "var(--color-ink-muted)" }}>
            Open to frontend engineering opportunities, product-focused React work,
            and collaborations that value scalable UI architecture and clean implementation.
          </p>

          <div className="space-y-3">
            {[
              { label: "Email", val: "naveengautham97@gmail.com" },
              { label: "Phone", val: "+91 7338982355" },
              { label: "LinkedIn", val: "linkedin.com/in/naveenudayakumar-051b32184" },
              { label: "GitHub", val: "github.com/naveengautham/ArtificialIntelligent" },
              { label: "Portfolio / Other", val: "" },
            ].map(({ label, val }) => (
              <div key={label} className="flex justify-between py-3" style={{ borderBottom: "1px solid var(--color-rule)" }}>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}>
                  {label}
                </span>
                <span className="text-xs" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink)" }}>
                  {val}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          {sent ? (
            <div
              className="h-full flex flex-col items-start justify-center py-12"
              style={{ borderLeft: "1px solid var(--color-rule)", paddingLeft: "2rem" }}
              role="status"
            >
              <span
                className="text-xs mb-4"
                style={{ fontFamily: "var(--font-mono)", color: "var(--color-accent)" }}
              >
                — Message sent
              </span>
              <p
                className="text-3xl font-light"
                style={{ fontFamily: "var(--font-display)" }}
              >
                Thank you, {form.name || "friend"}.
                <br />
                <em>I'll be in touch.</em>
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-8">
              <div>
                <label htmlFor="contact-name" className="block text-xs mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}>
                  Name
                </label>
                <input
                  id="contact-name"
                  style={inputStyle}
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--color-accent)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--color-rule)")}
                  placeholder="Your name"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-xs mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}>
                  Email
                </label>
                <input
                  id="contact-email"
                  style={inputStyle}
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--color-accent)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--color-rule)")}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-xs mb-2" style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  style={{ ...inputStyle, resize: "none", minHeight: "120px" }}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  onFocus={(e) => (e.target.style.borderBottomColor = "var(--color-accent)")}
                  onBlur={(e) => (e.target.style.borderBottomColor = "var(--color-rule)")}
                  placeholder="Tell me about your project…"
                  required
                />
              </div>
              <button
                type="submit"
                className="self-start px-6 py-3 text-xs tracking-widest uppercase transition-all duration-200"
                style={{
                  border: "1px solid var(--color-accent)",
                  color: "var(--color-accent)",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.15em",
                  background: "transparent",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "var(--color-accent)";
                  e.currentTarget.style.color = "var(--color-ground)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "var(--color-accent)";
                }}
              >
                Send Message →
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer
      className="px-6 md:px-10 py-8 max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4"
      style={{ borderTop: "1px solid var(--color-rule)" }}
    >
      <span
        className="text-xs"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-ink-muted)" }}
      >
        © 2025 Naveen Udayakumar. All rights reserved.
      </span>
      <span
        className="text-xs"
        style={{ fontFamily: "var(--font-mono)", color: "var(--color-rule)" }}
      >
        Designed &amp; built by hand.
      </span>
    </footer>
  );
}

export default function App() {
  return (
    <div style={{ background: "var(--color-ground)", minHeight: "100vh" }}>
      <Nav />
      <main>
        <Hero />
        <About />
        <Work />
        <Skills />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
