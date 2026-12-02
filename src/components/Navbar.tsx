import { ArrowUpRight, Menu, X } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { siteConfig } from '../config/siteConfig'
import { BrandMark } from './BrandMark'

type NavbarProps = {
  onRequestQuote: () => void
}

export function Navbar({ onRequestQuote }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="site-header">
      <nav className="navbar shell" aria-label="Main navigation">
        <BrandMark />
        <div className="nav-links">
          {siteConfig.navigation.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </div>
        <button className="button button-small nav-cta" onClick={onRequestQuote} type="button">
          Request System Quote <ArrowUpRight size={15} strokeWidth={1.8} />
        </button>
        <button
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            animate={{ opacity: 1, height: 'auto' }}
            className="mobile-menu"
            exit={{ opacity: 0, height: 0 }}
            initial={{ opacity: 0, height: 0 }}
          >
            {siteConfig.navigation.map((item) => (
              <a href={item.href} key={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
            <button className="button button-small" onClick={() => { setMenuOpen(false); onRequestQuote() }} type="button">
              Request System Quote <ArrowUpRight size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
