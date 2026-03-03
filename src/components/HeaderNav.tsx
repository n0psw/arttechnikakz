import { useState } from 'react'
import type { NavItem } from '../types/content'

interface HeaderNavProps {
  brandName: string
  navItems: NavItem[]
  phoneHref: string
  phoneDisplay: string
}

export function HeaderNav({ brandName, navItems, phoneHref, phoneDisplay }: HeaderNavProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[color:var(--bg)]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#home" className="font-heading text-sm tracking-[0.22em] text-[var(--text)] sm:text-base">
          {brandName}
        </a>

        <nav className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="nav-link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a href={phoneHref} className="text-sm text-[var(--muted)] transition-colors hover:text-[var(--text)]">
            {phoneDisplay}
          </a>
          <a href={phoneHref} className="btn-accent">
            Позвонить
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xs text-[var(--text)] transition-colors hover:border-[var(--accent)] lg:hidden"
          aria-label="Открыть меню"
          aria-expanded={menuOpen}
        >
          {menuOpen ? 'X' : 'MENU'}
        </button>
      </div>

      <div
        className={`border-t border-white/10 bg-[var(--surface)]/95 transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'pointer-events-none max-h-0 opacity-0'
        }`}
      >
        <nav className="mx-auto grid max-w-6xl gap-1 px-4 py-4 sm:px-6">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3 py-2 text-sm text-[var(--muted)] transition hover:bg-white/5 hover:text-[var(--text)]"
            >
              {item.label}
            </a>
          ))}
          <a href={phoneHref} className="mt-2 rounded-xl bg-[var(--accent)] px-3 py-2 text-sm font-semibold text-black">
            {phoneDisplay}
          </a>
        </nav>
      </div>
    </header>
  )
}
