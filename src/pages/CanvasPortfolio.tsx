import { type ReactNode, useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Github,
  Globe,
  Layers,
  Mail,
  MapPin,
  Shield,
} from 'lucide-react'
import {
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio'
import { InteractivePipelineGraph } from '../components/InteractivePipelineGraph'
import { SideNavRails, type SideSectionItem } from '../components/SideNavRails'
import { TacticalPortrait } from '../components/TacticalPortrait'
import { ToolIcon } from '../components/ToolIcon'

const CANVAS_SECTIONS: SideSectionItem[] = [
  { href: '#inventory', label: 'Tools & Languages', icon: 'tools' },
  { href: '#how-i-work', label: 'How I Work', icon: 'approach' },
  { href: '#experience', label: 'Insytelli LLP', icon: 'experience' },
  { href: '#projects', label: 'Projects', icon: 'projects' },
  { href: '#education', label: 'Education', icon: 'education' },
]

const SECTION_INDEX = [
  { num: '01', label: 'Tools & Languages', tag: 'STACK', href: '#inventory' },
  { num: '02', label: 'How I Work', tag: 'APPROACH', href: '#how-i-work' },
  { num: '03', label: 'Insytelli Services LLP', tag: 'WORK', href: '#experience' },
  { num: '04', label: 'Personal Projects & Education', tag: '3 BUILDS', href: '#projects' },
]

const HERO_SNAPSHOTS = [
  { code: 'METRIC // A', value: '4.8M+', label: 'Articles Processed (Zero-LLM)' },
  { code: 'METRIC // B', value: '100+ APIs', label: '300+ Tracked Enterprises' },
]

interface ZDepthCardProps {
  children: ReactNode
  index?: number
  className?: string
}

/**
 * Scroll-reactive 3D Z-axis card wrapper:
 * enters from deeper Z-space with slight pitch tilt, locks flat in reading zone,
 * and subtly recedes on exit.
 */
function ZDepthCard({ children, index = 0, className = '' }: ZDepthCardProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smooth = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 22,
    mass: 0.75,
  })

  const z = useTransform(smooth, [0, 0.28, 0.72, 1], [-85 - (index % 3) * 18, 0, 0, -45])
  const rotateX = useTransform(smooth, [0, 0.28, 0.72, 1], [9, 0, 0, -5])
  const scale = useTransform(smooth, [0, 0.28, 0.72, 1], [0.94, 1, 1, 0.97])
  const opacity = useTransform(smooth, [0, 0.16, 0.85, 1], [0.35, 1, 1, 0.65])

  return (
    <div ref={ref} style={{ perspective: '1100px' }} className="h-full">
      <motion.div
        style={{
          z,
          rotateX,
          scale,
          opacity,
          transformStyle: 'preserve-3d',
        }}
        className={`h-full ${className}`}
      >
        {children}
      </motion.div>
    </div>
  )
}

