import { type MouseEvent, useEffect, useRef, useState } from 'react'
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'
import { PROFILE } from '../data/portfolio'

/**
 * Redesigned tactical showcase portrait for /portfolio:
 * - Layered along the Z-axis (background reticle -> portrait plane -> foreground HUD badges)
 * - Scroll-reactive Z-depth recession & parallax separation
 * - Keeps desktop behavior side-by-side, while staying solid longer on vertically stacked smaller screens
 * - Strictly non-draggable and non-copyable via pointer-events lock, protective shield, and drag/context guards
 */
export function TacticalPortrait() {
  const stageRef = useRef<HTMLDivElement>(null)
  const [isDesktop, setIsDesktop] = useState(true)

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const sync = () => setIsDesktop(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])

  const { scrollY } = useScroll()
  const { scrollYProgress: mobileProgress } = useScroll({
    target: stageRef,
    offset: ['start end', 'end start'],
  })

  const smoothScroll = useSpring(scrollY, {
    stiffness: 85,
    damping: 20,
    mass: 0.9,
  })
  const smoothMobile = useSpring(mobileProgress, {
    stiffness: 90,
    damping: 22,
  })

  // Desktop side-by-side Z-axis scroll choreography
  const desktopStageZ = useTransform(smoothScroll, [0, 260, 520], [0, -55, -140])
  const desktopStageY = useTransform(smoothScroll, [0, 260, 520], [0, 22, 64])
  const desktopStageRotateX = useTransform(smoothScroll, [0, 260, 520], [0, 7, 15])
  const desktopStageOpacity = useTransform(smoothScroll, [0, 240, 480], [1, 0.92, 0.2])

  // Mobile/Tablet stacked Z-axis choreography: stays 100% solid & crisp while in view, fades only as it leaves top
  const mobileStageZ = useTransform(smoothMobile, [0, 0.72, 1], [0, 0, -90])
  const mobileStageY = useTransform(smoothMobile, [0, 0.72, 1], [0, 0, 36])
  const mobileStageRotateX = useTransform(smoothMobile, [0, 0.72, 1], [0, 0, 10])
  const mobileStageOpacity = useTransform(smoothMobile, [0, 0.76, 1], [1, 1, 0.35])

  const stageZ = isDesktop ? desktopStageZ : mobileStageZ
  const stageY = isDesktop ? desktopStageY : mobileStageY
  const stageRotateX = isDesktop ? desktopStageRotateX : mobileStageRotateX
  const stageOpacity = isDesktop ? desktopStageOpacity : mobileStageOpacity

  // Independent Z-plane offsets that separate foreground & background elements on scroll
  const backReticleZ = useTransform(smoothScroll, [0, 420], [-55, -120])
  const backReticleRotate = useTransform(smoothScroll, [0, 500], [0, 42])
  const frontBadgeZ = useTransform(smoothScroll, [0, 420], [48, 95])
  const frontBadgeY = useTransform(smoothScroll, [0, 420], [0, -18])

  // Interactive pointer 3D tilt
  const tiltXRaw = useMotionValue(0)
  const tiltYRaw = useMotionValue(0)
  const tiltX = useSpring(tiltXRaw, { stiffness: 160, damping: 20 })
  const tiltY = useSpring(tiltYRaw, { stiffness: 160, damping: 20 })

  function handlePointerMove(e: MouseEvent<HTMLDivElement>) {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    tiltYRaw.set(nx * 10)
    tiltXRaw.set(-ny * 10)
  }

  function handlePointerLeave() {
    tiltXRaw.set(0)
    tiltYRaw.set(0)
  }

  return (
    <div
      ref={stageRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      onDragStart={(e) => e.preventDefault()}
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
      className="no-drag-copy relative mx-auto w-full max-w-[330px] sm:max-w-[370px] lg:mx-0 lg:max-w-[390px] 2xl:max-w-[430px]"
      style={{ perspective: '1200px' }}
    >
      <motion.div
        style={{
          z: stageZ,
          y: stageY,
          rotateX: stageRotateX,
          opacity: stageOpacity,
          transformStyle: 'preserve-3d',
        }}
        className="relative"
      >
        <motion.div
          style={{
            rotateX: tiltX,
            rotateY: tiltY,
            transformStyle: 'preserve-3d',
          }}
          className="relative py-4"
        >
          {/* BACK Z-PLANE: Concentric Botanical Green & Terracotta Target Reticle */}
          <motion.div
            aria-hidden="true"
            style={{ z: backReticleZ, rotate: backReticleRotate }}
            className="pointer-events-none absolute -top-6 -right-6 h-44 w-44 sm:-right-8 sm:h-52 sm:w-52"
          >
            <svg viewBox="0 0 180 180" className="h-full w-full">
              <circle
                cx="90"
                cy="90"
                r="78"
                fill="none"
                stroke="#2F5D3A"
                strokeOpacity="0.3"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
              <circle
                cx="90"
                cy="90"
                r="54"
                fill="none"
                stroke="#C25227"
                strokeOpacity="0.6"
                strokeWidth="2"
              />
              <circle
                cx="90"
                cy="90"
                r="26"
                fill="none"
                stroke="#16181A"
                strokeOpacity="0.35"
                strokeWidth="1.5"
              />
              <circle cx="90" cy="90" r="8" fill="#C25227" />
              <line x1="90" y1="0" x2="90" y2="180" stroke="#16181A" strokeOpacity="0.16" />
              <line x1="0" y1="90" x2="180" y2="90" stroke="#16181A" strokeOpacity="0.16" />
            </svg>
          </motion.div>

          {/* BACK Z-PLANE: Offset Terracotta Diagonal Frame Plate */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-28px)' }}
            className="pointer-events-none absolute inset-x-4 top-8 bottom-6 -skew-x-3 border-2 border-[#2F5D3A] bg-[#2F5D3A]/10"
          />

          {/* MID Z-PLANE: Vertical Oversized Tactical Typography */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(18px)', writingMode: 'vertical-rl' }}
            className="no-drag-copy pointer-events-none absolute top-5 -right-2 z-10 hidden font-tactical-condensed text-3xl font-extrabold tracking-[0.14em] text-[#16181A]/18 uppercase sm:block"
          >
            MN // PORTFOLIO
          </div>

          {/* MAIN PORTRAIT CONTAINER (Strictly non-draggable & non-copyable) */}
          <div
            style={{
              transform: 'translateZ(0px)',
              clipPath:
                'polygon(18px 0, 100% 0, 100% calc(100% - 18px), calc(100% - 18px) 100%, 0 100%, 0 18px)',
            }}
            className="no-drag-copy relative overflow-hidden border border-[#16181A]/20 bg-[#16181A] p-2 shadow-[12px_14px_0_0_rgba(194,82,39,0.92)]"
          >
            {/* Top micro-header inside frame */}
            <div className="mb-2 flex items-center justify-between px-2 pt-0.5 font-mono text-[10px] tracking-widest text-zinc-400">
              <span className="inline-flex items-center gap-1.5 text-[#FAF8F5]">
                <span className="h-1.5 w-1.5 animate-pulse bg-[#5A9367]" />
                MITHILESH // BLR
              </span>
              <span className="text-[#E2794E]">ACTIVE</span>
            </div>

            {/* Protected Media Box */}
            <div
              onDragStart={(e) => e.preventDefault()}
              onContextMenu={(e) => e.preventDefault()}
              onMouseDown={(e) => {
                if (e.detail > 1) e.preventDefault()
              }}
              style={{
                clipPath:
                  'polygon(12px 0, 100% 0, 100% calc(100% - 12px), calc(100% - 12px) 100%, 0 100%, 0 12px)',
              }}
              className="no-drag-copy relative aspect-[4/4.2] w-full overflow-hidden bg-[#232622]"
            >
              <img
                src={PROFILE.avatarSrc}
                alt={PROFILE.name}
                draggable={false}
                loading="eager"
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                className="no-drag-copy pointer-events-none h-full w-full object-cover object-[50%_82%]"
              />

              {/* Diagonal terracotta corner accent */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-8 -bottom-8 h-24 w-24 rotate-45 bg-[#C25227]/85"
              />

              {/* Bottom gradient legibility bar */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#16181A]/85 via-[#16181A]/35 to-transparent"
              />

              {/* Transparent Physical Anti-Drag / Anti-Copy Shield */}
              <div
                aria-hidden="true"
                onDragStart={(e) => e.preventDefault()}
                onContextMenu={(e) => e.preventDefault()}
                onCopy={(e) => e.preventDefault()}
                className="no-drag-copy absolute inset-0 z-20 bg-transparent"
              />
            </div>

            {/* Bottom Spec Strip */}
            <div className="mt-2 flex items-center justify-between px-2 pb-1 font-mono text-[10px] text-zinc-300">
              <span>LAT 12.97° N</span>
            </div>
          </div>

          {/* FRONT Z-PLANE: Floating 4-Point Stars & Dark Pill Badge */}
          <motion.div
            style={{ z: frontBadgeZ, y: frontBadgeY }}
            className="pointer-events-none absolute -top-1 left-2 z-30 flex items-center gap-1.5 rounded-full border border-[#16181A]/15 bg-[#FAF8F5] px-3 py-1 shadow-sm"
          >
            <span className="text-xs leading-none text-[#16181A]">✦</span>
            <span className="text-xs leading-none text-[#C25227]">✦</span>
            <span className="text-xs leading-none text-[#2F5D3A]">✦</span>
            <span className="ml-1 font-mono text-[10px] font-semibold tracking-wider text-[#16181A]">
              PROFILE
            </span>
          </motion.div>

          <motion.div
            style={{ z: frontBadgeZ, y: frontBadgeY }}
            className="pointer-events-none absolute -bottom-2 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-[#16181A] px-4 py-1.5 font-mono text-[10px] font-semibold tracking-[0.16em] text-[#FAF8F5] shadow-md uppercase"
          >
            SOFTWARE ENGINEER
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  )
}
