import { useEffect, useRef } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import Lenis from 'lenis'
import { CustomCursor } from './components/CustomCursor'
import { RouteSwitcher } from './components/RouteSwitcher'
import { CanvasPortfolio } from './pages/CanvasPortfolio'
import { ObsidianPortfolio } from './pages/ObsidianPortfolio'

function AppShell() {
  const { pathname } = useLocation()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.1,
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    function raf(time: number) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }

    rafId = requestAnimationFrame(raf)
    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    lenisRef.current?.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <CustomCursor />
      <Routes>
        <Route path="/" element={<Navigate to="/obsidian" replace />} />
        <Route path="/obsidian" element={<ObsidianPortfolio />} />
        <Route path="/canvas" element={<CanvasPortfolio />} />
        <Route path="*" element={<Navigate to="/obsidian" replace />} />
      </Routes>
      <RouteSwitcher />
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

export default App