export function CanvasPortfolio() {
  const pageRef = useRef<HTMLDivElement>(null)
  const projectsTrackRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()

  function scrollProjects(direction: 'left' | 'right') {
    const track = projectsTrackRef.current
    if (!track) return
    const offset = Math.max(300, Math.round(track.clientWidth * 0.72))
    track.scrollBy({
      left: direction === 'right' ? offset : -offset,
      behavior: 'smooth',
    })
  }
  const smoothPage = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 22,
  })

  // Global Z-axis background pieces moving & transitioning across scroll
  const slashShiftX = useTransform(smoothPage, [0, 0.5, 1], [0, -90, -180])
  const slashRotate = useTransform(smoothPage, [0, 1], [-12, -22])
  const slashScale = useTransform(smoothPage, [0, 0.4, 1], [1, 1.08, 0.94])

  const deepRadarZ = useTransform(smoothPage, [0, 0.5, 1], [-140, -40, -180])
  const deepRadarRotate = useTransform(smoothPage, [0, 1], [0, 135])
  const deepRadarY = useTransform(smoothPage, [0, 1], [0, 160])

  const midStarsZ = useTransform(smoothPage, [0, 0.5, 1], [20, 75, -20])
  const midStarsY = useTransform(smoothPage, [0, 1], [0, -140])

  const depthBarHeight = useTransform(smoothPage, [0, 1], ['8%', '100%'])

  return (
    <div
      ref={pageRef}
      className="blueprint-canvas-bg font-tactical-body relative min-h-screen overflow-x-clip text-[#16181A] selection:bg-[#C25227] selection:text-white"
    >
      {/* SPLIT SIDE RAILS (No Top Bar) */}
      <SideNavRails variant="canvas" sections={CANVAS_SECTIONS} />

      {/* GLOBAL 3D Z-AXIS MOVING PIECES LAYER */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ perspective: '1400px' }}
      >
        {/* Sweeping Terracotta Diagonal Slash (sampled from heliconia & mahogany tones) */}
        <motion.div
          style={{
            x: slashShiftX,
            rotate: slashRotate,
            scale: slashScale,
            transformStyle: 'preserve-3d',
          }}
          className="absolute -top-36 right-[-18%] h-[420px] w-[145%] bg-[#C25227] shadow-[0_24px_80px_rgba(194,82,39,0.2)] sm:h-[470px] lg:right-[-10%] lg:h-[510px]"
        >
          <div className="absolute inset-x-0 bottom-5 h-px bg-[#FAF8F5]/45" />
          <div className="absolute inset-x-0 top-6 h-px bg-[#2F5D3A]/40" />
        </motion.div>

        {/* Deep Z-Plane Rotating Botanical Radar */}
        <motion.div
          style={{
            z: deepRadarZ,
            rotate: deepRadarRotate,
            y: deepRadarY,
            transformStyle: 'preserve-3d',
          }}
          className="absolute top-[38%] -left-24 h-80 w-80 opacity-45 sm:h-[420px] sm:w-[420px]"
        >
          <svg viewBox="0 0 240 240" className="h-full w-full">
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="#2F5D3A"
              strokeOpacity="0.18"
              strokeDasharray="6 8"
            />
            <circle
              cx="120"
              cy="120"
              r="76"
              fill="none"
              stroke="#C25227"
              strokeOpacity="0.22"
              strokeWidth="1.5"
            />
            <line x1="120" y1="0" x2="120" y2="240" stroke="#16181A" strokeOpacity="0.08" />
            <line x1="0" y1="120" x2="240" y2="120" stroke="#16181A" strokeOpacity="0.08" />
          </svg>
        </motion.div>

        {/* Mid Z-Plane Floating 4-Point Star Sparks */}
        <motion.div
          style={{
            z: midStarsZ,
            y: midStarsY,
            transformStyle: 'preserve-3d',
          }}
          className="hidden items-center gap-3 text-lg text-[#16181A]/25 lg:fixed lg:top-20 lg:left-[46%] lg:flex"
        >
          <span>✦</span>
          <span className="text-[#C25227]/55">✦</span>
          <span className="text-[#2F5D3A]/55">✦</span>
          <span>✦</span>
        </motion.div>

        {/* Bottom-Right Scroll Progress Bar */}
        <div className="fixed right-5 bottom-5 hidden flex-col items-center xl:flex">
          <div className="h-24 w-1 overflow-hidden bg-[#16181A]/10">
            <motion.div style={{ height: depthBarHeight }} className="w-full bg-[#C25227]" />
          </div>
        </div>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-16 sm:pt-10 lg:px-20 2xl:max-w-[1600px] 2xl:px-24">
        {/* HERO DOSSIER STAGE */}
        <section className="relative border border-[#D6D1C7] bg-[#FAF8F5]/92 p-5 shadow-[0_20px_50px_rgba(22,24,26,0.07)] backdrop-blur-sm sm:p-8 lg:p-10">
          {/* Corner Brackets */}
          <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#C25227]" />
          <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-[#2F5D3A]" />
          <span className="absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-[#2F5D3A]" />
          <span className="absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#C25227]" />

          <div className="grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
            {/* LEFT EDITORIAL INDEX & BIO ZONE */}
            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 bg-[#16181A] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#FAF8F5] uppercase">
                  <span className="h-1.5 w-1.5 bg-[#C25227]" />
                  {PROFILE.role}
                </span>
                <span className="inline-flex items-center gap-1.5 border border-[#D6D1C7] bg-[#F3EFE8] px-2.5 py-1 font-mono text-[11px] text-[#16181A]/85">
                  <MapPin className="h-3.5 w-3.5 text-[#2F5D3A]" />
                  {PROFILE.location}
                </span>
              </div>

              <div className="space-y-3">
                <h1 className="font-tactical-display text-3xl font-bold tracking-tight text-[#16181A] sm:text-5xl lg:text-[3.25rem] 2xl:text-6xl">
                  {PROFILE.name}
                </h1>
                <div className="max-w-2xl space-y-3 font-tactical-body text-base leading-relaxed text-[#2D322E] sm:text-[17px]">
                  {PROFILE.bioParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Hairline-Divided Quick-Index Rows */}
              <div className="border-t border-[#D6D1C7]">
                {SECTION_INDEX.map((row) => (
                  <a
                    key={row.num}
                    href={row.href}
                    className="group flex items-center justify-between gap-3 border-b border-[#E3DED5] py-2.5 transition hover:border-[#C25227] hover:bg-[#F3EFE8] sm:px-2"
                  >
                    <div className="flex items-center gap-3">
                      <span className="inline-flex h-5 w-7 items-center justify-center bg-[#16181A] font-mono text-[10px] font-bold text-white transition group-hover:bg-[#C25227]">
                        {row.num}
                      </span>
                      <span className="font-tactical-body text-sm font-medium text-[#16181A]">
                        {row.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="hidden rounded-full border border-[#D6D1C7] bg-[#FAF8F5] px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[#2F5D3A] sm:inline-block">
                        {row.tag}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5 text-[#C25227] transition-transform group-hover:translate-x-1" />
                    </div>
                  </a>
                ))}
              </div>

              {/* Dual Dark Metric Cards */}
              <div className="grid gap-3 pt-1 sm:grid-cols-2">
                {HERO_SNAPSHOTS.map((snap) => (
                  <div
                    key={snap.code}
                    className="tactical-panel-dark flex items-center justify-between gap-3 px-4 py-3 shadow-[4px_4px_0_0_#C25227]"
                  >
                    <div>
                      <span className="block font-mono text-[10px] tracking-wider text-[#E2794E]">
                        {snap.code}
                      </span>
                      <span className="font-tactical-body text-xs text-zinc-300">
                        {snap.label}
                      </span>
                    </div>
                    <span className="font-tactical-display text-lg font-bold text-[#FAF8F5]">
                      {snap.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[#C25227] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[4px_4px_0_0_#16181A] transition hover:-translate-y-0.5 hover:bg-[#A3411C]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  Get in touch
                </a>
                <a
                  href="#experience"
                  className="inline-flex items-center gap-2 border border-[#16181A] bg-[#FAF8F5] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#16181A] uppercase transition hover:-translate-y-0.5 hover:bg-[#16181A] hover:text-white"
                >
                  <Layers className="h-3.5 w-3.5 text-[#2F5D3A]" />
                  See My Work
                </a>
              </div>
            </div>

            {/* RIGHT COLUMN: REDESIGNED NON-DRAGGABLE & NON-COPYABLE Z-AXIS PORTRAIT */}
            <div className="flex flex-col items-center justify-center lg:items-end">
              <TacticalPortrait />
            </div>
          </div>

          {/* Bottom Strip + Geometric Matrix Stamp */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DED5] pt-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#5C615D]">
              <span className="inline-block h-2 w-2 rounded-full bg-[#2F5D3A]" />
              <span>AI ENGINEERING</span>
              <span>/</span>
              <span>DISTRIBUTED BACKENDS</span>
              <span>/</span>
              <span>FULL-STACK APPS</span>
            </div>

            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#16181A] px-3 py-1 font-mono text-[10px] tracking-widest text-[#FAF8F5] uppercase">
                BENGALURU // IN
              </span>
              <svg
                width="28"
                height="28"
                viewBox="0 0 28 28"
                aria-hidden="true"
                className="shrink-0 border border-[#16181A]/20 bg-[#FAF8F5] p-0.5"
              >
                <rect x="2" y="2" width="7" height="7" fill="#16181A" />
                <rect x="4" y="4" width="3" height="3" fill="#FAF8F5" />
                <rect x="19" y="2" width="7" height="7" fill="#C25227" />
                <rect x="21" y="4" width="3" height="3" fill="#FAF8F5" />
                <rect x="2" y="19" width="7" height="7" fill="#2F5D3A" />
                <rect x="4" y="21" width="3" height="3" fill="#FAF8F5" />
                <rect x="12" y="4" width="3" height="3" fill="#16181A" />
                <rect x="12" y="11" width="4" height="4" fill="#C25227" />
                <rect x="19" y="13" width="4" height="4" fill="#16181A" />
                <rect x="12" y="20" width="5" height="5" fill="#16181A" />
                <rect x="20" y="20" width="5" height="5" fill="#2F5D3A" />
              </svg>
            </div>
          </div>
        </section>

        {/* SECTION 01: TOOLS & LANGUAGES */}
        <section id="inventory" className="mt-14 space-y-6 sm:mt-16">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6D1C7] pb-3.5">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C25227] uppercase">
                01 // Stack
              </p>
              <h2 className="mt-1 font-tactical-display text-2xl font-bold text-[#16181A] sm:text-3xl">
                Tools &amp; Languages
              </h2>
            </div>
            <span className="font-mono text-xs text-[#5C615D]">
              AI · Backend · Full-Stack · Scrapers
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {SKILL_GROUPS.map((group, idx) => (
              <ZDepthCard key={group.category} index={idx}>
                <div className="tactical-panel group relative flex h-full flex-col justify-between overflow-hidden p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#C25227]">
                  <div>
                    <div className="flex items-center justify-between gap-2 border-b border-[#E3DED5] pb-3">
                      <div className="flex items-center gap-2">
                        <span
                          className={`h-2.5 w-2.5 rounded-full ${
                            idx % 2 === 0 ? 'bg-[#C25227]' : 'bg-[#2F5D3A]'
                          }`}
                        />
                        <span className="font-mono text-[11px] font-bold tracking-wider text-[#2F5D3A]">
                          0{idx + 1}
                        </span>
                      </div>
                      <span
                        style={{ writingMode: 'vertical-rl' }}
                        className="hidden font-mono text-[10px] tracking-widest text-[#16181A]/35 uppercase sm:block"
                      >
                        STK-0{idx + 1}
                      </span>
                    </div>

                    <h3 className="mt-3 font-tactical-display text-lg font-bold text-[#16181A]">
                      {group.category}
                    </h3>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <span
                          key={item}
                          className="group/chip inline-flex items-center gap-1.5 border border-[#D6D1C7] bg-[#F3EFE8] px-2.5 py-1 font-mono text-xs font-medium text-[#16181A] transition hover:border-[#C25227] hover:bg-[#16181A] hover:text-white"
                        >
                          <ToolIcon
                            name={item}
                            className="h-3.5 w-3.5 shrink-0 text-[#2F5D3A] transition-colors group-hover/chip:text-[#E2794E]"
                          />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[#E3DED5] pt-2.5 font-mono text-[10px] text-[#5C615D]">
                    <span>{group.items.length} TOOLS</span>
                    <span className="text-[#C25227]">READY</span>
                  </div>
                </div>
              </ZDepthCard>
            ))}
          </div>
        </section>

        {/* SECTION 02: HOW I WORK */}
        <section id="how-i-work" className="mt-16 sm:mt-20">
          <ZDepthCard index={0}>
            <div className="tactical-panel border-l-4 border-l-[#2F5D3A] p-6 sm:p-8">
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#2F5D3A] uppercase">
                02 // Approach
              </p>
              <h2 className="mt-1 font-tactical-display text-2xl font-bold text-[#16181A] sm:text-3xl">
                How I Work
              </h2>
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {PROFILE.howIWorkParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-tactical-body text-sm leading-relaxed text-[#2D322E] sm:text-[15px]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </ZDepthCard>
        </section>

        {/* SECTION 03: WORK EXPERIENCE (Highlighted Insytelli Services LLP & Junior Software Engineer) */}
        <section id="experience" className="mt-16 space-y-6 sm:mt-20">
          <div className="border border-[#16181A]/20 bg-[#16181A] p-6 text-[#FAF8F5] shadow-[8px_8px_0_0_#C25227] sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-start">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#E2794E] uppercase">
                  03 // Work Experience
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-tactical-display text-3xl font-bold tracking-tight text-white sm:text-4xl 2xl:text-5xl">
                    {EXPERIENCE.company}
                  </h2>
                </div>
                <div>
                  <span className="inline-flex items-center gap-2 border border-[#E2794E]/60 bg-[#C25227]/20 px-3.5 py-1.5 font-tactical-display text-lg font-semibold text-[#F9B496] sm:text-xl">
                    <span className="h-2 w-2 bg-[#E2794E]" />
                    {EXPERIENCE.role}
                  </span>
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-[#5A9367]/40 bg-[#2F5D3A]/35 px-3.5 py-1.5 font-mono text-xs font-medium text-[#CBE6D1]">
                <Cpu className="h-3.5 w-3.5 text-[#E2794E]" />
                {EXPERIENCE.period} · {EXPERIENCE.location}
              </span>
            </div>

            <p className="mt-4 max-w-4xl font-tactical-body text-sm leading-relaxed text-zinc-200 sm:text-base">
              {EXPERIENCE.about}
            </p>
          </div>

          {/* Redesigned Tactical Blueprint Pipeline Graph */}
          <InteractivePipelineGraph />

          {/* 6 Shipped System Cards with Z-Axis Scroll Depth */}
          <div className="grid gap-4 xl:grid-cols-2">
            {EXPERIENCE.systems.map((sys, idx) => (
              <ZDepthCard key={sys.id} index={idx}>
                <div className="tactical-panel flex h-full flex-col justify-between gap-4 p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#2F5D3A]">
                  <div className="space-y-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <span className="bg-[#C25227] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                          0{idx + 1}
                        </span>
                        <h3 className="font-tactical-display text-base font-bold text-[#16181A] sm:text-lg">
                          {sys.title}
                        </h3>
                      </div>
                      <span className="rounded-full border border-[#2F5D3A]/25 bg-[#E7EFE9] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#22472B]">
                        {sys.metric}
                      </span>
                    </div>

                    <p className="font-tactical-body text-sm leading-relaxed text-[#333834]">
                      {sys.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 border-t border-[#E3DED5] pt-3">
                    {sys.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#D6D1C7] bg-[#F3EFE8] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2A2E2B]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </ZDepthCard>
            ))}
          </div>
        </section>

        {/* SECTION 04: PERSONAL PROJECTS (Horizontally Scrollable) */}
        <section id="projects" className="mt-16 space-y-6 sm:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6D1C7] pb-3.5">
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#C25227] uppercase">
                04 // Projects
              </p>
              <h2 className="mt-1 font-tactical-display text-2xl font-bold text-[#16181A] sm:text-3xl">
                Personal Projects
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollProjects('left')}
                aria-label="Scroll projects left"
                className="flex h-9 w-9 items-center justify-center border border-[#16181A]/20 bg-[#FAF8F5] text-[#16181A] transition hover:border-[#C25227] hover:bg-[#16181A] hover:text-white"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollProjects('right')}
                aria-label="Scroll projects right"
                className="flex h-9 w-9 items-center justify-center border border-[#16181A]/20 bg-[#FAF8F5] text-[#16181A] transition hover:border-[#C25227] hover:bg-[#16181A] hover:text-white"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            ref={projectsTrackRef}
            className="horizontal-scroll-light flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 scroll-smooth"
          >
            {PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                className="w-[84vw] max-w-[360px] shrink-0 snap-start sm:w-[390px] sm:max-w-none lg:w-[440px] 2xl:w-[490px]"
              >
                <ZDepthCard index={idx}>
                <div className="tactical-panel flex h-full flex-col justify-between gap-5 p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#C25227]">
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] font-bold tracking-wider text-[#2F5D3A]">
                          BUILD.0{idx + 1}
                        </span>
                        <h3 className="font-tactical-display text-xl font-bold text-[#16181A]">
                          {project.name}
                        </h3>
                        <p className="font-mono text-[11px] font-medium text-[#5C615D]">
                          {project.tagline}
                        </p>
                      </div>
                      <span className="bg-[#16181A] px-2 py-0.5 font-mono text-[11px] font-semibold text-white">
                        {project.year}
                      </span>
                    </div>

                    <p className="font-tactical-body text-sm leading-relaxed text-[#333834]">
                      {project.description}
                    </p>

                    <ul className="space-y-1.5 font-tactical-body text-xs text-[#2A2E2B]">
                      {project.highlights.map((hl) => (
                        <li key={hl} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#C25227]" />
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
                          className="border border-[#D6D1C7] bg-[#F3EFE8] px-2 py-0.5 font-mono text-[11px] text-[#2A2E2B]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-4 border-t border-[#E3DED5] pt-3 font-mono text-xs font-semibold">
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#16181A] transition hover:text-[#C25227]"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>SOURCE CODE</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 text-[#2F5D3A] transition hover:text-[#1D3E25]"
                        >
                          <Globe className="h-3.5 w-3.5" />
                          <span>LIVE DEMO</span>
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                </ZDepthCard>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 05: EDUCATION & CERTIFICATIONS */}
        <section id="education" className="mt-16 sm:mt-20">
          <ZDepthCard index={0}>
            <div className="grid overflow-hidden border border-[#16181A]/20 bg-[#FAF8F5] shadow-[8px_8px_0_0_#2F5D3A] md:grid-cols-2">
              <div className="bg-[#16181A] p-6 text-white sm:p-7">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#E2794E] uppercase">
                  <BookOpen className="h-3.5 w-3.5" />
                  05 // Education
                </p>
                <h3 className="mt-3 font-tactical-display text-xl font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="mt-1.5 font-tactical-body text-sm text-zinc-300">
                  {EDUCATION.school}
                </p>
                <div className="mt-4 inline-flex items-center gap-2 border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-zinc-200">
                  <span className="h-1.5 w-1.5 bg-[#5A9367]" />
                  CGPA: {EDUCATION.cgpa} · {EDUCATION.period}
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-wider text-[#2F5D3A] uppercase">
                  <Shield className="h-3.5 w-3.5" />
                  Certifications &amp; Training
                </p>
                <ul className="mt-3.5 space-y-2.5 font-tactical-body text-sm text-[#2A2E2B]">
                  {EDUCATION.certifications.map((cert) => (
                    <li key={cert} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C25227]" />
                      <span>{cert}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ZDepthCard>
        </section>
      </main>
    </div>
  )
}
