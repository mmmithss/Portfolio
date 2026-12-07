import { type MouseEvent, type ReactNode, useRef, useState } from 'react'

interface SpotlightCardProps {
  children: ReactNode
  className?: string
  glowColor?: string
}

export function SpotlightCard({
  children,
  className = '',
  glowColor = 'rgba(52, 211, 153, 0.14)',
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 0, y: 0, active: false })

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    setPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    })
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setPos((prev) => ({ ...prev, active: false }))}
      className={`relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900/55 backdrop-blur-md transition-colors hover:border-white/20 ${className}`}
    >
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: pos.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${pos.x}px ${pos.y}px, ${glowColor}, transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  )
}
