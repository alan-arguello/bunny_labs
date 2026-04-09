"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type NavLink = {
  label: string;
  href: string;
};

type StatKind = "avatars" | "spark" | "briefcase" | "lightning";

type StatItem = {
  value: string;
  label: string;
  detail: string;
  kind: StatKind;
};

type Industry = {
  label: string;
  color: string;
  muted?: boolean;
};

type BulletItem = {
  text: string;
};

type TeamCard = {
  quote: string;
  name: string;
  image: string;
  alt: string;
};

const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "Comparison", href: "#comparison" },
];

const professions = [
  "Mathematicians",
  "Physicist",
  "Computer Scientist",
  "Doctors",
  "Voice Actors",
  "Economists",
  "Robotic Engineers",
];

const stats: StatItem[] = [
  {
    value: "3 million+",
    label: "Professionals in our Network",
    detail: "Professionals in our Network",
    kind: "avatars",
  },
  {
    value: "4M+",
    label: "Tasks Completed",
    detail: "Tasks Completed",
    kind: "spark",
  },
  {
    value: "50K+",
    label: "Projects Managed",
    detail: "Projects Managed",
    kind: "briefcase",
  },
  {
    value: "20 years",
    label: "Building Scalable HITL Systems",
    detail: "Building Scalable HITL Systems",
    kind: "lightning",
  },
];

const checklist: BulletItem[] = [
  { text: "High-Fidelity Labeling & RLHF" },
  { text: "Expert Data Collection" },
  { text: "Red Teaming & Evals" },
  { text: "Audio & Voice Curation" },
];

const industries: Industry[] = [
  { label: "Marketing", color: "#e5f3e0", muted: true },
  { label: "Robotics", color: "#ff776a" },
  { label: "Logistics", color: "#6170ff" },
  { label: "Healthcare:", color: "#ffc41e" },
  { label: "Finance", color: "#8751ff" },
  { label: "Retail/eCommerce", color: "#63d07f" },
  { label: "Manufacturing", color: "#d450ff" },
];

const otherPlatformItems: BulletItem[] = [
  { text: '"Cold-Start" Sourcing' },
  { text: "Unproven Quality Workflows" },
  { text: "Newly-Built Recruiting Tools" },
  { text: "Ad-Hoc Vetted Talent" },
];

const bunnyLabsItems: BulletItem[] = [
  { text: "Torre.ai's 3M+ User Network" },
  { text: "Bunny Studio's HITL System" },
  { text: "Automated End-to-End Recruiting" },
  { text: "A Private, Existing AI Community" },
];

const teamCards: TeamCard[] = [
  {
    quote:
      "CEO of Bunny Studio (trusted by 50,000+ clients) and co-founder of Voice123, which she led to a successful exit to Backstage in 2021.",
    name: "Tania Zapata",
    image: "/assets/team-tania.png",
    alt: "Tania Zapata",
  },
  {
    quote:
      "Founder & CEO of Torre.ai (backed by SpaceX, TikTok, & Amazon execs) and a 'Shark' on Shark Tank Mexico & Colombia.",
    name: "Alexander Torrenegra",
    image: "/assets/team-alexander.png",
    alt: "Alexander Torrenegra",
  },
];

const contactHref = "mailto:hello@bunnylabs.ai";

const contactHighlights: BulletItem[] = [
  { text: "Frontier-model data bottlenecks" },
  { text: "Expert networks, evals, and RL workflows" },
  { text: "Fast response for qualified inbound requests" },
];

function SparkIcon() {
  return (
    <svg
      aria-hidden="true"
      className="orb-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 2.8 14.5 6l4-.2-.2 4 3.2 2.2-3.2 2.2.2 4-4-.2L12 21.2 9.5 18l-4 .2.2-4L2.5 12l3.2-2.2-.2-4 4 .2L12 2.8Z" />
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg
      aria-hidden="true"
      className="orb-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M8 7.5V6a1.8 1.8 0 0 1 1.8-1.8h4.4A1.8 1.8 0 0 1 16 6v1.5" />
      <path d="M4.5 8.5h15a1.5 1.5 0 0 1 1.5 1.5v8.5A1.5 1.5 0 0 1 19.5 20h-15A1.5 1.5 0 0 1 3 18.5V10A1.5 1.5 0 0 1 4.5 8.5Z" />
      <path d="M3.5 12.5h17" />
    </svg>
  );
}

function LightningIcon() {
  return (
    <svg
      aria-hidden="true"
      className="orb-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M13.7 2.5 6.8 13h4.8l-1.3 8.5 6.9-10.5h-4.8l1.3-8.5Z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      className="check-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6.8 12.6 3.1 3.2 7.3-8" />
    </svg>
  );
}

