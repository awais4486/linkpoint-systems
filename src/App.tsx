import { motion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cable,
  Network,
  ShieldCheck,
} from 'lucide-react'
import { useCallback, useState } from 'react'
import { DeploymentConfigurator } from './components/DeploymentConfigurator'
import { Footer } from './components/Footer'
import { InfrastructureBlueprint } from './components/InfrastructureBlueprint'
import { Navbar } from './components/Navbar'
import { QuoteModal } from './components/QuoteModal'
import { ServicesBento } from './components/ServicesBento'
import { SystemsShowcase } from './components/SystemsShowcase'
import type { DeploymentConfig } from './types/quote'

function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)
  const [quoteConfig, setQuoteConfig] = useState<DeploymentConfig | null>(null)
  const openQuote = useCallback(() => {
    setQuoteConfig(null)
    setQuoteOpen(true)
  }, [])
  const openConfiguredQuote = useCallback((config: DeploymentConfig) => {
    setQuoteConfig(config)
    setQuoteOpen(true)
  }, [])
  const closeQuote = useCallback(() => setQuoteOpen(false), [])

  return (
    <>
      <Navbar onRequestQuote={openQuote} />
      <main>
        <section className="hero-section" id="home">
          <div className="hero-blueprint-bg" />
          <div className="hero-ambient ambient-cyan" />
          <div className="hero-ambient ambient-blue" />
          <div className="shell hero-layout">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
            >
              <div className="hero-kicker"><span /> CUSTOM SYSTEMS / INSTITUTIONAL HARDWARE</div>
              <h1>
                Custom-Built Computer Systems <span>&amp;</span> Enterprise IT Infrastructure for Modern Institutions.
              </h1>
              <p className="hero-description">
                From single administrative workstations to 200-PC school labs, clinical terminals, and server rooms—we engineer, stress-test, and deploy complete hardware systems, with optional pre-installed SMS, HMS, and POS software.
              </p>
              <div className="hero-actions">
                <button className="button" onClick={openQuote} type="button">
                  Request System Quote <ArrowUpRight size={17} strokeWidth={1.8} />
                </button>
                <a className="text-link" href="#solutions">
                Explore systems &amp; builds <ArrowDown size={16} />
                </a>
              </div>
              <div className="hero-proof">
                <div className="proof-mark"><ShieldCheck size={17} /></div>
                <div>
                  <strong>Engineered. Tested. Deployed.</strong>
                  <span>Custom systems · institutional scale</span>
                </div>
                <div className="proof-divider" />
                <div className="proof-mono">END-TO-END<br />DELIVERY</div>
              </div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15, ease: 'easeOut' }}
            >
              <InfrastructureBlueprint />
              <span className="visual-caption"><Cable size={13} /> SYSTEMS, CONNECTED.</span>
            </motion.div>
          </div>
          <a className="scroll-cue" href="#solutions"><span /> SCROLL TO EXPLORE</a>
        </section>

        <section className="solutions-section section-pad" id="solutions">
          <div className="shell">
            <motion.div
              className="section-heading"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <div>
                <div className="eyebrow"><span className="eyebrow-line" /> CUSTOM SYSTEMS &amp; HARDWARE INFRASTRUCTURE</div>
                <h2>Built around the systems<br />your institution <span>depends on.</span></h2>
              </div>
              <p>Custom computer fleets and enterprise hardware, engineered, stress-tested, and deployed to fit your environment. Software is available as an optional pre-installed add-on.</p>
            </motion.div>
            <ServicesBento />
          </div>
        </section>

        <SystemsShowcase />

        <DeploymentConfigurator onRequestQuote={openConfiguredQuote} />

        <section className="approach-section section-pad" id="approach">
          <div className="shell approach-layout">
            <motion.div
              className="approach-copy"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
            >
              <div className="eyebrow"><span className="eyebrow-line" /> DEPLOYMENT, WITHOUT THE GUESSWORK</div>
              <h2>From first spec<br />to <span>fully deployed.</span></h2>
              <p>We engineer, assemble, validate, and install custom institutional systems, then provide ongoing hardware and infrastructure support.</p>
              <button className="text-link approach-quote-link" onClick={openQuote} type="button">Talk through your deployment <ArrowRight size={16} /></button>
            </motion.div>
            <motion.div
              className="steps-list"
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
            >
              {[
                ['01', 'Scope the workload', 'We map your users, applications, sites, power, and existing infrastructure.'],
                ['02', 'Engineer & validate', 'We select compatible components, assemble, image, and stress-test each system.'],
                ['03', 'Deploy & support', 'Coordinated installation, handover, warranty, and ongoing DeskSide IT support.'],
              ].map(([number, title, description]) => (
                <div className="step-row" key={number}>
                  <span className="step-number">{number}</span>
                  <div><h3>{title}</h3><p>{description}</p></div>
                  <ArrowUpRight size={17} className="step-arrow" />
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="contact-grid" />
          <motion.div
            className="shell contact-content"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="eyebrow"><span className="eyebrow-line" /> YOUR NEXT DEPLOYMENT STARTS HERE</div>
            <h2>Let’s build your next<br /><span>institutional system.</span></h2>
            <p>Share your workstation, lab, or infrastructure requirements and get a tailored system quote.</p>
            <button className="button" onClick={openQuote} type="button">Request System Quote <ArrowUpRight size={17} /></button>
            <span className="contact-note">Custom PCs · Server rooms · Campus infrastructure</span>
          </motion.div>
          <div className="contact-corner"><Network size={19} /> LINKPOINT / READY</div>
        </section>
      </main>

      <Footer onRequestQuote={openQuote} />
      <QuoteModal config={quoteConfig} onClose={closeQuote} open={quoteOpen} />
    </>
  )
}

export default App
