import {
  ArrowUp,
  Briefcase,
  Compass,
  FileDown,
  FolderGit2,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Wrench,
  type LucideIcon,
} from 'lucide-react'
import { PROFILE } from '../data/portfolio'

export interface SideSectionItem {
  href: string
  label: string
  icon: 'tools' | 'approach' | 'experience' | 'projects' | 'education'
}

interface SideNavRailsProps {
  variant?: 'obsidian' | 'canvas'
  sections: SideSectionItem[]
  onOpenContact?: () => void
}

const ICON_MAP: Record<SideSectionItem['icon'], LucideIcon> = {
  tools: Wrench,
  approach: Compass,
  experience: Briefcase,
  projects: FolderGit2,
  education: GraduationCap,
}

const SOCIAL_LINKS = [
  { href: PROFILE.github, label: 'GitHub', icon: Github, external: true },
  { href: PROFILE.linkedin, label: 'LinkedIn', icon: Linkedin, external: true },
  { href: `mailto:${PROFILE.email}`, label: 'Email', icon: Mail, external: false },
]

/**
 * Split edge-anchored navigation:
 * - Left rail: section anchors (icons only, slides open to the right on hover)
 * - Right rail: social/contact links (icons only, slides open to the left on hover)
 * - Compact floating corner icons on small mobile (< sm) with no full-width top bar
 */
export function SideNavRails({ variant = 'canvas', sections, onOpenContact }: SideNavRailsProps) {
  const isCanvas = variant === 'canvas'

  const itemBase = isCanvas
    ? 'border border-[#16181A]/20 bg-[#FAF8F5]/95 text-[#16181A] shadow-[3px_3px_0_0_rgba(22,24,26,0.12)] hover:border-[#C25227] hover:bg-[#16181A] hover:text-white'
    : 'border border-white/15 bg-zinc-950/85 text-zinc-300 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl hover:border-emerald-400/50 hover:text-emerald-300'

  const accentIcon = isCanvas
    ? 'text-[#C25227] group-hover/rail:text-[#E2794E]'
    : 'text-emerald-400'

  const labelFont = isCanvas ? 'font-mono text-[11px] font-semibold' : 'font-mono text-[11px]'

  const mobileShell = isCanvas
    ? 'border border-[#16181A]/20 bg-[#FAF8F5]/92 text-[#16181A] shadow-sm backdrop-blur-md'
    : 'border border-white/15 bg-zinc-950/85 text-zinc-200 backdrop-blur-xl'

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* LEFT SIDE RAIL: Section navigation (desktop & tablet sm+) */}
      <nav
        aria-label="Section Navigation"
        className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col items-start gap-2 sm:flex lg:left-4"
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className={`group/rail flex h-10 max-w-[40px] items-center overflow-hidden rounded-full transition-all duration-200 ease-out hover:max-w-[160px] focus-visible:max-w-[160px] ${itemBase}`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center">
            <ArrowUp className={`h-4 w-4 transition-colors ${accentIcon}`} />
          </span>
          <span className={`whitespace-nowrap pr-3.5 ${labelFont}`}>Top · MN</span>
        </button>

        {sections.map((sec) => {
          const Icon = ICON_MAP[sec.icon]
          return (
            <a
              key={sec.href}
              href={sec.href}
              aria-label={sec.label}
              className={`group/rail flex h-10 max-w-[40px] items-center overflow-hidden rounded-full transition-all duration-200 ease-out hover:max-w-[180px] focus-visible:max-w-[180px] ${itemBase}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Icon className={`h-4 w-4 transition-colors ${accentIcon}`} />
              </span>
              <span className={`whitespace-nowrap pr-3.5 ${labelFont}`}>{sec.label}</span>
            </a>
          )
        })}
      </nav>

      {/* RIGHT SIDE RAIL: Social, Contact & Resume icons (desktop & tablet sm+) */}
      <aside
        aria-label="Social and Contact Links"
        className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 flex-col items-end gap-2 sm:flex lg:right-4"
      >
        {SOCIAL_LINKS.map((item) => {
          const Icon = item.icon
          if (!item.external && onOpenContact) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={onOpenContact}
                aria-label={item.label}
                className={`group/rail flex h-10 max-w-[40px] flex-row-reverse items-center overflow-hidden rounded-full transition-all duration-200 ease-out hover:max-w-[150px] focus-visible:max-w-[150px] ${itemBase}`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                  <Icon className={`h-4 w-4 transition-colors ${accentIcon}`} />
                </span>
                <span className={`whitespace-nowrap pl-3.5 ${labelFont}`}>Contact</span>
              </button>
            )
          }

          return (
            <a
              key={item.label}
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              aria-label={item.label}
              className={`group/rail flex h-10 max-w-[40px] flex-row-reverse items-center overflow-hidden rounded-full transition-all duration-200 ease-out hover:max-w-[150px] focus-visible:max-w-[150px] ${itemBase}`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <Icon className={`h-4 w-4 transition-colors ${accentIcon}`} />
              </span>
              <span className={`whitespace-nowrap pl-3.5 ${labelFont}`}>{item.label}</span>
            </a>
          )
        })}

        <a
          href={PROFILE.resumeUrl}
          download="Mithilesh_Narayanan_Resume.pdf"
          aria-label="Download Resume"
          className={`group/rail flex h-10 max-w-[40px] flex-row-reverse items-center overflow-hidden rounded-full transition-all duration-200 ease-out hover:max-w-[165px] focus-visible:max-w-[165px] ${itemBase}`}
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center">
            <FileDown className={`h-4 w-4 transition-colors ${accentIcon}`} />
          </span>
          <span className={`whitespace-nowrap pl-3.5 ${labelFont}`}>Resume PDF</span>
        </a>
      </aside>

      {/* MOBILE COMPACT FLOATING CORNERS (< sm, no full-width top bar) */}
      <div className="pointer-events-none fixed inset-x-3 top-3 z-40 flex items-center justify-between sm:hidden">
        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full p-1 ${mobileShell}`}
        >
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-8 w-8 items-center justify-center rounded-full"
          >
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
          {sections.slice(0, 3).map((sec) => {
            const Icon = ICON_MAP[sec.icon]
            return (
              <a
                key={sec.href}
                href={sec.href}
                aria-label={sec.label}
                className="flex h-8 w-8 items-center justify-center rounded-full"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            )
          })}
        </div>

        <div
          className={`pointer-events-auto flex items-center gap-1 rounded-full p-1 ${mobileShell}`}
        >
          {SOCIAL_LINKS.map((item) => {
            const Icon = item.icon
            if (!item.external && onOpenContact) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={onOpenContact}
                  aria-label="Contact"
                  className="flex h-8 w-8 items-center justify-center rounded-full"
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              )
            }
            return (
              <a
                key={item.label}
                href={item.href}
                target={item.external ? '_blank' : undefined}
                rel={item.external ? 'noreferrer' : undefined}
                aria-label={item.label}
                className="flex h-8 w-8 items-center justify-center rounded-full"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            )
          })}
          <a
            href={PROFILE.resumeUrl}
            download="Mithilesh_Narayanan_Resume.pdf"
            aria-label="Download Resume"
            className="flex h-8 w-8 items-center justify-center rounded-full"
          >
            <FileDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </>
  )
}
