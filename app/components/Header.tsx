'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Sign from './ui/sign'

const navLinks = [
  { href: '#work', lv: 'Darbi', en: 'Work' },
  { href: '#homelab', lv: 'Mājas tīkls', en: 'Homelab' },
  { href: '#stack', lv: 'Rīki', en: 'Stack' },
  { href: '#contact', lv: 'Kontakti', en: 'Contact' },
]

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper">
      <nav aria-label="Main" className="mx-auto flex max-w-shell items-center justify-between gap-6 px-6 py-4 md:px-14">
        <a href="#top" className="label flex items-center gap-2.5 font-medium">
          <Sign letter="K" className="h-4 w-4 text-red" />
          Kārlis Kociņš
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href} className="group label flex flex-col leading-tight">
                <span className="transition-colors group-hover:text-red">{link.en}</span>
                <span className="font-serif text-[13px] normal-case tracking-normal text-mute" lang="lv">
                  {link.lv}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          className="-mr-2 p-2 md:hidden"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav"
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {isMenuOpen && (
        <ul id="mobile-nav" className="border-t border-line px-6 py-3 md:hidden">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-line py-3 last:border-0"
              >
                <span className="font-display text-2xl">{link.en}</span>
                <span className="text-sm text-mute" lang="lv">
                  {link.lv}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  )
}

export default Header