function MaskIcon() {
  return (
    <svg
      aria-hidden="true"
      className="mask-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5.3 6.3c4.6 1.6 8.8 1.6 13.4 0V12c0 5-3.2 8-6.7 9.3C8.5 20 5.3 17 5.3 12V6.3Z" />
      <path d="M9.1 11.1c.5 0 .9-.4.9-.9s-.4-.9-.9-.9-.9.4-.9.9.4.9.9.9Z" />
      <path d="M14.9 11.1c.5 0 .9-.4.9-.9s-.4-.9-.9-.9-.9.4-.9.9.4.9.9.9Z" />
      <path d="M9 14.8c1.7 1.1 4.3 1.1 6 0" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg
      aria-hidden="true"
      className="linkedin-svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M7.4 9.6v7" />
      <path d="M11 16.6v-4c0-1.5 1-3 2.9-3 1.8 0 2.6 1.3 2.6 3.4v3.6" />
      <path d="M7.4 6.9c0 .4-.3.8-.8.8a.8.8 0 1 1 0-1.6c.5 0 .8.4.8.8Z" />
      <rect x="3.3" y="3.3" width="17.4" height="17.4" rx="2.8" />
    </svg>
  );
}

function BurstIcon() {
  return (
    <svg
      aria-hidden="true"
      className="burst-svg"
      viewBox="0 0 40 40"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M8 18 2.5 15.5" />
      <path d="M8.5 22.5 3.5 25.5" />
      <path d="M12 12 10.5 5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-svg"
      viewBox="0 0 128 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <linearGradient
          id="arrowGradient"
          x1="8"
          y1="8"
          x2="112"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="#ff6136" />
          <stop offset="0.38" stopColor="#ff8a2e" />
          <stop offset="0.72" stopColor="#8c47ff" />
          <stop offset="1" stopColor="#d82cff" />
        </linearGradient>
      </defs>
      <path
        d="M12 46c6-24 26-34 48-30 16 3 31 14 52 31"
        stroke="url(#arrowGradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="m93 29 19 18-28-4"
        stroke="url(#arrowGradient)"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

function OrbIcon({ kind }: { kind: Exclude<StatKind, "avatars"> }) {
  return (
    <span className="orb-shell" aria-hidden="true">
      <span className="orb-inner">
        {kind === "spark" && <SparkIcon />}
        {kind === "briefcase" && <BriefcaseIcon />}
        {kind === "lightning" && <LightningIcon />}
      </span>
    </span>
  );
}

export default function Home() {
  const [activeProfession, setActiveProfession] = useState(2);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setActiveProfession((current) => (current + 1) % professions.length);
    }, 2600);

    return () => window.clearInterval(intervalId);
  }, []);

  const visibleProfessions = Array.from({ length: 5 }, (_, index) => {
    const normalizedIndex =
      (activeProfession - 2 + index + professions.length) % professions.length;

    return professions[normalizedIndex];
  });

  return (
    <main className="landing-page">
      <section className="hero" id="home">
        <div className="hero-stripes" aria-hidden="true" />
        <div className="hero-noise" aria-hidden="true" />
        <div className="container hero-shell">
          <div className="hero-top">
            <a className="brand-link" href="#home" aria-label="BunnyLabs home">
              <Image
                src="/assets/bunnylabs-logo.svg"
                alt="BunnyLabs by BunnyInc."
                width={237}
                height={61}
                priority
              />
            </a>

            <nav aria-label="Primary navigation" className="hero-nav">
              {navLinks.map((link) => (
                <a key={link.label} className="nav-link" href={link.href}>
                  {link.label}
                </a>
              ))}
            </nav>

            <a className="button button--header" href="#contact">
              Contact Us
            </a>
          </div>

          <div className="hero-body">
            <p className="pill hero-pill">
              <strong>3 million+</strong>
              <span> experts in our network</span>
            </p>

            <h1 className="hero-title">
              Your Models Need Experts.
              <br />
              We Deliver Them.
            </h1>

            <p className="hero-copy">
              Expert-driven Data Collection, Evals, and RL Environments for
              Large Language Models, Large World Models, robotics, and
              autonomous driving challenges.
            </p>

            <a className="button button--primary" href="#contact">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section className="section experts">
        <div className="container">
          <div className="experts-layout">
            <div className="experts-title-panel">
              <BurstIcon />
              <h2 className="section-title experts-title">Access Any Expert</h2>
              <div className="experts-arrow" aria-hidden="true">
                <ArrowIcon />
              </div>
            </div>

            <div className="experts-word-stack" aria-live="polite">
              {visibleProfessions.map((profession, index) => {
                const distance = Math.abs(index - 2);
                const classNames = [
                  "experts-word",
                  distance === 0 ? "is-active" : "",
                  distance === 1 ? "is-near" : "",
                ]
                  .filter(Boolean)
                  .join(" ");

                return (
                  <div
                    key={`${profession}-${index}-${activeProfession}`}
                    className={classNames}
                  >
                    {profession}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="stats-track">
            <div className="stats-grid">
              {stats.map((stat) => (
                <article key={stat.value} className="stat-card">
                  <div className="stat-visual">
                    {stat.kind === "avatars" ? (
                      <Image
                        src="/assets/expert-avatars-strip.png"
                        alt=""
                        aria-hidden="true"
                        width={112}
                        height={34}
                      />
                    ) : (
                      <OrbIcon kind={stat.kind} />
                    )}
                  </div>

                  <h3 className="stat-value">{stat.value}</h3>
                  <p className="stat-label">{stat.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section capability">
        <div className="container capability-grid">
          <div className="data-card-frame">
            <Image
              src="/assets/data-card.png"
              alt="Lidar task card showing a mapped autonomous driving scene and assigned reviewers."
              width={534}
              height={461}
              sizes="(max-width: 1023px) 100vw, 534px"
            />
          </div>

          <div className="capability-copy">
            <p className="pill eyebrow">Human-in-the-loop Experts</p>
            <h2 className="section-title capability-title">
              Data Collection, Labeling, Evals and RL Environments
            </h2>

            <p className="section-copy capability-description">
              We provide the full-stack, expert-driven data pipeline to help you
              solve the most complex alignment and capability challenges.
            </p>

            <ul className="check-list">
              {checklist.map((item) => (
                <li key={item.text} className="check-item">
                  <span className="check-icon">
                    <CheckIcon />
                  </span>
                  <span>{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container industries-block">
          <div className="center-divider">
            <span className="pill eyebrow eyebrow--accent">
              We work across all industries
            </span>
          </div>

          <div className="industry-chip-row">
            {industries.map((industry) => (
              <span
                key={industry.label}
                className={`industry-chip${industry.muted ? " is-muted" : ""}`}
              >
                <span
                  className="industry-dot"
                  style={{ backgroundColor: industry.color }}
                  aria-hidden="true"
                />
                {industry.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="section comparison" id="comparison">
        <div className="section-rail" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <div className="container comparison-shell">
          <p className="pill eyebrow">Comparison</p>
          <h2 className="section-title comparison-title">What Sets Us Apart</h2>
          <p className="section-copy comparison-copy">
            We didn&apos;t build our technology for the AI boom. We perfected it
            for over 20 years.
          </p>

          <div className="comparison-grid">
            <article className="comparison-card comparison-card--muted">
              <div className="comparison-card-head">
                <h3>OTHER PLATFORMS</h3>
              </div>
              <ul className="comparison-list comparison-list--muted">
                {otherPlatformItems.map((item) => (
                  <li key={item.text} className="comparison-list-item">
                    <span className="comparison-icon comparison-icon--muted">
                      <MaskIcon />
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </article>

            <div className="comparison-vs">V/S</div>

            <article className="gradient-frame comparison-card comparison-card--accent">
              <div className="gradient-frame__inner">
                <div className="comparison-card-head comparison-card-head--brand">
                  <Image
                    src="/assets/bunnylabs-logo.svg"
                    alt="BunnyLabs by BunnyInc."
                    width={237}
                    height={61}
                  />
                </div>
                <ul className="comparison-list">
                  {bunnyLabsItems.map((item) => (
                    <li key={item.text} className="comparison-list-item">
                      <span className="check-icon comparison-icon">
                        <CheckIcon />
                      </span>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section team">
        <div className="container team-shell">
          <p className="pill eyebrow">Team</p>
          <h2 className="section-title team-title">
            We Already Built What
            <br />
            Others Are Trying To
          </h2>

          <div className="team-grid">
            {teamCards.map((member) => (
              <article key={member.name} className="team-card">
                <p className="team-quote">{member.quote}</p>

                <div className="team-meta">
                  <div className="team-person">
                    <Image
                      src={member.image}
                      alt={member.alt}
                      width={52}
                      height={52}
                      className="team-avatar"
                    />
                    <span className="team-name">{member.name}</span>
                  </div>

                  <button
                    className="linkedin-button"
                    type="button"
                    aria-label={`${member.name} LinkedIn`}
                  >
                    <LinkedinIcon />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <p className="pill eyebrow">Contact</p>
            <h2 className="section-title contact-title">
              Solve Your Data
              <br />
              Bottleneck
            </h2>
            <p className="section-copy contact-description">
              Your frontier model is waiting. Tell us about your data challenge,
              and we will be in touch.
            </p>
          </div>

          <div className="gradient-frame contact-cta-shell">
            <div className="gradient-frame__inner contact-cta-panel">
              <p className="contact-cta-kicker">Start the conversation</p>
              <h3 className="contact-cta-title">
                Tell us what your model needs.
              </h3>
              <p className="contact-cta-copy">
                Share the challenge, scope, or workflow you need help with and
                we can take it from there.
              </p>

              <ul className="contact-cta-list">
                {contactHighlights.map((item) => (
                  <li key={item.text} className="contact-cta-item">
                    <span className="check-icon">
                      <CheckIcon />
                    </span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>

              <a
                className="button button--primary contact-submit"
                href={contactHref}
              >
                Email BunnyLabs
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <Image
            src="/assets/bunnylabs-logo.svg"
            alt="BunnyLabs by BunnyInc."
            width={237}
            height={61}
          />
          <p className="footer-tagline">
            Your Models Need Experts. We Deliver Them.
          </p>
          <p className="footer-copy">© 2025 Bunny Labs. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
