import { motion, useScroll, useSpring, useTransform } from 'motion/react'
import { PROFILE } from '../data/portfolio'

interface ScrollPortraitProps {
  variant: 'obsidian' | 'canvas'
  shape?: 'rounded' | 'circle'
  align?: 'center' | 'left' | 'right'
}

export function ScrollPortrait({
  variant,
  shape = 'rounded',
  align = 'center',
}: ScrollPortraitProps) {
  const { scrollY } = useScroll()

  // Delayed spring response: trails behind user scroll, readjusts smoothly, then fades away
  const delayedScroll = useSpring(scrollY, {
    stiffness: 70,
    damping: 18,
    mass: 1.05,
  })

  const isLeft = align === 'left'
  const y = useTransform(delayedScroll, [0, 180, 380], [0, 34, 92])
  const x = useTransform(delayedScroll, [0, 180, 380], [0, isLeft ? -12 : 12, isLeft ? -28 : 28])
  const scale = useTransform(delayedScroll, [0, 150, 380], [1, 0.95, 0.72])
  const rotate = useTransform(delayedScroll, [0, 160, 380], [0, isLeft ? 2.5 : -2.5, isLeft ? -5 : 5])
  const opacity = useTransform(delayedScroll, [0, 160, 340], [1, 0.85, 0])
  const blur = useTransform(delayedScroll, [180, 360], ['blur(0px)', 'blur(10px)'])

  const accentBorder =
    variant === 'obsidian'
      ? 'border-emerald-400/30 shadow-[0_0_50px_-12px_rgba(52,211,153,0.35)]'
      : 'border-2 border-teal-400/55 shadow-[0_0_45px_-10px_rgba(45,212,191,0.4)]'

  const badgeAccent =
    variant === 'obsidian'
      ? 'text-emerald-300 border-emerald-400/30 bg-emerald-950/80'
      : 'text-orange-300 border-orange-400/50 bg-[#11191d] font-pixel'

  const alignClass =
    align === 'left'
      ? 'mx-auto lg:mx-0'
      : align === 'right'
        ? 'mx-auto lg:mx-0 lg:ml-auto'
        : 'mx-auto lg:mx-0'

  if (shape === 'circle') {
    return (
      <motion.div
        style={{ y, x, scale, rotate, opacity, filter: blur }}
        className={`relative w-36 shrink-0 select-none sm:w-44 lg:w-48 2xl:w-56 ${alignClass}`}
      >
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="pointer-events-none absolute -inset-3 rounded-full border-2 border-dashed border-orange-400/35"
        />

        <motion.div
          animate={{ opacity: [0.3, 0.65, 0.3], scale: [0.97, 1.04, 0.97] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute -inset-1 rounded-full bg-teal-400/20 blur-xl"
        />

        <motion.div
          animate={{ y: [0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
          className={`relative rounded-full bg-[#131b1f] p-2 ${accentBorder}`}
        >
          <div className="relative overflow-hidden rounded-full bg-[#090d0f]">
            <img
              src={PROFILE.avatarSrc}
              alt={PROFILE.name}
              className="aspect-square w-full rounded-full object-cover"
            />
            <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#090d0f]/65 via-transparent to-transparent" />
          </div>

          <span
            className={`absolute -bottom-2.5 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-none border px-2.5 py-0.5 text-[10px] shadow-[2px_2px_0_0_rgba(0,0,0,0.85)] ${badgeAccent}`}
          >
            <span className="h-1.5 w-1.5 animate-pulse bg-orange-400" />
            LVL 24 · BLR
          </span>
        </motion.div>
      </motion.div>
    )
  }

  return (
    <motion.div
      style={{ y, x, scale, rotate, opacity, filter: blur }}
      className={`relative w-48 shrink-0 select-none sm:w-56 lg:w-64 2xl:w-72 ${alignClass}`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
        className="pointer-events-none absolute -inset-3 rounded-[34px] border border-dashed border-white/15"
      />

      <motion.div
        animate={{ opacity: [0.35, 0.7, 0.35], scale: [0.98, 1.03, 0.98] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -inset-1 rounded-[30px] bg-emerald-500/20 blur-xl"
      />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
        className={`relative overflow-hidden rounded-[26px] border bg-zinc-900/80 p-2 backdrop-blur-xl ${accentBorder}`}
      >
        <div className="relative overflow-hidden rounded-[20px] bg-zinc-950">
          <img
            src={PROFILE.avatarSrc}
            alt={PROFILE.name}
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
            className="aspect-square w-full object-cover object-[50%_82%]"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
        </div>

        <div className="mt-2 flex items-center justify-between px-1.5 pb-0.5 font-mono text-[10px]">
          <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 ${badgeAccent}`}>
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
            SCROLL REACTIVE
          </span>
          <span className="text-zinc-500">BLR · IN</span>
        </div>
      </motion.div>
    </motion.div>
  )
}
