import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Activity, ArrowRight, Pause, Play, ShieldCheck } from 'lucide-react'
import { SYSTEM_NODES, type SystemNode } from '../data/portfolio'

const EDGES = [
  { id: 'e1', d: 'M 190 105 L 285 105 L 285 82 L 365 82', color: '#C25227', dur: '2.3s' },
  { id: 'e2', d: 'M 545 82 L 620 82 L 620 108 L 700 108', color: '#2F5D3A', dur: '2.1s' },
  { id: 'e3', d: 'M 790 155 L 790 225 L 715 262', color: '#C25227', dur: '2.6s' },
  { id: 'e4', d: 'M 250 225 L 250 155 L 395 125', color: '#2F5D3A', dur: '2.9s' },
  { id: 'e5', d: 'M 390 268 L 595 268', color: '#C25227', dur: '2.2s' },
]

const TACTICAL_META: Record<
  string,
  { code: string; title: string; flowTag: string; handoff: string }
> = {
  ingest: {
    code: 'SYS.01',
    title: 'Scraper Orchestrator',
    flowTag: 'STAGE 01 · INGESTION',
    handoff: 'Scrapes & deduplicates -> sends raw docs to Inference',
  },
  inference: {
    code: 'SYS.02',
    title: 'Hybrid Inference Engine',
    flowTag: 'STAGE 02 · EXTRACTION',
    handoff: 'Runs INT8 ONNX & GPU batches -> emits embeddings',
  },
  clustering: {
    code: 'SYS.03',
    title: 'FAISS Signal Router',
    flowTag: 'STAGE 03 · CLUSTERING',
    handoff: 'Routes signals & clusters events -> updates storage',
  },
  mcp: {
    code: 'SYS.04',
    title: 'MCP Agent Oracle',
    flowTag: 'STAGE 04 · TOOL CALLS',
    handoff: 'Queries live ads & signals -> feeds Console chat',
  },
  platform: {
    code: 'SYS.05',
    title: 'Enterprise RBAC Console',
    flowTag: 'STAGE 05 · DELIVERY',
    handoff: 'Streams telemetry & graphs -> serves 300+ clients',
  },
}

const ACCENT_BADGE: Record<SystemNode['accent'], string> = {
  teal: 'border-[#16181A]/20 bg-[#16181A] text-white',
  mint: 'border-[#2F5D3A]/35 bg-[#E7EFE9] text-[#22472B]',
  copper: 'border-[#C25227] bg-[#C25227] text-white',
  slate: 'border-[#16181A]/20 bg-[#EAE6DD] text-[#16181A]',
}

