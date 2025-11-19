"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { SolarSystemScene } from "@/components/SolarSystemScene";
import { projects } from "@/data/projects";

const containerBlur =
  "glass border border-slate-500/10 shadow-[0_0_35px_rgba(45,105,255,0.12)] rounded-3xl";

const heroStats = [
  { label: "Flight Hours", value: "18k+", detail: "Real-time WebGL render cycles" },
  { label: "Deep Space Missions", value: "47", detail: "Successfully deployed experiences" },
  { label: "Latency Budget", value: "32ms", detail: "Average interactive response time" },
];

const specialties = [
  "Real-time 3D scene architecture",
  "Procedural animation systems",
  "Immersive storytelling & UX writing",
  "Cinematic motion design pipelines",
  "High-performance React/Next.js apps",
  "Mission-grade design systems",
];

const timeline = [
  {
    year: "2024",
    role: "Solar System Experience Lead · Orbital Nexus",
    summary:
      "Architected volumetric mission orchestration UI powering orbital cargo deployments and live telemetry visualizations.",
  },
  {
    year: "2023",
    role: "Senior Creative Engineer · Luminous Labs",
    summary:
      "Directed multi-sensory brand experiences with React Three Fiber, evolving static sites into cinematic microverses.",
  },
  {
    year: "2021",
    role: "Lead Frontend Engineer · Nova Collective",
    summary:
      "Scaled a federated Next.js platform to serve millions, pioneering asynchronous streaming UX patterns.",
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen w-full overflow-hidden text-slate-100">
      <SolarSystemScene />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/0 via-slate-950/40 to-slate-950/90" />
      <header className="relative z-20 flex w-full justify-center px-6 pt-8">
        <nav className={`${containerBlur} flex w-full max-w-6xl items-center justify-between px-8 py-5`}>
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500/70 to-indigo-500/60 shadow-[0_0_30px_rgba(79,134,255,0.45)]" />
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-slate-300/80">SolarSystemWebArchitect-X</p>
              <p className="font-display text-lg tracking-[0.18em] text-slate-100">
                Orbital Experience Studio
              </p>
            </div>
          </div>
          <div className="hidden items-center gap-7 text-sm uppercase tracking-[0.35em] text-slate-300/70 lg:flex">
            <Link href="#work" className="transition-colors hover:text-slate-100">
              Missions
            </Link>
            <Link href="#capabilities" className="transition-colors hover:text-slate-100">
              Capabilities
            </Link>
            <Link href="#contact" className="transition-colors hover:text-slate-100">
              Uplink
            </Link>
          </div>
          <Link
            href="#contact"
            className="relative overflow-hidden rounded-full border border-cyan-400/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.4em] text-cyan-200/90 transition hover:border-cyan-300 hover:text-cyan-100"
          >
            Engage
          </Link>
        </nav>
      </header>

      <main className="relative z-10 mx-auto mt-20 flex w-full max-w-6xl flex-col gap-24 px-6 pb-32">
        <section className={`${containerBlur} relative overflow-hidden px-10 pb-16 pt-14`}>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col gap-12 lg:flex-row lg:items-center"
          >
            <div className="max-w-xl space-y-6">
              <motion.span
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.9 }}
                className="inline-flex items-center gap-3 rounded-full border border-cyan-400/30 bg-slate-900/40 px-4 py-2 text-[10px] uppercase tracking-[0.55em] text-cyan-200/80"
              >
                Stellar Portfolio Transmission
              </motion.span>
              <h1 className="font-display text-4xl leading-tight tracking-[0.2em] text-slate-100 sm:text-5xl lg:text-6xl">
                Crafting immersive solar system experiences for brave brands.
              </h1>
              <p className="text-base leading-relaxed text-slate-300/80 sm:text-lg">
                I design and direct 3D web universes that feel cinematic, tangible, and alive.
                From mission control dashboards to immersive product launches, every experience
                orbits storytelling, haptic motion, and uncompromising performance.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="#work"
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 text-xs font-semibold uppercase tracking-[0.45em] text-slate-50 transition"
                >
                  <span className="relative z-10">View Missions</span>
                  <div className="absolute inset-0 translate-x-[-100%] bg-white/30 transition-all duration-500 group-hover:translate-x-[0%]" />
                </Link>
                <Link
                  href="#contact"
                  className="rounded-full border border-slate-300/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.45em] text-slate-200/80 transition hover:border-cyan-300/60 hover:text-cyan-100"
                >
                  Initiate Uplink
                </Link>
              </div>
            </div>
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3">
              {heroStats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 + index * 0.1, duration: 0.7 }}
                  className="flex flex-col justify-between rounded-2xl border border-indigo-400/10 bg-slate-900/40 p-6"
                >
                  <p className="text-xs uppercase tracking-[0.45em] text-slate-400/80">
                    {stat.label}
                  </p>
                  <p className="font-display text-3xl tracking-[0.15em] text-cyan-200 sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="text-xs text-slate-400/80">{stat.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
          <div className="pointer-events-none absolute -right-24 -top-32 h-72 w-72 rounded-full bg-cyan-500/20 blur-[80px]" />
        </section>

        <section id="work" className="space-y-8">
          <div className="orbital-divider flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
              Mission Archive
            </p>
            <h2 className="font-display text-3xl tracking-[0.18em] text-slate-100 sm:text-4xl">
              Deployed cosmic experiences
            </h2>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-300/80">
              Each mission pairs scientific fidelity with emotional resonance. I prototype in Three.js,
              choreograph motion with GSAP, and calibrate for sub-50ms interactions so the universe feels responsive and real.
            </p>
          </div>
          <div className="grid gap-8 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.12, duration: 0.7 }}
                className={`${containerBlur} group relative overflow-hidden px-8 py-9`}
              >
                <div className="absolute -right-20 top-0 h-56 w-56 rounded-full bg-cyan-400/10 blur-[90px] transition group-hover:bg-cyan-400/20" />
                <p className="text-xs uppercase tracking-[0.5em] text-slate-400/80">
                  {project.year}
                </p>
                <h3 className="mt-4 font-display text-2xl tracking-[0.2em] text-slate-100">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
                  {project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2 text-[11px] uppercase tracking-[0.4em] text-slate-400/70">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-500/30 px-3 py-1"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <Link
                  href={project.link}
                  target="_blank"
                  className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.45em] text-cyan-200 transition hover:text-cyan-100"
                >
                  View Deployment
                  <span aria-hidden className="text-cyan-200/70">
                    ↗
                  </span>
                </Link>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="capabilities" className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className={`${containerBlur} relative overflow-hidden px-10 py-12`}
          >
            <div className="absolute -left-20 top-24 h-64 w-64 rounded-full bg-indigo-500/10 blur-[100px]" />
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
              Capabilities
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-[0.2em] text-slate-100">
              Astral disciplines & techniques
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300/80">
              I fuse cinematic direction with engineering rigor. Every project begins with system diagrams,
              data-driven storyboards, and shader explorations. From there we orchestrate
              world-class interactions that scale across devices without sacrificing spectacle.
            </p>
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {specialties.map((item) => (
                <div key={item} className="rounded-2xl border border-slate-400/10 bg-slate-900/40 px-5 py-4 text-sm text-slate-200/80">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8 }}
            className={`${containerBlur} relative overflow-hidden px-10 py-12`}
          >
            <div className="absolute -right-10 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-[70px]" />
            <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
              Mission Log
            </p>
            <h2 className="mt-4 font-display text-3xl tracking-[0.2em] text-slate-100">
              Trajectory highlights
            </h2>
            <div className="mt-8 space-y-7">
              {timeline.map((entry) => (
                <div key={entry.year} className="border-l border-cyan-300/30 pl-6">
                  <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
                    {entry.year}
                  </p>
                  <p className="mt-3 text-sm font-semibold tracking-[0.18em] text-slate-100">
                    {entry.role}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-300/80">
                    {entry.summary}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.8 }}
          className={`${containerBlur} relative overflow-hidden px-10 py-14`}
        >
          <div className="absolute -bottom-16 right-0 h-64 w-64 rounded-full bg-indigo-500/10 blur-[80px]" />
          <p className="text-xs uppercase tracking-[0.45em] text-cyan-200/70">
            Initiate Collaboration
          </p>
          <h2 className="mt-4 font-display text-3xl tracking-[0.2em] text-slate-100 sm:text-4xl">
            Let’s architect your next celestial interface.
          </h2>
          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-slate-300/80">
            Signal your mission parameters and together we’ll sketch constellations, design interactions,
            and compose a sensory narrative your audience can orbit. Expect rapid prototyping, live shader ideation,
            and orbit-to-ground communication habits.
          </p>
          <div className="mt-8 grid gap-6 sm:grid-cols-3">
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-slate-400/70">
                Transmission Frequency
              </p>
              <a
                href="mailto:hello@solarsystemwebarchitectx.design"
                className="mt-3 block text-sm tracking-[0.18em] text-cyan-200 transition hover:text-cyan-100"
              >
                hello@solarsystemwebarchitectx.design
              </a>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-slate-400/70">
                Mission Console
              </p>
              <p className="mt-3 text-sm tracking-[0.18em] text-slate-300/80">
                Vercel · Realtime 3D · GSAP pipelines · Adaptive streaming
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.45em] text-slate-400/70">
                Availability
              </p>
              <p className="mt-3 text-sm tracking-[0.18em] text-slate-300/80">
                Accepting new voyages Q2 2025 · Priority for cinematic launches
              </p>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="https://cal.com"
              target="_blank"
              className="rounded-full border border-cyan-400/50 px-6 py-3 text-xs font-semibold uppercase tracking-[0.45em] text-cyan-200 transition hover:border-cyan-200 hover:text-cyan-100"
            >
              Schedule Sync
            </Link>
            <Link
              href="https://www.linkedin.com"
              target="_blank"
              className="rounded-full border border-slate-400/20 px-6 py-3 text-xs font-semibold uppercase tracking-[0.45em] text-slate-200/80 transition hover:text-cyan-100"
            >
              LinkedIn Signal
            </Link>
          </div>
        </motion.section>
      </main>

      <footer className="relative z-10 flex w-full justify-center pb-20">
        <div className="flex w-full max-w-5xl items-center justify-between border-t border-slate-700/30 pt-10 text-[11px] uppercase tracking-[0.35em] text-slate-500/70">
          <p>© {new Date().getFullYear()} SolarSystemWebArchitect-X</p>
          <p>Serving Immersive Solar Narratives</p>
        </div>
      </footer>
    </div>
  );
}
