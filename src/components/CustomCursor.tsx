import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion, useMotionValue, useSpring } from 'motion/react'

export function CustomCursor() {
  const { pathname } = useLocation()
  const isPortfolio = pathname.startsWith('/mithilesh') || pathname === '/'

  const [finePointer, setFinePointer] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hovered, setHovered] = useState(false)
  const [pressed, setPressed] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)
  const trailX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.4 })
  const trailY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.4 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const sync = () => setFinePointer(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  const active = isPortfolio && finePointer

  useEffect(() => {
    document.body.classList.toggle('has-custom-cursor', active)
    return () => {
      document.body.classList.remove('has-custom-cursor')
    }
  }, [active])

  useEffect(() => {
    if (!active) return

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!visible) setVisible(true)

      const target = e.target as HTMLElement | null
      setHovered(Boolean(target?.closest('a, button, [role="button"], input, textarea, select')))
    }

    const handleDown = () => setPressed(true)
    const handleUp = () => setPressed(false)
    const handleLeave = () => setVisible(false)
    const handleEnter = () => setVisible(true)

    window.addEventListener('mousemove', handleMove, { passive: true })
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
    }
  }, [active, mouseX, mouseY, visible])

  if (!active) return null

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-[100] transition-opacity duration-150 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Lagged target ring trailing behind pointer */}
      <motion.div
        style={{ x: trailX, y: trailY }}
        animate={{
          scale: pressed ? 0.8 : hovered ? 1.45 : 1,
          opacity: hovered ? 0.9 : 0.45,
          rotate: hovered ? 45 : 0,
        }}
        transition={{ duration: 0.16 }}
        className="fixed -top-2.5 -left-2.5 h-6 w-6 rounded-full border border-[#2F5D3A]/80"
      >
        <span className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#16181A]" />
      </motion.div>

      {/* Sharp Tactical Chevron Cursor (tip anchored cleanly at 0,0) */}
      <motion.div
        style={{ x: mouseX, y: mouseY }}
        animate={{
          scale: pressed ? 0.85 : hovered ? 1.12 : 1,
        }}
        transition={{ duration: 0.1 }}
        className="fixed top-0 left-0 origin-top-left"
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          style={{
            filter: hovered
              ? 'drop-shadow(0 2px 6px rgba(194, 82, 39, 0.48))'
              : 'drop-shadow(0 1px 2px rgba(22, 24, 26, 0.35))',
          }}
        >
          <path
            d="M2.5 2.5L19.5 9.5L11.8 12.2L9.2 19.8L2.5 2.5Z"
            fill="#16181A"
            stroke="#FAF8F5"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="9.2" cy="9.2" r="2.1" fill="#C25227" />
        </svg>
      </motion.div>
    </div>
  )
}
