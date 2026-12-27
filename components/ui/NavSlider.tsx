'use client'
import { useState, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { HubPanel } from '@/store/libraryStore'

// Same face as the chart tile titles (Syne), at a lighter weight: Syne gets wider as it gets
// bolder, so SemiBold with slightly tightened tracking keeps the labels compact.
const FONT = { fontFamily: "'Syne', sans-serif", fontWeight: 600, letterSpacing: '-0.01em' }

const ICONS: Record<'discover' | 'search' | 'library', ReactNode> = {
  discover: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V21h14V9.5" /><path d="M10 21v-6h4v6" />
    </svg>
  ),
  search: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
    </svg>
  ),
  library: (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />
    </svg>
  ),
}
const LABELS = { discover: 'Discover', search: 'Search', library: 'Library' } as const

// Glowing white light, shown only under the pointer (or keyboard focus).
const SHINE = {
  background: 'linear-gradient(180deg, #ffffff 0%, #f6f7f9 60%, #e9ecf0 100%)',
  border: '1px solid rgba(255, 255, 255, 0.85)',
  boxShadow:
    '0 0 10px rgba(255, 255, 255, 0.7), 0 0 24px rgba(255, 255, 255, 0.35), inset 0 1px 0 #ffffff, inset 0 -2px 4px rgba(150, 156, 166, 0.25)',
}

// Clear liquid glass: almost no tint of its own, so the globe behind shows through. The bright
// top-left / bottom-right inner rims are the light catching the edge of the glass.
const LIQUID_GLASS = {
  background: 'linear-gradient(135deg, rgba(255,255,255,0.20) 0%, rgba(255,255,255,0.06) 42%, rgba(255,255,255,0.12) 100%)',
  border: '1px solid rgba(255, 255, 255, 0.24)',
  boxShadow:
    'inset 1px 1px 1px rgba(255,255,255,0.55), inset -1px -1px 1px rgba(255,255,255,0.28), inset 0 6px 12px -6px rgba(255,255,255,0.25), 0 6px 20px rgba(0,0,0,0.28)',
  backdropFilter: 'blur(10px) saturate(180%) brightness(1.1)',
  WebkitBackdropFilter: 'blur(10px) saturate(180%) brightness(1.1)',
}

/**
 * Liquid-glass pill navigation. Items rest in their default colour; the glowing white capsule appears only
 * under the pointer (or keyboard focus) and glides between items as it moves — a framer-motion
 * shared layout, so only transforms animate. The open panel is marked with full-white text.
 */
export function NavSlider({ active, onToggle }: { active: HubPanel | null; onToggle: (panel: HubPanel) => void }) {
  const reduced = useReducedMotion()
  const [hovered, setHovered] = useState<HubPanel | null>(null)
  const spring = reduced ? { duration: 0 } : { type: 'spring' as const, stiffness: 420, damping: 34, mass: 0.7 }

  const item = (id: 'discover' | 'search' | 'library') => {
    const lit = hovered === id
    return (
      <button
        key={id}
        type="button"
        onClick={() => onToggle(id)}
        onPointerEnter={() => setHovered(id)}
        onFocus={() => setHovered(id)}
        aria-expanded={active === id}
        className={`relative flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] outline-none transition-colors duration-200 select-none focus-visible:ring-2 focus-visible:ring-white/70 ${lit ? 'text-[#111318]' : active === id ? 'text-white' : 'text-white/90'}`}
        style={FONT}
      >
        {lit && (
          <motion.span
            layoutId="kadence-nav-shine"
            transition={spring}
            aria-hidden="true"
            className="absolute inset-0 rounded-full"
            style={SHINE}
          />
        )}
        <span className="relative z-10 flex items-center gap-1.5">
          {ICONS[id]}
          {LABELS[id]}
        </span>
      </button>
    )
  }

  const profileLit = hovered === 'profile'
  return (
    <nav
      aria-label="Main"
      onPointerLeave={() => setHovered(null)}
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget as Node)) setHovered(null) }}
      className="flex items-center gap-0.5 rounded-full p-1"
      style={LIQUID_GLASS}
    >
      {item('discover')}
      {item('search')}
      <span aria-hidden="true" className="mx-1 h-4 w-px bg-gradient-to-b from-transparent via-white/25 to-transparent" />
      {item('library')}
      <button
        type="button"
        onClick={() => onToggle('profile')}
        onPointerEnter={() => setHovered('profile')}
        onFocus={() => setHovered('profile')}
        aria-label="Your profile"
        aria-expanded={active === 'profile'}
        className={`relative ml-0.5 flex h-[30px] w-[30px] items-center justify-center rounded-full outline-none transition-all duration-300 focus-visible:ring-2 focus-visible:ring-white/70 ${profileLit ? 'text-[#111318]' : active === 'profile' ? 'text-white' : 'text-white/90'}`}
        style={profileLit ? SHINE : {
          background: 'linear-gradient(135deg, rgba(255,255,255,0.22), rgba(255,255,255,0.05))',
          border: '1px solid rgba(255, 255, 255, 0.22)',
          boxShadow: 'inset 1px 1px 1px rgba(255, 255, 255, 0.4), inset -1px -1px 1px rgba(255, 255, 255, 0.15)',
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-[14px] w-[14px]" aria-hidden="true">
          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </button>
    </nav>
  )
}
