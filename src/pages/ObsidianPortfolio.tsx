import { useRef } from 'react'
import { motion } from 'motion/react'
import {
  Activity,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Globe,
  Mail,
  MapPin,
  Sparkles,
  Terminal,
} from 'lucide-react'
import {
  EDUCATION,
  EXPERIENCE,
  HERO_METRICS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio'
import { ScrollPortrait } from '../components/ScrollPortrait'
import { SideNavRails, type SideSectionItem } from '../components/SideNavRails'
import { SpotlightCard } from '../components/SpotlightCard'
import { ToolIcon } from '../components/ToolIcon'

const OBSIDIAN_SECTIONS: SideSectionItem[] = [
  { href: '#how-i-work', label: 'How I Work', icon: 'approach' },
  { href: '#experience', label: 'Insytelli LLP', icon: 'experience' },
  { href: '#skills', label: 'Tools & Languages', icon: 'tools' },
  { href: '#projects', label: 'Projects', icon: 'projects' },
  { href: '#education', label: 'Education', icon: 'education' },
]

const PIPELINE_STAGES = [
  'Playwright / Crawlee',
  'INT8 ONNX + GPU',
  'FAISS Clustering',
  'MCP + Next.js UI',
]

export function ObsidianPortfolio() {
  const projectsTrackRef = useRef<HTMLDivElement>(null)

  function scrollProjects(direction: 'left' | 'right') {
    const track = projectsTrackRef.current
    if (!track) return
    const offset = Math.max(300, Math.round(track.clientWidth * 0.72))
    track.scrollBy({
      left: direction === 'right' ? offset : -offset,
      behavior: 'smooth',
    })
  }

  return (
    <div className="relative min-h-screen bg-[#09090b] text-zinc-100 selection:bg-emerald-400/20 selection:text-emerald-200">
      {/* Ambient active background glows */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <motion.div
          animate={{
            x: [0, 40, -25, 0],
            y: [0, -30, 20, 0],
            opacity: [0.22, 0.35, 0.2, 0.22],
          }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 left-1/4 h-[460px] w-[460px] rounded-full bg-emerald-500/15 blur-[130px]"
        />
        <motion.div
          animate={{
            x: [0, -35, 30, 0],
            y: [0, 35, -20, 0],
            opacity: [0.16, 0.28, 0.14, 0.16],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/6 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[120px]"
        />
      </div>

      {/* Split Side Icon Navigation (no top bar) */}
      <SideNavRails variant="obsidian" sections={OBSIDIAN_SECTIONS} />

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-16 sm:pt-14 lg:px-20 lg:pt-16 2xl:max-w-[1600px] 2xl:px-24">
        {/* HERO */}
        <section className="grid items-center gap-10 lg:grid-cols-[1fr_auto] lg:gap-14">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-emerald-300 sm:text-xs"
            >
              <Terminal className="h-3.5 w-3.5 shrink-0" />
              <span>{PROFILE.role}</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="space-y-3"
            >
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
                {PROFILE.name}
              </h1>
              <div className="max-w-2xl space-y-3 text-sm leading-relaxed text-zinc-300 sm:text-base lg:text-[17px] 2xl:max-w-3xl">
                {PROFILE.bioParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300"
              >
                <Mail className="h-4 w-4" />
                Get in touch
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-zinc-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/10"
              >
                <Activity className="h-4 w-4 text-emerald-400" />
                See my work
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 sm:ml-2">
                <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                {PROFILE.location}
              </span>
            </motion.div>

            {/* Active live pipeline signal trace on landing */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.24 }}
              className="rounded-2xl border border-white/10 bg-zinc-900/50 p-3.5 backdrop-blur-md sm:p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-zinc-400 sm:text-[11px]">
                <span className="inline-flex items-center gap-1.5 text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  ACTIVE PIPELINE TELEMETRY
                </span>
                <span>ZERO-LLM ARCHITECTURE</span>
              </div>

              <div className="relative grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {PIPELINE_STAGES.map((stage, idx) => (
                  <div
                    key={stage}
                    className="relative overflow-hidden rounded-lg border border-white/10 bg-zinc-950/80 px-3 py-2 font-mono text-[11px] text-zinc-200"
                  >
                    <motion.div
                      animate={{ x: ['-100%', '220%'] }}
                      transition={{
                        duration: 2.6,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: idx * 0.45,
                      }}
                      className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent"
                    />
                    <span className="relative flex items-center justify-between gap-1.5">
                      <span className="truncate">{stage}</span>
                      <motion.span
                        animate={{ opacity: [0.3, 1, 0.3] }}
                        transition={{
                          duration: 1.6,
                          repeat: Infinity,
                          delay: idx * 0.35,
                        }}
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                      />
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <ScrollPortrait variant="obsidian" shape="rounded" align="right" />
        </section>

        {/* CONTINUOUS METRICS MARQUEE */}
        <section className="mt-12 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/40 py-3.5 backdrop-blur-md sm:mt-14">
          <div className="animate-marquee flex w-max items-center gap-8 px-4 font-mono text-xs">
            {[...HERO_METRICS, ...HERO_METRICS].map((item, idx) => (
              <div key={`${item.label}-${idx}`} className="flex items-center gap-3">
                <span className="text-zinc-500 uppercase">{item.label}</span>
                <span className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-semibold text-emerald-300">
                  {item.value}
                </span>
                <span className="text-zinc-700">/</span>
              </div>
            ))}
          </div>
        </section>

        {/* HOW I WORK */}
        <section id="how-i-work" className="mt-14 sm:mt-16">
          <SpotlightCard className="p-6 sm:p-7">
            <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              Approach
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">How I Work</h2>
            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {PROFILE.howIWorkParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-sm leading-relaxed text-zinc-300 sm:text-[15px]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </SpotlightCard>
        </section>

        {/* WORK EXPERIENCE / SHIPPED SYSTEMS */}
        <section id="experience" className="mt-16 space-y-8 sm:mt-20">
          <SpotlightCard className="border-emerald-400/30 bg-gradient-to-br from-emerald-500/[0.08] via-zinc-900/75 to-zinc-950/90 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start">
              <div className="space-y-3">
                <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                  Work Experience
                </p>
                <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl 2xl:text-5xl">
                  {EXPERIENCE.company}
                </h2>
                <div>
                  <span className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-400/15 px-3.5 py-1.5 text-lg font-semibold text-emerald-200 sm:text-xl">
                    <span className="h-2 w-2 rounded-full bg-emerald-400" />
                    {EXPERIENCE.role}
                  </span>
                </div>
              </div>
              <div className="shrink-0 rounded-xl border border-white/10 bg-zinc-950/70 px-3.5 py-2 font-mono text-xs text-zinc-300 sm:text-right">
                <div>{EXPERIENCE.period}</div>
                <div className="text-zinc-500">{EXPERIENCE.location}</div>
              </div>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-zinc-200 sm:text-base">
              {EXPERIENCE.about}
            </p>
          </SpotlightCard>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {EXPERIENCE.systems.map((sys, idx) => (
              <motion.div
                key={sys.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
              >
                <SpotlightCard className="h-full p-5 2xl:p-6">
                  <div className="flex h-full flex-col justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <h3 className="text-base font-semibold text-white">{sys.title}</h3>
                        <span className="shrink-0 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                          {sys.metric}
                        </span>
                      </div>
                      <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                        {sys.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {sys.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-zinc-950/70 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* TOOLS & LANGUAGES */}
        <section id="skills" className="mt-16 space-y-6 sm:mt-20">
          <div>
            <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
              Tools &amp; Languages
            </p>
            <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl 2xl:text-4xl">
              Engineering Stack
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {SKILL_GROUPS.map((group, idx) => (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
              >
                <SpotlightCard className="h-full p-5 2xl:p-6">
                  <h3 className="font-mono text-xs tracking-wider text-emerald-300 uppercase">
                    {group.category}
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-zinc-950/75 px-2.5 py-1 font-mono text-xs text-zinc-200 transition hover:border-emerald-400/35 hover:text-emerald-200"
                      >
                        <ToolIcon name={item} className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PERSONAL PROJECTS (Horizontally Scrollable) */}
        <section id="projects" className="mt-16 space-y-6 sm:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                Selected Builds
              </p>
              <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl 2xl:text-4xl">
                Personal Projects
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollProjects('left')}
                aria-label="Scroll projects left"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-zinc-900/80 text-zinc-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollProjects('right')}
                aria-label="Scroll projects right"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-zinc-900/80 text-zinc-200 transition hover:border-emerald-400/50 hover:text-emerald-300"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={projectsTrackRef}
            className="horizontal-scroll-dark flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 scroll-smooth"
          >
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="w-[84vw] max-w-[360px] shrink-0 snap-start sm:w-[390px] sm:max-w-none lg:w-[440px] 2xl:w-[490px]"
              >
                <SpotlightCard className="h-full p-5 2xl:p-6">
                  <div className="flex h-full flex-col justify-between gap-5">
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <h3 className="text-lg font-semibold text-white">{project.name}</h3>
                          <p className="font-mono text-[11px] text-emerald-300/90">
                            {project.tagline}
                          </p>
                        </div>
                        <span className="font-mono text-xs text-zinc-500">{project.year}</span>
                      </div>

                      <p className="text-sm leading-relaxed text-zinc-400">
                        {project.description}
                      </p>

                      <ul className="space-y-1.5 text-xs text-zinc-300">
                        {project.highlights.map((hl) => (
                          <li key={hl} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/10 bg-zinc-950/75 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3 border-t border-white/10 pt-3 font-mono text-xs">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-zinc-200 transition hover:text-emerald-300"
                        >
                          <Github className="h-3.5 w-3.5" />
                          <span>Code</span>
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 text-emerald-300 transition hover:text-emerald-200"
                          >
                            <Globe className="h-3.5 w-3.5" />
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section id="education" className="mt-16 sm:mt-20">
          <SpotlightCard className="p-6">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                  Education
                </p>
                <h3 className="mt-2 text-lg font-semibold text-white">{EDUCATION.degree}</h3>
                <p className="mt-1 text-sm text-zinc-300">{EDUCATION.school}</p>
                <p className="mt-1 font-mono text-xs text-zinc-400">
                  CGPA: {EDUCATION.cgpa} · {EDUCATION.period}
                </p>
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-emerald-400 uppercase">
                  Certifications &amp; Training
                </p>
                <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
                  {EDUCATION.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-emerald-400" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </SpotlightCard>
        </section>
      </main>
    </div>
  )
}
