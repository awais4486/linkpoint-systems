import { ArrowUpRight, Clock3, Mail, Network, Phone, Siren } from 'lucide-react'
import { motion } from 'framer-motion'
import { siteConfig } from '../config/siteConfig'
import { BrandMark } from './BrandMark'

type FooterProps = {
  onRequestQuote: () => void
}

const quickLinks = [
  { label: 'Systems & builds', href: '#solutions' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Hardware specifications', href: '#hardware-specs' },
  { label: 'System configurator', href: '#configurator' },
]

const serviceAreas = [
  'Custom PCs & institutional lab fleets',
  'Clinical & enterprise workstations',
  'Servers, networking & security',
  'Optional pre-installed software',
]

export function Footer({ onRequestQuote }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="footer-architecture">
        <div className="shell footer-architecture-grid">
          <motion.div
            className="footer-brand-column"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
          >
            <BrandMark />
            <p>{siteConfig.tagline}</p>
            <div className="footer-contact-links">
              <a href={`mailto:${siteConfig.contact.email}`}><Mail size={13} /> {siteConfig.contact.email}</a>
              <a href={`tel:${siteConfig.contact.phone}`}><Phone size={13} /> {siteConfig.contact.phone}</a>
            </div>
            <div className="footer-brand-meta"><Network size={13} /> SYSTEM BUILDS · INFRASTRUCTURE · SUPPORT</div>
          </motion.div>
          <motion.div
            className="footer-link-column"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
          >
            <span className="footer-column-title">QUICK LINKS</span>
            {quickLinks.map((link) => <a href={link.href} key={link.href}>{link.label}<ArrowUpRight size={12} /></a>)}
          </motion.div>
          <motion.div
            className="footer-link-column"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <span className="footer-column-title">SERVICE AREAS</span>
            {serviceAreas.map((area) => <span className="footer-service-area" key={area}><span />{area}</span>)}
          </motion.div>
          <motion.div
            className="footer-support-card"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
          >
            <div className="support-card-head"><span className="support-pulse"><Siren size={15} /></span><span>DESKSIDE IT / EMERGENCY SUPPORT</span></div>
            <h3>{siteConfig.division.name}</h3>
            <p>On-site diagnostics, preventive maintenance, and urgent hardware support for institutional systems.</p>
            <div className="support-availability"><span><i /> ON-SITE SUPPORT</span><span><Clock3 size={11} /> SCHEDULE A VISIT</span></div>
            <button onClick={onRequestQuote} type="button">Request on-site support <ArrowUpRight size={13} /></button>
          </motion.div>
        </div>
      </div>
      <div className="footer-lower">
        <div className="shell footer-bottom">
          <span>© {new Date().getFullYear()} {siteConfig.brandName}. All systems connected.</span>
          <span className="footer-status"><i /> DESIGNED FOR INSTITUTIONS</span>
        </div>
      </div>
    </footer>
  )
}
