import { Link, useLocation } from 'react-router-dom'
import { Crosshair, Terminal } from 'lucide-react'

export function RouteSwitcher() {
  const { pathname } = useLocation()
  const isCanvas = pathname.startsWith('/canvas')

  return (
    <nav
      aria-label="Theme Version Switcher"
      className={`fixed bottom-4 left-1/2 z-50 flex max-w-[calc(100vw-1.5rem)] -translate-x-1/2 items-center gap-1 p-1.5 backdrop-blur-xl sm:bottom-5 ${
        isCanvas
          ? 'rounded-full border border-[#16181A]/20 bg-[#16181A]/95 shadow-[0_14px_34px_rgba(22,24,26,0.28)]'
          : 'rounded-full border border-white/15 bg-zinc-950/80 shadow-[0_12px_40px_rgba(0,0,0,0.65)]'
      }`}
    >
      <Link
        to="/obsidian"
        className={`inline-flex items-center gap-1.5 whitespace-nowrap px-3 py-1.5 font-mono text-[11px] transition sm:px-3.5 sm:text-xs ${
          !isCanvas
            ? 'rounded-full bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/40'
            : 'rounded-full text-zinc-400 hover:text-white'
        }`}
      >
        <Terminal className="h-3.5 w-3.5 shrink-0" />
        <span>v1 · Obsidian</span>
      </Link>
      <Link
        to="/canvas"
        className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 font-mono text-[11px] font-semibold tracking-wide transition sm:px-3.5 sm:text-xs ${
          isCanvas
            ? 'bg-[#C25227] text-white shadow-[0_0_16px_rgba(194,82,39,0.45)]'
            : 'text-zinc-400 hover:text-zinc-100'
        }`}
      >
        <Crosshair className="h-3.5 w-3.5 shrink-0" />
        <span>v2 · Canvas</span>
      </Link>
    </nav>
  )
}
