import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from 'motion/react'
import { Activity, ChevronDown, Pause, Play, ShieldCheck } from 'lucide-react'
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
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(SYSTEM_NODES[0].id)
  const [autoTrace, setAutoTrace] = useState(true)

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 22,
  })

  // Z-axis arrival settle: flattens cleanly into view and locks steady while inspecting
  const planeRotateX = useTransform(smoothProgress, [0, 0.26, 1], [8, 0, 0])
  const planeZ = useTransform(smoothProgress, [0, 0.26, 1], [-45, 0, 0])
  const planeScale = useTransform(smoothProgress, [0, 0.26, 1], [0.97, 1, 1])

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

  const selected = SYSTEM_NODES.find((n) => n.id === selectedId) ?? SYSTEM_NODES[0]
  const selectedMeta = TACTICAL_META[selected.id] ?? {
    code: 'SYS.00',
    title: selected.label,
    flowTag: 'STAGE',
    handoff: selected.sublabel,
  }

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
            className={`hidden items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold transition lg:inline-flex ${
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

        {/* Mobile / Tablet Single-Open Inline Accordion (< lg) */}
        <div className="space-y-2.5 lg:hidden">
          {SYSTEM_NODES.map((node, index) => {
            const isOpen = mobileOpenId === node.id
            const meta = TACTICAL_META[node.id] ?? { code: `SYS.0${index + 1}`, title: node.label }
            return (
              <div
                key={node.id}
                className={`border transition ${
                  isOpen
                    ? 'border-[#C25227] bg-[#16181A] text-white shadow-[4px_4px_0_0_#C25227]'
                    : 'border-[#D6D1C7] bg-[#FAF8F5] text-[#16181A] hover:border-[#2F5D3A]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setMobileOpenId((prev) => (prev === node.id ? null : node.id))}
                  className="w-full p-3.5 text-left"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono text-[10px] font-bold ${
                        isOpen ? 'text-[#E2794E]' : 'text-[#C25227]'
                      }`}
                    >
                      {meta.code}
                    </span>
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold ${
                          isOpen ? 'bg-white/15 text-white' : 'bg-[#EAE6DD] text-[#16181A]'
                        }`}
                      >
                        {node.metric}
                      </span>
                      <motion.span animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                        <ChevronDown
                          className={`h-3.5 w-3.5 ${isOpen ? 'text-[#E2794E]' : 'text-[#5C615D]'}`}
                        />
                      </motion.span>
                    </div>
                  </div>
                  <div className="mt-1.5 font-tactical-display text-sm font-bold">
                    {meta.title}
                  </div>
                  <div
                    className={`mt-0.5 font-mono text-[11px] ${
                      isOpen ? 'text-zinc-300' : 'text-[#5C615D]'
                    }`}
                  >
                    {node.sublabel}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-white/15 px-3.5 pb-4 pt-3">
                        <p className="font-tactical-body text-sm leading-relaxed text-zinc-300">
                          {node.details}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-1.5">
                          {node.stack.map((tech) => (
                            <span
                              key={tech}
                              className="border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-zinc-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>

        {/* Desktop Selected Node Specification Drawer (lg+) */}
        <motion.div
          key={selected.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-4 hidden border-l-4 border-[#C25227] bg-[#16181A] p-4 text-white sm:p-5 lg:block"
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
      </motion.div>
    </div>
  )
}
