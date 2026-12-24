"use client";

import {
  ArrowUpRight,
  Code2,
  Download,
  Github,
  Linkedin,
  Mail,
  Radar,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { IconType } from "react-icons";
import {
  SiPython,
  SiOpenjdk,
  SiCplusplus,
  SiTypescript,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiOwasp,
  SiBurpsuite,
  SiWireshark,
  SiLinux,
  SiSupabase,
  SiFirebase,
  SiMetasploit,
} from "react-icons/si";
import { achievements, projects, skillNodes } from "@/lib/portfolio-data";

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
const github = "https://github.com/AdolfBharath";
const linkedin = "https://www.linkedin.com/in/bharathmurugan247";
const email = "bharath0663781@gmail.com";

const portraitHero = `${base}/images/bharath_pixar_portrait_1.png`;
const portraitIntro = `${base}/images/bharath_pixar_portrait_3.png`;
const portraitContact = `${base}/images/bharath_pixar_portrait_2.png`;

const toolLogos: Record<string, { icon: IconType; color: string }> = {
  Python: { icon: SiPython, color: "#7fc9f0" },
  Java: { icon: SiOpenjdk, color: "#ffb08f" },
  "C++": { icon: SiCplusplus, color: "#9cc8ff" },
  TypeScript: { icon: SiTypescript, color: "#9cc8ff" },
  JavaScript: { icon: SiJavascript, color: "#f7df1e" },
  React: { icon: SiReact, color: "#61dafb" },
  "Next.js": { icon: SiNextdotjs, color: "#ede5d1" },
  "Node.js": { icon: SiNodedotjs, color: "#9fe08a" },
  OWASP: { icon: SiOwasp, color: "#ede5d1" },
  "Burp Suite": { icon: SiBurpsuite, color: "#ffb08f" },
  Wireshark: { icon: SiWireshark, color: "#9fd3f5" },
  Linux: { icon: SiLinux, color: "#f6d661" },
  Supabase: { icon: SiSupabase, color: "#6ee7ae" },
  Firebase: { icon: SiFirebase, color: "#ffd54d" },
  Metasploit: { icon: SiMetasploit, color: "#9cc8ff" },
};

const filters = ["All work", "Security", "Development"] as const;
const securityProjects = new Set([
  "Insider Threat Detection",
  "MongoBleed Lab",
  "DeepFake Detection",
  "Linux Luminarium",
]);

const contents = [
  { num: "01", label: "Introduction", href: "#introduction" },
  { num: "02", label: "Projects", href: "#projects" },
  { num: "03", label: "Experience", href: "#experience" },
  { num: "04", label: "Skills", href: "#skills" },
  { num: "05", label: "Contact", href: "#contact" },
];

export default function PortfolioExperience() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All work");
  const visibleProjects = projects.filter(
    (project) =>
      filter === "All work" ||
      (filter === "Security"
        ? securityProjects.has(project.title)
        : !securityProjects.has(project.title)),
  );

  // Scroll-reveal transition effects (class added by JS only, so content
  // stays visible if scripts fail; re-runs when the project filter changes).
  useEffect(() => {
    const targets = document.querySelectorAll(
      ".hero-split, .hero-foot, .intro-grid, .contents-title, .contents-row, .section-head, .filters, .project-card, .all-code, .exp-card, .exp-list, .skill-group, .contact-grid",
    );
    targets.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [filter]);

  return (
    <main id="home">
      <a href="#projects" className="skip-link">
        Skip to projects
      </a>

      {/* ── Cover slide ─────────────────────────────────────────── */}
      <section className="slide hero" aria-label="Cover">
        <header className="topbar">
          <a className="topbar-brand" href="#home" aria-label="Bharath Murugan home">
            BM<span>.</span>
          </a>
          <nav aria-label="Main navigation">
            {contents.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="topbar-resume" href={`${base}/resume.pdf`} download>
            Resume <Download size={14} />
          </a>
        </header>

        <div className="wrap">
          <div className="hero-split">
            <div>
              <h1 className="display hero-word">Port</h1>
              <p className="hero-role">Cyber Security</p>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="hero-figure" src={portraitHero} alt="Bharath Murugan, cyber security engineer and full-stack developer" />
            <div>
              <p className="display hero-word right" aria-hidden="true">
                Folio
              </p>
              <p className="hero-role right">Product Engineer · Jenovate</p>
            </div>
          </div>

          <div className="hero-foot">
            <div>
              <p className="hero-name">Bharath Murugan</p>
              <p className="hero-tag">
                Product Engineer at Jenovate, building secure and useful web
                products end-to-end — from idea to release.
              </p>
            </div>
            <div className="hero-actions">
              <a className="btn btn-cream" href="#projects">
                View projects <ArrowUpRight size={18} />
              </a>
              <a className="btn btn-ghost" href={`${base}/resume.pdf`} download>
                Resume <Download size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── Introduction slide ──────────────────────────────────── */}
      <section id="introduction" className="slide slide--alt">
        <span className="slide-num">01 / 05</span>
        <div className="wrap">
          <div className="intro-grid">
            <figure className="intro-photo">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portraitIntro} alt="Bharath Murugan sitting on stone steps" />
              <figcaption>Hello, I&apos;m Bharath</figcaption>
            </figure>
            <div>
              <span className="eyebrow">01 — Introduction</span>
              <h2 className="display intro-title">Introduction</h2>
              <div className="intro-copy">
                <p className="lead">
                  I&apos;m Bharath, a Product Engineer at Jenovate and a
                  Computer Science student specializing in Cyber Security at
                  Sri Shakthi Institute of Engineering and Technology. I build
                  products end-to-end and enjoy connecting development with
                  security — exploring vulnerabilities in labs and solving
                  challenges with a team.
                </p>
                <p className="lead">
                  My projects span full-stack development, security analytics,
                  AI, and automation — from a live learning management platform
                  to threat detection and OCR tools. Away from the code
                  you&apos;ll find me in CTFs, hackathons, and college events.
                </p>
              </div>
              <dl className="intro-details">
                <div>
                  <dt>Currently</dt>
                  <dd>Product Engineer (Full-Time) · Jenovate</dd>
                </div>
                <div>
                  <dt>Education</dt>
                  <dd>
                    B.E. Computer Science / Cyber Security, Sri Shakthi Institute
                    of Engineering and Technology · 2023–2027 · CGPA 7.17
                  </dd>
                </div>
                <div>
                  <dt>Focus</dt>
                  <dd>
                    <ul className="focus-list">
                      <li>
                        <ShieldCheck size={16} aria-hidden="true" />
                        Building secure products, end to end
                      </li>
                      <li>
                        <Code2 size={16} aria-hidden="true" />
                        Shipping real features at Jenovate
                      </li>
                      <li>
                        <Radar size={16} aria-hidden="true" />
                        CTFs, hackathons &amp; constant learning
                      </li>
                    </ul>
                  </dd>
                </div>
                <div>
                  <dt>Certified in</dt>
                  <dd>
                    Full stack development · Networking · Cyber Security
                    fundamentals
                  </dd>
                </div>
              </dl>
              <div className="intro-socials">
                <a href={github} aria-label="Bharath on GitHub">
                  <Github size={19} />
                </a>
                <a href={linkedin} aria-label="Bharath on LinkedIn">
                  <Linkedin size={19} />
                </a>
                <a href={`mailto:${email}`} aria-label="Email Bharath">
                  <Mail size={19} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Contents slide ──────────────────────────────────────── */}
      <section id="contents" className="slide contents-slide">
        <span className="slide-num">Contents</span>
        <div className="wrap">
          <h2 className="display contents-title">Content</h2>
          <nav className="contents-row" aria-label="Contents">
            {contents.map((item) => (
              <a key={item.num} href={item.href}>
                <span className="contents-num">{item.num}</span>
                <span className="contents-label">{item.label}</span>
              </a>
            ))}
          </nav>
        </div>
      </section>

      {/* ── Projects slide ──────────────────────────────────────── */}
      <section id="projects" className="slide slide--alt">
        <span className="slide-num">02 / 05</span>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">02 — Field work</span>
              <h2 className="display section-title">Projects</h2>
            </div>
            <p className="lead">
              Experiments, practical tools, and projects that turn curiosity
              into working code — less talk, more building.
            </p>
          </div>
          <div className="filters" role="group" aria-label="Filter projects">
            {filters.map((item) => (
              <button
                key={item}
                aria-pressed={item === filter}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-grid">
            {visibleProjects.map((project) => {
              const Icon = project.icon;
              const index = projects.indexOf(project);
              return (
                <article className="project-card" key={project.title}>
                  <div className={`project-art art-${(index % 4) + 1}`}>
                    <Icon size={52} strokeWidth={1} />
                    <span>{project.tag}</span>
                    <b>{String(index + 1).padStart(2, "0")}</b>
                  </div>
                  <div className="project-body">
                    <h3>{project.title}</h3>
                    <p>{project.features.join(". ")}.</p>
                    <div className="chips">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      <a href={project.href}>
                        View source <ArrowUpRight size={15} />
                      </a>
                      {project.liveHref && (
                        <a href={project.liveHref}>
                          Live site <ArrowUpRight size={15} />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          <a className="all-code" href={github}>
            More from my GitHub <ArrowUpRight size={17} />
          </a>
        </div>
      </section>

      {/* ── Experience slide ────────────────────────────────────── */}
      <section id="experience" className="slide">
        <span className="slide-num">03 / 05</span>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">03 — Out in the real world</span>
              <h2 className="display section-title">Experience</h2>
            </div>
            <p className="lead">
              Learning, building, shipping — including the moments beyond the
              keyboard.
            </p>
          </div>
          <div className="exp-grid">
            <div className="exp-card">
              <span className="role">Product Engineer · Full-Time</span>
              <h3>Jenovate</h3>
              <p>
                Building and shipping product features end-to-end — frontend,
                backend, and security — for a live learning platform.
              </p>
              <ul>
                <li>Own features from idea through release and iteration.</li>
                <li>Built learning workflows, auth, and dashboards.</li>
                <li>Run security reviews across frontend and backend.</li>
              </ul>
              <a className="btn btn-cream" href="https://jenovate.in">
                Visit Jenovate <ArrowUpRight size={17} />
              </a>
            </div>
            <ol className="exp-list">
              {achievements.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ── Skills slide ────────────────────────────────────────── */}
      <section id="skills" className="slide slide--alt">
        <span className="slide-num">04 / 05</span>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="eyebrow">04 — The utility belt</span>
              <h2 className="display section-title">Skills</h2>
            </div>
            <p className="lead">
              Tools of the trade — what I build with, what I defend with, and
              how I ship and explore.
            </p>
          </div>
          <div className="skills-grid">
            {[
              {
                title: "Build",
                icon: Code2,
                groups: ["Programming", "Frontend", "Backend"],
              },
              {
                title: "Defend",
                icon: ShieldCheck,
                groups: ["Cyber Security", "Networking"],
              },
              {
                title: "Deploy & Explore",
                icon: Radar,
                groups: ["Cloud", "Tools"],
              },
            ].map((group) => (
              <div className="skill-group" key={group.title}>
                <group.icon size={24} strokeWidth={1.4} />
                <h3>{group.title}</h3>
                <div className="skill-list">
                  {skillNodes
                    .filter((skill) => group.groups.includes(skill.group))
                    .map((skill) => {
                      const logo = toolLogos[skill.label];
                      const Logo = logo?.icon ?? Radar;
                      return (
                        <span key={skill.label}>
                          <Logo
                            size={17}
                            color={logo?.color ?? "#ede5d1"}
                            aria-hidden="true"
                          />
                          {skill.label}
                        </span>
                      );
                    })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact slide ───────────────────────────────────────── */}
      <section id="contact" className="slide">
        <span className="slide-num">05 / 05</span>
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <span className="eyebrow">05 — The next chapter</span>
              <h2 className="display contact-title">
                Let&apos;s build
                <br />
                <span>something secure</span>
              </h2>
              <p className="lead contact-copy">
                Got a project, an opportunity, or a good security challenge?
                Let&apos;s talk.
              </p>
              <div className="contact-actions">
                <a className="btn btn-cream" href={`mailto:${email}`}>
                  <Mail size={17} /> Email me
                </a>
                <a className="btn btn-ghost" href={github}>
                  <Github size={17} /> GitHub
                </a>
                <a className="btn btn-ghost" href={linkedin}>
                  <Linkedin size={17} /> LinkedIn
                </a>
              </div>
              <a className="contact-email" href={`mailto:${email}`}>
                {email}
              </a>
            </div>
            <div className="contact-figure">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={portraitContact} alt="Bharath Murugan smiling in a garden" />
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="footer-name" href="#home">
          Bharath Murugan<span>.</span>
        </a>
        <span>&copy; 2026 · Built with curiosity.</span>
        <div>
          <a href={github} aria-label="Bharath on GitHub">
            <Github size={20} />
          </a>
          <a href={linkedin} aria-label="Bharath on LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href={`mailto:${email}`} aria-label="Email Bharath">
            <Mail size={20} />
          </a>
          <a href="#home" aria-label="Back to top">
            <ArrowUpRight size={20} />
          </a>
        </div>
      </footer>
    </main>
  );
}
