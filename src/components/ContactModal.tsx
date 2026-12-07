import { type FormEvent, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { AlertCircle, Check, CheckCircle2, Copy, FileDown, Mail, Phone, Send, X } from 'lucide-react'
import { PROFILE } from '../data/portfolio'

interface ContactModalProps {
  open: boolean
  onClose: () => void
}

export function ContactModal({ open, onClose }: ContactModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  async function copyText(text: string, field: 'email' | 'phone') {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(field)
      window.setTimeout(() => setCopiedField(null), 2200)
    } catch {
      // Clipboard API unavailable
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) return

    setStatus('sending')
    setStatusMessage('')

    const finalSubject = subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    const endpoint =
      (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ||
      `https://formsubmit.co/ajax/${PROFILE.email}`

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: finalSubject,
          _subject: finalSubject,
          message: message.trim(),
        }),
      })

      const data = await res.json().catch(() => null)
      const isSuccess =
        res.ok &&
        data?.success !== false &&
        data?.success !== 'false'

      if (isSuccess) {
        setStatus('sent')
        setStatusMessage('Message sent successfully! Thanks for reaching out.')
        setName('')
        setEmail('')
        setSubject('')
        setMessage('')
      } else {
        setStatus('error')
        setStatusMessage(
          typeof data?.message === 'string' && data.message
            ? data.message
            : 'Failed to send message. Please try again or copy my email above.',
        )
      }
    } catch {
      setStatus('error')
      setStatusMessage(
        'Could not reach the mail service. Please check your connection or copy my email above.',
      )
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#16181A]/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              clipPath:
                'polygon(16px 0, 100% 0, 100% calc(100% - 16px), calc(100% - 16px) 100%, 0 100%, 0 16px)',
            }}
            className="relative w-full max-w-xl border border-[#16181A]/20 bg-[#FAF8F5] p-6 text-[#16181A] shadow-[12px_12px_0_0_#C25227] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#D6D1C7] pb-4">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.18em] text-[#C25227] uppercase">
                  DIRECT CONTACT
                </p>
                <h3 className="mt-1 font-tactical-display text-2xl font-bold text-[#16181A]">
                  Get in touch
                </h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="flex h-9 w-9 items-center justify-center border border-[#16181A]/20 bg-white text-[#16181A] transition hover:border-[#C25227] hover:bg-[#16181A] hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Direct 1-click Copy Cards */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => copyText(PROFILE.email, 'email')}
                className="flex items-center justify-between gap-2 border border-[#D6D1C7] bg-[#F3EFE8] px-3 py-2.5 text-left transition hover:border-[#C25227]"
              >
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#2F5D3A]">
                    <Mail className="h-3 w-3" />
                    EMAIL (CLICK TO COPY)
                  </span>
                  <span className="block truncate font-mono text-xs text-[#16181A]">
                    {PROFILE.email}
                  </span>
                </div>
                {copiedField === 'email' ? (
                  <Check className="h-4 w-4 shrink-0 text-[#2F5D3A]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#5C615D]" />
                )}
              </button>

              <button
                type="button"
                onClick={() => copyText(PROFILE.phone, 'phone')}
                className="flex items-center justify-between gap-2 border border-[#D6D1C7] bg-[#F3EFE8] px-3 py-2.5 text-left transition hover:border-[#C25227]"
              >
                <div className="min-w-0">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] font-semibold text-[#2F5D3A]">
                    <Phone className="h-3 w-3" />
                    PHONE (CLICK TO COPY)
                  </span>
                  <span className="block truncate font-mono text-xs text-[#16181A]">
                    {PROFILE.phone}
                  </span>
                </div>
                {copiedField === 'phone' ? (
                  <Check className="h-4 w-4 shrink-0 text-[#2F5D3A]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 shrink-0 text-[#5C615D]" />
                )}
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block">
                  <span className="font-mono text-[11px] font-semibold text-[#16181A]">
                    Your Name
                  </span>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="mt-1 w-full border border-[#D6D1C7] bg-white px-3 py-2 font-tactical-body text-sm text-[#16181A] outline-none transition focus:border-[#C25227]"
                  />
                </label>

                <label className="block">
                  <span className="font-mono text-[11px] font-semibold text-[#16181A]">
                    Your Email
                  </span>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@company.com"
                    className="mt-1 w-full border border-[#D6D1C7] bg-white px-3 py-2 font-tactical-body text-sm text-[#16181A] outline-none transition focus:border-[#C25227]"
                  />
                </label>
              </div>

              <label className="block">
                <span className="font-mono text-[11px] font-semibold text-[#16181A]">
                  Subject
                </span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Software Engineer role / Project inquiry"
                  className="mt-1 w-full border border-[#D6D1C7] bg-white px-3 py-2 font-tactical-body text-sm text-[#16181A] outline-none transition focus:border-[#C25227]"
                />
              </label>

              <label className="block">
                <span className="font-mono text-[11px] font-semibold text-[#16181A]">
                  Message
                </span>
                <textarea
                  required
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me what you're building or hiring for..."
                  className="mt-1 w-full resize-none border border-[#D6D1C7] bg-white px-3 py-2 font-tactical-body text-sm text-[#16181A] outline-none transition focus:border-[#C25227]"
                />
              </label>

              {status === 'sent' && (
                <div
                  role="status"
                  className="flex items-center gap-2 border border-[#2F5D3A]/40 bg-[#E7EFE9] px-3 py-2.5 font-mono text-xs font-medium text-[#22472B]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F5D3A]" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="flex items-center gap-2 border border-[#C25227]/50 bg-[#FCECE5] px-3 py-2.5 font-mono text-xs font-medium text-[#8D3816]"
                >
                  <AlertCircle className="h-4 w-4 shrink-0 text-[#C25227]" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <a
                  href={PROFILE.resumeUrl}
                  download="Mithilesh_Narayanan_Resume.pdf"
                  className="inline-flex items-center gap-1.5 border border-[#16181A]/20 bg-[#F3EFE8] px-3.5 py-2 font-mono text-xs font-semibold text-[#16181A] transition hover:border-[#2F5D3A] hover:bg-[#2F5D3A] hover:text-white"
                >
                  <FileDown className="h-3.5 w-3.5" />
                  <span>Resume PDF</span>
                </a>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 bg-[#C25227] px-5 py-2.5 font-mono text-xs font-semibold tracking-wider text-white uppercase shadow-[4px_4px_0_0_#16181A] transition hover:-translate-y-0.5 hover:bg-[#A3411C] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>{status === 'sending' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
