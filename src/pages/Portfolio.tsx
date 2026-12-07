import { type ReactNode, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  FileDown,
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
import { ContactModal } from '../components/ContactModal'
import { InteractivePipelineGraph } from '../components/InteractivePipelineGraph'
import { SideNavRails, type SideSectionItem } from '../components/SideNavRails'
import { TacticalPortrait } from '../components/TacticalPortrait'
import { ToolIcon } from '../components/ToolIcon'

const PORTFOLIO_SECTIONS: SideSectionItem[] = [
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

const WORK_METRICS = [
  { code: 'METRIC // A', value: '4.8M+', label: 'Articles Processed (Zero-LLM)' },
  { code: 'METRIC // B', value: '100+ APIs', label: '300+ Tracked Enterprises' },
]

const TICKER_ITEMS = [
  'SOFTWARE ENGINEER',
  'AI ENGINEERING',
  'DISTRIBUTED SYSTEMS',
  'NLP & EMBEDDINGS',
  'FULL-STACK APPLICATIONS',
  'ZERO-LLM PIPELINES',
  '4.8M+ ARTICLES PROCESSED',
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

export function Portfolio() {
  const pageRef = useRef<HTMLDivElement>(null)
  const projectsTrackRef = useRef<HTMLDivElement>(null)
  const [contactOpen, setContactOpen] = useState(false)
  const [approachOpen, setApproachOpen] = useState(true)
  const [expandedSystemId, setExpandedSystemId] = useState<string | null>(EXPERIENCE.systems[0].id)

  const { scrollYProgress } = useScroll()
  const smoothPage = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 22,
  })

  // 1. Horizontal -> Diagonal -> Vertical morphing Terracotta Blade across scroll
  const bladeRotate = useTransform(smoothPage, [0, 0.22, 0.45, 0.75, 1], [-8, -42, -90, -72, -14])
  const bladeX = useTransform(smoothPage, [0, 0.35, 0.7, 1], ['0%', '-26%', '18%', '-8%'])
  const bladeY = useTransform(smoothPage, [0, 0.35, 0.7, 1], ['-8%', '10%', '-12%', '16%'])
  const bladeScaleX = useTransform(smoothPage, [0, 0.4, 0.8, 1], [1.35, 0.95, 1.25, 1.4])

  // 2. Full-page Charcoal Curtain opening from horizontal slit to full viewport, then closing vertically
  const charcoalClip = useTransform(
    smoothPage,
    [0.18, 0.34, 0.56, 0.7],
    [
      'inset(50% 0% 50% 0%)',
      'inset(0% 0% 0% 0%)',
      'inset(0% 0% 0% 0%)',
      'inset(0% 0% 100% 0%)',
    ],
  )

  // 3. Full-page Botanical Sage Iris opening outward over Projects & Education
  const sageIrisClip = useTransform(
    smoothPage,
    [0.58, 0.76, 1],
    ['circle(0% at 88% 55%)', 'circle(145% at 50% 50%)', 'circle(145% at 50% 50%)'],
  )

  // 4. Deep Z-plane rotating geometric radar & floating stars
  const deepRadarZ = useTransform(smoothPage, [0, 0.5, 1], [-140, -30, -160])
  const deepRadarRotate = useTransform(smoothPage, [0, 1], [0, 180])
  const deepRadarY = useTransform(smoothPage, [0, 1], [0, 160])
  const midStarsZ = useTransform(smoothPage, [0, 0.5, 1], [20, 80, -15])
  const midStarsY = useTransform(smoothPage, [0, 1], [0, -140])

  const depthBarHeight = useTransform(smoothPage, [0, 1], ['8%', '100%'])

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
    <div
      ref={pageRef}
      className="blueprint-canvas-bg font-tactical-body relative min-h-screen overflow-x-clip text-[#16181A] selection:bg-[#C25227] selection:text-white"
    >
      {/* SPLIT SIDE RAILS (No Top Bar) */}
      <SideNavRails
        variant="canvas"
        sections={PORTFOLIO_SECTIONS}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* INTERACTIVE CONTACT MODAL */}
      <ContactModal open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* SCROLL-MORPHING MULTI-PLANE BACKDROP (Horizontal -> Vertical + Full-Viewport Open/Close Shutters) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
        style={{ perspective: '1400px' }}
      >
        {/* Full-Page Charcoal Night Curtain (opens from center slit -> covers entire viewport -> closes upward) */}
        <motion.div
          style={{ clipPath: charcoalClip }}
          className="absolute inset-0 bg-[#16181A]"
        >
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(250, 248, 245, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(250, 248, 245, 0.06) 1px, transparent 1px)',
              backgroundSize: '44px 44px',
            }}
          />
        </motion.div>

        {/* Full-Page Botanical Sage Iris Reveal (opens outward to cover viewport for Projects/Education) */}
        <motion.div
          style={{ clipPath: sageIrisClip }}
          className="absolute inset-0 bg-[#E5EAE1]"
        >
          <div
            className="absolute inset-0 opacity-60"
            style={{
              backgroundImage:
                'radial-gradient(circle at 1px 1px, rgba(47, 93, 58, 0.14) 1px, transparent 0)',
              backgroundSize: '22px 22px',
            }}
          />
        </motion.div>

        {/* Morphing Terracotta Blade: rotates from Horizontal/Diagonal (-8deg) -> Vertical (-90deg) as you scroll */}
        <motion.div
          style={{
            rotate: bladeRotate,
            x: bladeX,
            y: bladeY,
            scaleX: bladeScaleX,
            transformStyle: 'preserve-3d',
          }}
          className="absolute -top-24 right-[-15%] h-[360px] w-[140%] bg-[#C25227]/90 shadow-[0_24px_80px_rgba(194,82,39,0.22)] sm:h-[420px]"
        >
          <div className="absolute inset-x-0 bottom-5 h-px bg-[#FAF8F5]/45" />
          <div className="absolute inset-x-0 top-6 h-px bg-[#2F5D3A]/45" />
        </motion.div>

        {/* Deep Z-Plane Continuously + Scroll Rotating Botanical Radar */}
        <motion.div
          style={{
            z: deepRadarZ,
            rotate: deepRadarRotate,
            y: deepRadarY,
            transformStyle: 'preserve-3d',
          }}
          className="absolute top-[36%] -left-24 h-80 w-80 opacity-45 sm:h-[430px] sm:w-[430px]"
        >
          <motion.svg
            viewBox="0 0 240 240"
            animate={{ rotate: 360 }}
            transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
            className="h-full w-full"
          >
            <circle
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke="#2F5D3A"
              strokeOpacity="0.22"
              strokeDasharray="6 8"
            />
            <circle
              cx="120"
              cy="120"
              r="76"
              fill="none"
              stroke="#C25227"
              strokeOpacity="0.26"
              strokeWidth="1.5"
            />
            <line x1="120" y1="0" x2="120" y2="240" stroke="#16181A" strokeOpacity="0.1" />
            <line x1="0" y1="120" x2="240" y2="120" stroke="#16181A" strokeOpacity="0.1" />
          </motion.svg>
        </motion.div>

        {/* Mid Z-Plane Continuously Drifting 4-Point Star Sparks */}
        <motion.div
          style={{
            z: midStarsZ,
            y: midStarsY,
            transformStyle: 'preserve-3d',
          }}
          className="hidden items-center gap-3 text-lg text-[#16181A]/30 lg:fixed lg:top-16 lg:left-[46%] lg:flex"
        >
          {['text-[#16181A]/35', 'text-[#C25227]/70', 'text-[#2F5D3A]/70', 'text-[#16181A]/35'].map(
            (cls, idx) => (
              <motion.span
                key={idx}
                animate={{ y: [0, -6, 0], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2.6 + idx * 0.4, repeat: Infinity, ease: 'easeInOut' }}
                className={cls}
              >
                ✦
              </motion.span>
            ),
          )}
        </motion.div>

        {/* Bottom-Right Scroll Progress Bar (no label) */}
        <div className="fixed right-5 bottom-5 hidden flex-col items-center xl:flex">
          <div className="h-24 w-1 overflow-hidden bg-[#16181A]/15">
            <motion.div style={{ height: depthBarHeight }} className="w-full bg-[#C25227]" />
          </div>
        </div>
      </div>

      <main className="relative z-10 mx-auto w-full max-w-7xl px-4 pb-28 pt-16 sm:px-16 sm:pt-10 lg:px-20 2xl:max-w-[1600px] 2xl:px-24">
        {/* HERO STAGE: Open Asymmetric Diagonal Composition + Continuous Landing Motion */}
        <section className="relative pt-2 pb-6">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-8">
            {/* LEFT ASYMMETRIC CHAMFERED EDITORIAL SLAB */}
            <div
              style={{
                clipPath:
                  'polygon(0 0, calc(100% - 26px) 0, 100% 26px, 100% 100%, 22px 100%, 0 calc(100% - 22px))',
              }}
              className="relative border border-[#D6D1C7] bg-[#FAF8F5]/94 p-6 shadow-[10px_12px_0_0_rgba(22,24,26,0.92)] backdrop-blur-sm sm:p-8 lg:col-span-7 lg:p-10"
            >
              {/* Diagonal Corner Accent Stripe */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-[#C25227]/25 to-transparent"
              />

              <div className="space-y-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-2 bg-[#16181A] px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#FAF8F5] uppercase">
                    <motion.span
                      animate={{ scale: [1, 1.5, 1], opacity: [0.7, 1, 0.7] }}
                      transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-2 w-2 rounded-full bg-[#C25227]"
                    />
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

                {/* Functional Hero Actions: Contact Modal + Download Resume + Jump */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex items-center gap-2 bg-[#C25227] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[4px_4px_0_0_#16181A] transition hover:-translate-y-0.5 hover:bg-[#A3411C]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Get in touch
                  </button>

                  <a
                    href={PROFILE.resumeUrl}
                    download="Mithilesh_Narayanan_Resume.pdf"
                    className="inline-flex items-center gap-2 border border-[#16181A] bg-[#16181A] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[4px_4px_0_0_#2F5D3A] transition hover:-translate-y-0.5 hover:bg-[#2F5D3A]"
                  >
                    <FileDown className="h-3.5 w-3.5 text-[#E2794E]" />
                    Download Resume
                  </a>

                  <a
                    href="#experience"
                    className="inline-flex items-center gap-2 border border-[#16181A] bg-[#FAF8F5] px-4 py-2.5 font-mono text-xs font-semibold tracking-wider text-[#16181A] uppercase transition hover:-translate-y-0.5 hover:bg-[#16181A] hover:text-white"
                  >
                    <Layers className="h-3.5 w-3.5 text-[#2F5D3A]" />
                    See My Work
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT ASYMMETRIC STAGGERED PORTRAIT */}
            <div className="flex flex-col items-center justify-center lg:col-span-5 lg:-ml-6 lg:translate-y-4">
              <TacticalPortrait />
            </div>
          </div>

          {/* CONTINUOUSLY MOVING ANGLED MARQUEE RIBBON ON LANDING */}
          <div className="mt-10 -rotate-1 overflow-hidden border-y-2 border-[#16181A] bg-[#16181A] py-2.5 text-[#FAF8F5] shadow-[6px_6px_0_0_#C25227]">
            <div className="animate-marquee flex w-max items-center gap-6 px-4 font-mono text-xs font-semibold tracking-wider">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
                <div key={`${item}-${idx}`} className="flex items-center gap-6">
                  <span>{item}</span>
                  <span className="text-[#E2794E]">✦</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: TOOLS & LANGUAGES (Asymmetric Staggered Chamfered Cards) */}
        <section id="inventory" className="mt-16 space-y-6 sm:mt-20">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6D1C7] bg-[#FAF8F5]/85 px-4 py-3.5 backdrop-blur-sm">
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

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {SKILL_GROUPS.map((group, idx) => (
              <ZDepthCard
                key={group.category}
                index={idx}
                className={idx % 2 === 1 ? 'xl:translate-y-5' : ''}
              >
                <div
                  style={{
                    clipPath:
                      'polygon(0 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%)',
                  }}
                  className="tactical-panel group relative flex h-full flex-col justify-between overflow-hidden p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#C25227]"
                >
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
                  </div>
                </div>
              </ZDepthCard>
            ))}
          </div>
        </section>

        {/* SECTION 02: HOW I WORK (Interactive Open / Close Shutter Panel) */}
        <section id="how-i-work" className="mt-20 sm:mt-24">
          <ZDepthCard index={0}>
            <div className="border border-[#D6D1C7] bg-[#FAF8F5]/95 shadow-[8px_8px_0_0_#2F5D3A]">
              <button
                type="button"
                onClick={() => setApproachOpen((v) => !v)}
                className="flex w-full flex-wrap items-center justify-between gap-3 border-b border-[#D6D1C7] px-6 py-5 text-left transition hover:bg-[#F3EFE8] sm:px-8"
              >
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#2F5D3A] uppercase">
                    02 // Approach
                  </p>
                  <h2 className="mt-1 font-tactical-display text-2xl font-bold text-[#16181A] sm:text-3xl">
                    How I Work
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1.5 border border-[#16181A]/20 bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#16181A]">
                  <span>{approachOpen ? 'Close' : 'Open'}</span>
                  <motion.span animate={{ rotate: approachOpen ? 180 : 0 }}>
                    <ChevronDown className="h-3.5 w-3.5 text-[#C25227]" />
                  </motion.span>
                </span>
              </button>

              <AnimatePresence initial={false}>
                {approachOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                    animate={{ height: 'auto', opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
                    exit={{ height: 0, opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
                    transition={{ duration: 0.35, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="grid gap-5 border-l-4 border-l-[#2F5D3A] p-6 md:grid-cols-3 sm:p-8">
                      {PROFILE.howIWorkParagraphs.map((paragraph, i) => (
                        <div
                          key={paragraph}
                          className={`space-y-2 ${i === 1 ? 'md:translate-y-2' : ''}`}
                        >
                          <span className="font-mono text-[10px] font-bold text-[#C25227]">
                            0{i + 1} //
                          </span>
                          <p className="font-tactical-body text-sm leading-relaxed text-[#2D322E] sm:text-[15px]">
                            {paragraph}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </ZDepthCard>
        </section>

        {/* SECTION 03: WORK EXPERIENCE (Highlighted Insytelli Services LLP + Metric A & B moved here) */}
        <section id="experience" className="mt-16 space-y-6 sm:mt-20">
          <div
            style={{
              clipPath:
                'polygon(0 0, 100% 0, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0 100%)',
            }}
            className="border border-white/15 bg-[#16181A]/95 p-6 text-[#FAF8F5] shadow-[10px_10px_0_0_#C25227] backdrop-blur-sm sm:p-8"
          >
            <div className="flex flex-col justify-between gap-4 border-b border-white/15 pb-5 sm:flex-row sm:items-start">
              <div className="space-y-3">
                <p className="font-mono text-xs font-semibold tracking-[0.18em] text-[#E2794E] uppercase">
                  03 // Work Experience
                </p>
                <h2 className="font-tactical-display text-3xl font-bold tracking-tight text-white sm:text-4xl 2xl:text-5xl">
                  {EXPERIENCE.company}
                </h2>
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

            <div className="mt-4 max-w-4xl space-y-2.5 font-tactical-body text-sm leading-relaxed text-zinc-200 sm:text-base">
              <p>{EXPERIENCE.about}</p>
              <p>{EXPERIENCE.aboutLifecycle}</p>
            </div>

            {/* Metric A & Metric B relocated from Hero into Work Experience */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {WORK_METRICS.map((snap) => (
                <div
                  key={snap.code}
                  className="flex items-center justify-between gap-3 border border-white/15 bg-white/[0.04] px-4 py-3.5 shadow-[4px_4px_0_0_#2F5D3A]"
                >
                  <div>
                    <span className="block font-mono text-[10px] tracking-wider text-[#E2794E]">
                      {snap.code}
                    </span>
                    <span className="font-tactical-body text-xs text-zinc-300 sm:text-sm">
                      {snap.label}
                    </span>
                  </div>
                  <span className="font-tactical-display text-xl font-bold text-[#FAF8F5] sm:text-2xl">
                    {snap.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Blueprint Pipeline Graph */}
          <InteractivePipelineGraph />

          {/* 6 Shipped System Cards with Asymmetric Stagger + Open/Close Stack Drawer */}
          <div className="grid gap-5 xl:grid-cols-2">
            {EXPERIENCE.systems.map((sys, idx) => {
              const isOpen = expandedSystemId === sys.id
              return (
                <ZDepthCard
                  key={sys.id}
                  index={idx}
                  className={idx % 2 === 1 ? 'xl:translate-y-4' : ''}
                >
                  <div
                    style={{
                      clipPath:
                        'polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)',
                    }}
                    className="tactical-panel flex h-full flex-col justify-between gap-4 p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#2F5D3A]"
                  >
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

                    <div className="border-t border-[#E3DED5] pt-3">
                      <button
                        type="button"
                        onClick={() => setExpandedSystemId(isOpen ? null : sys.id)}
                        className="flex w-full items-center justify-between font-mono text-[11px] font-semibold text-[#2F5D3A] transition hover:text-[#C25227]"
                      >
                        <span>{isOpen ? 'Hide Stack' : `View Stack (${sys.stack.length})`}</span>
                        <motion.span animate={{ rotate: isOpen ? 180 : 0 }}>
                          <ChevronDown className="h-3.5 w-3.5" />
                        </motion.span>
                      </button>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-2.5 flex flex-wrap gap-1.5">
                              {sys.stack.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-[#D6D1C7] bg-[#F3EFE8] px-2 py-0.5 font-mono text-[11px] font-medium text-[#2A2E2B]"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </ZDepthCard>
              )
            })}
          </div>
        </section>

        {/* SECTION 04: PERSONAL PROJECTS (Horizontally Scrollable) */}
        <section id="projects" className="mt-20 space-y-6 sm:mt-24">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D6D1C7] bg-[#FAF8F5]/85 px-4 py-3.5 backdrop-blur-sm">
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
                  <div
                    style={{
                      clipPath:
                        'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%)',
                    }}
                    className="tactical-panel flex h-full flex-col justify-between gap-5 p-5 transition hover:border-[#16181A] hover:shadow-[6px_6px_0_0_#C25227]"
                  >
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
            <div
              style={{
                clipPath:
                  'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)',
              }}
              className="grid overflow-hidden border border-[#16181A]/20 bg-[#FAF8F5] shadow-[8px_8px_0_0_#2F5D3A] md:grid-cols-2"
            >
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

              <div className="flex flex-col justify-between p-6 sm:p-7">
                <div>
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

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E3DED5] pt-4">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex items-center gap-2 bg-[#C25227] px-4 py-2 font-mono text-xs font-semibold text-white transition hover:bg-[#A3411C]"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    Get in touch
                  </button>
                  <a
                    href={PROFILE.resumeUrl}
                    download="Mithilesh_Narayanan_Resume.pdf"
                    className="inline-flex items-center gap-2 border border-[#16181A]/25 bg-[#F3EFE8] px-4 py-2 font-mono text-xs font-semibold text-[#16181A] transition hover:border-[#2F5D3A] hover:bg-[#2F5D3A] hover:text-white"
                  >
                    <FileDown className="h-3.5 w-3.5" />
                    Download Resume
                  </a>
                </div>
              </div>
            </div>
          </ZDepthCard>
        </section>
      </main>
    </div>
  )
}