export function InteractivePipelineGraph() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [selectedId, setSelectedId] = useState<string>(SYSTEM_NODES[1].id)
  const [autoTrace, setAutoTrace] = useState(true)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  })

  // Z-axis arrival tilt: tilts flat into the viewport as user scrolls into section
  const planeRotateX = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [11, 0, 0, -6])
  const planeZ = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [-85, 0, 0, -50])
  const planeScale = useTransform(smoothProgress, [0, 0.38, 0.72, 1], [0.95, 1, 1, 0.97])

  useEffect(() => {
    if (!autoTrace) return
    const timer = window.setInterval(() => {
      setSelectedId((prev) => {
        const idx = SYSTEM_NODES.findIndex((n) => n.id === prev)
        const nextIdx = idx === -1 ? 0 : (idx + 1) % SYSTEM_NODES.length
        return SYSTEM_NODES[nextIdx].id
      })
    }, 3200)
    return () => window.clearInterval(timer)
  }, [autoTrace])

  const selectedIndex = Math.max(
    0,
    SYSTEM_NODES.findIndex((n) => n.id === selectedId),
  )
  const selected = SYSTEM_NODES[selectedIndex] ?? SYSTEM_NODES[0]
  const selectedMeta = TACTICAL_META[selected.id] ?? {
    code: 'SYS.00',
    title: selected.label,
    flowTag: 'STAGE',
    handoff: selected.sublabel,
  }
  const activeSpinePct =
    SYSTEM_NODES.length > 1 ? (selectedIndex / (SYSTEM_NODES.length - 1)) * 100 : 0

  function handleSelectNode(id: string) {
    setSelectedId(id)
    setAutoTrace(false)
  }

  return (
    <div ref={containerRef} style={{ perspective: '1400px' }}>
      <motion.div
        style={{
          rotateX: planeRotateX,
          z: planeZ,
          scale: planeScale,
          transformStyle: 'preserve-3d',
        }}
        className="tactical-panel relative overflow-hidden p-4 sm:p-6"
      >
        {/* Top Terracotta & Palm Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#D6D1C7] pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center bg-[#C25227] text-white">
              <Activity className="h-3.5 w-3.5" />
            </span>
            <div>
              <p className="font-mono text-[10px] font-semibold tracking-[0.18em] text-[#2F5D3A] uppercase">
                SYSTEM WORKFLOW // CLICK ANY STEP
              </p>
              <h3 className="font-tactical-display text-sm font-bold text-[#16181A] sm:text-base">
                How the Production Pipeline Works
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAutoTrace((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition ${
              autoTrace
                ? 'border-[#C25227] bg-[#C25227] text-white'
                : 'border-[#16181A]/20 bg-[#EFECE6] text-[#16181A] hover:border-[#C25227]'
            }`}
          >
            {autoTrace ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{autoTrace ? 'Auto-Play: ON' : 'Resume Auto-Play'}</span>
          </button>
        </div>

        {/* Desktop Interactive Blueprint Schematic */}
        <div
          className="relative hidden h-[370px] w-full overflow-hidden border border-[#D6D1C7] bg-[#F6F4EF] lg:block xl:h-[405px]"
          style={{ perspective: '1000px' }}
        >
          {/* Subtle Architectural Grid + Diagonal Terracotta Band */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(22, 24, 26, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(22, 24, 26, 0.04) 1px, transparent 1px)',
              backgroundSize: '28px 28px',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-12 h-[540px] w-48 rotate-[24deg] bg-[#C25227]/[0.07]"
          />

          {/* Animated SVG Signal Conduits */}
          <svg
            viewBox="0 0 920 350"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            {/* Background Radar Circle */}
            <circle
              cx="460"
              cy="175"
              r="142"
              fill="none"
              stroke="#2F5D3A"
              strokeOpacity="0.12"
              strokeDasharray="4 6"
            />
            {EDGES.map((edge) => (
              <g key={edge.id}>
                <path
                  d={edge.d}
                  fill="none"
                  stroke="#16181A"
                  strokeOpacity="0.18"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                {/* Moving Signal Packet */}
                <circle r="4.5" fill={edge.color}>
                  <animateMotion dur={edge.dur} repeatCount="indefinite" path={edge.d} />
                </circle>
                {/* Trailing Pulse Ring */}
                <circle r="8" fill="none" stroke={edge.color} strokeOpacity="0.4" strokeWidth="1.5">
                  <animateMotion dur={edge.dur} repeatCount="indefinite" path={edge.d} />
                </circle>
              </g>
            ))}
          </svg>

          {/* Nodes positioned along the schematic with Z-depth pop on active */}
          {SYSTEM_NODES.map((node, index) => {
            const isSelected = node.id === selectedId
            const meta = TACTICAL_META[node.id] ?? { code: `SYS.0${index + 1}`, title: node.label }

            return (
              <motion.button
                key={node.id}
                type="button"
                onClick={() => handleSelectNode(node.id)}
                animate={{
                  y: isSelected ? -4 : [0, index % 2 === 0 ? -2.5 : 2.5, 0],
                  scale: isSelected ? 1.035 : 1,
                }}
                transition={{
                  y: isSelected
                    ? { duration: 0.25 }
                    : { duration: 3.6 + index * 0.4, repeat: Infinity, ease: 'easeInOut' },
                  scale: { duration: 0.2 },
                }}
                whileHover={{ scale: 1.04, y: -3 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transformStyle: 'preserve-3d',
                }}
                className={`absolute w-[23%] min-w-[205px] max-w-[285px] border p-3.5 text-left transition-colors ${
                  isSelected
                    ? 'z-20 border-[#C25227] bg-[#16181A] text-white shadow-[8px_8px_0_0_rgba(194,82,39,0.92)]'
                    : 'z-10 border-[#CFC9BE] bg-[#FAF8F5]/95 text-[#16181A] shadow-[4px_4px_0_0_rgba(22,24,26,0.08)] hover:border-[#2F5D3A]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[10px] font-bold tracking-wider ${
                      isSelected ? 'text-[#E2794E]' : 'text-[#C25227]'
                    }`}
                  >
                    {meta.code}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold ${
                      isSelected
                        ? 'border-white/20 bg-white/10 text-white'
                        : ACCENT_BADGE[node.accent]
                    }`}
                  >
                    {node.metric}
                  </span>
                </div>

                <div className="mt-2 font-tactical-display text-sm font-bold leading-snug">
                  {meta.title}
                </div>
                <div
                  className={`mt-1 truncate font-mono text-[11px] ${
                    isSelected ? 'text-zinc-300' : 'text-[#5C615D]'
                  }`}
                >
                  {node.sublabel}
                </div>
              </motion.button>
            )
          })}
        </div>

        {/* Mobile & Tablet Kinetic Vertical Bus Workflow (< lg) */}
        <div className="space-y-4 lg:hidden">
          {/* Compact Top Stepper Bar */}
          <div className="flex items-center justify-between gap-1.5 border border-[#D6D1C7] bg-[#F6F4EF] p-2">
            {SYSTEM_NODES.map((node, index) => {
              const isSelected = node.id === selectedId
              const isPast = index < selectedIndex
              return (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => handleSelectNode(node.id)}
                  className="relative flex flex-1 items-center justify-center py-1.5 font-mono text-[11px] font-bold"
                >
                  {isSelected && (
                    <motion.span
                      layoutId="mobilePipelineStep"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 bg-[#C25227]"
                    />
                  )}
                  <span
                    className={`relative z-10 ${
                      isSelected
                        ? 'text-white'
                        : isPast
                          ? 'text-[#2F5D3A]'
                          : 'text-[#16181A]/55'
                    }`}
                  >
                    0{index + 1}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Vertical Kinetic Signal Spine + Branching Stage Cards */}
          <div className="relative pl-9 sm:pl-12">
            {/* Continuous Background Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-3.5 w-0.5 border-l-2 border-dashed border-[#16181A]/20 sm:left-5"
            />

            {/* Animated Active Progress Beam along Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-3.5 w-0.5 sm:left-5"
            >
              <motion.div
                animate={{ height: `${activeSpinePct}%` }}
                transition={{ type: 'spring', stiffness: 140, damping: 24 }}
                className="w-full bg-[#C25227]"
              />
            </div>

            {/* Continuously Streaming Data Packets Descending Spine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 bottom-7 left-[10px] w-2.5 overflow-hidden sm:left-[16px]"
            >
              {[0, 1.4, 2.8].map((delay, idx) => (
                <motion.span
                  key={delay}
                  initial={{ top: '-4%', opacity: 0 }}
                  animate={{ top: ['0%', '100%'], opacity: [0, 1, 1, 0] }}
                  transition={{
                    duration: 4.2,
                    delay,
                    repeat: Infinity,
                    ease: 'linear',
                  }}
                  className={`absolute left-0 h-2.5 w-2.5 rounded-full shadow-sm ${
                    idx % 2 === 0 ? 'bg-[#C25227]' : 'bg-[#2F5D3A]'
                  }`}
                />
              ))}
            </div>

            <div className="space-y-3">
              {SYSTEM_NODES.map((node, index) => {
                const isSelected = node.id === selectedId
                const isUpstream = index < selectedIndex
                const meta = TACTICAL_META[node.id] ?? {
                  code: `SYS.0${index + 1}`,
                  title: node.label,
                  flowTag: `STAGE 0${index + 1}`,
                  handoff: node.sublabel,
                }

                return (
                  <div key={node.id} className="relative">
                    {/* Spine Junction Node + Radar Ping */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-1/2 -left-9 flex -translate-y-1/2 items-center sm:-left-12"
                    >
                      <div className="relative flex h-7 w-7 items-center justify-center sm:h-9 sm:w-9">
                        {isSelected && (
                          <motion.span
                            animate={{ scale: [1, 1.9], opacity: [0.65, 0] }}
                            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute inset-0 rounded-full border-2 border-[#C25227]"
                          />
                        )}
                        <span
                          className={`relative z-10 flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors sm:h-5 sm:w-5 ${
                            isSelected
                              ? 'border-[#C25227] bg-[#C25227]'
                              : isUpstream
                                ? 'border-[#2F5D3A] bg-[#2F5D3A]'
                                : 'border-[#16181A]/35 bg-[#FAF8F5]'
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              isSelected || isUpstream ? 'bg-white' : 'bg-[#16181A]/40'
                            }`}
                          />
                        </span>
                      </div>

                      {/* Horizontal Branch Tap Line + Active Injection Pulse */}
                      <div className="relative h-0.5 w-2.5 bg-[#16181A]/20 sm:w-3.5">
                        {isSelected && (
                          <motion.span
                            animate={{ x: [0, 10], opacity: [1, 0] }}
                            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeOut' }}
                            className="absolute -top-[3px] left-0 h-2 w-2 rounded-full bg-[#C25227]"
                          />
                        )}
                      </div>
                    </div>

                    {/* Interactive Stage Card */}
                    <motion.button
                      type="button"
                      onClick={() => handleSelectNode(node.id)}
                      animate={{
                        x: isSelected ? 4 : 0,
                        scale: isSelected ? 1.01 : 1,
                      }}
                      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                      whileTap={{ scale: 0.99 }}
                      className={`relative w-full overflow-hidden border p-3.5 text-left transition-colors sm:p-4 ${
                        isSelected
                          ? 'border-[#C25227] bg-[#16181A] text-white shadow-[5px_5px_0_0_#C25227]'
                          : 'border-[#D6D1C7] bg-[#FAF8F5] text-[#16181A] hover:border-[#2F5D3A]'
                      }`}
                    >
                      {/* Active Processing Signal Sweep inside Card */}
                      {isSelected && (
                        <motion.div
                          aria-hidden="true"
                          animate={{ x: ['-100%', '220%'] }}
                          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
                          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-[#C25227]/20 to-transparent"
                        />
                      )}

                      <div className="relative flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`font-mono text-[10px] font-bold tracking-wider ${
                                isSelected ? 'text-[#E2794E]' : 'text-[#C25227]'
                              }`}
                            >
                              {meta.code}
                            </span>
                            <span
                              className={`font-mono text-[10px] ${
                                isSelected ? 'text-[#B8DFC2]' : 'text-[#2F5D3A]'
                              }`}
                            >
                              {meta.flowTag}
                            </span>
                          </div>

                          <div className="font-tactical-display text-base font-bold leading-snug">
                            {meta.title}
                          </div>

                          <div
                            className={`flex items-center gap-1.5 font-mono text-[11px] ${
                              isSelected ? 'text-zinc-300' : 'text-[#5C615D]'
                            }`}
                          >
                            <ArrowRight
                              className={`h-3 w-3 shrink-0 ${
                                isSelected ? 'text-[#E2794E]' : 'text-[#2F5D3A]'
                              }`}
                            />
                            <span className="truncate">{meta.handoff}</span>
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center justify-between gap-2 sm:flex-col sm:items-end">
                          <span
                            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
                              isSelected
                                ? 'border-white/20 bg-white/10 text-white'
                                : ACCENT_BADGE[node.accent]
                            }`}
                          >
                            {node.metric}
                          </span>
                          <span
                            className={`font-mono text-[10px] ${
                              isSelected ? 'text-zinc-400' : 'text-[#5C615D]'
                            }`}
                          >
                            {node.stack.slice(0, 2).join(' · ')}
                          </span>
                        </div>
                      </div>
                    </motion.button>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Selected Node Specification Drawer */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
            className="mt-4 border-l-4 border-[#C25227] bg-[#16181A] p-4 text-white sm:p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 text-[#E2794E]" />
                <span className="font-mono text-xs font-bold text-[#E2794E]">
                  {selectedMeta.code}
                </span>
                <span className="font-tactical-display text-base font-bold text-white">
                  {selectedMeta.title}
                </span>
                <span className="rounded-full bg-[#2F5D3A]/40 px-2.5 py-0.5 font-mono text-[11px] text-[#B8DFC2]">
                  {selected.metric}
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {selected.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <p className="mt-3 font-tactical-body text-sm leading-relaxed text-zinc-300">
              {selected.details}
            </p>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
