import { motion } from 'framer-motion'
import {
  ArrowRight,
  Building2,
  Check,
  Clock3,
  GraduationCap,
  HeartPulse,
  Network,
  Printer,
  Server,
  ShieldCheck,
  ShoppingBag,
  Wrench,
} from 'lucide-react'
import { useMemo, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { siteConfig } from '../config/siteConfig'
import {
  defaultDeploymentConfig,
  hardwareTiers,
  institutionTypes,
  type DeploymentAddon,
  type DeploymentConfig,
  type InstitutionType,
} from '../types/quote'

type DeploymentConfiguratorProps = {
  onRequestQuote: (config: DeploymentConfig) => void
}

const institutionIcons = {
  'School / College Lab': GraduationCap,
  'Hospital / Clinic': HeartPulse,
  'Corporate Office': Building2,
  'Retail / Commercial': ShoppingBag,
} satisfies Record<InstitutionType, typeof GraduationCap>

const addonOptions: { id: DeploymentAddon; label: string; detail: string; icon: typeof Network }[] = [
  { id: 'software', label: 'Optional pre-installed institutional software', detail: 'SMS, HMS, or POS configured on LinkPoint hardware', icon: Server },
  { id: 'networking', label: 'Structured LAN & Rack Cabling', detail: 'Network topology, cable runs & rack organization', icon: Network },
  { id: 'amc', label: 'Annual Maintenance Contract (AMC)', detail: 'Scheduled preventive maintenance & support', icon: Wrench },
]

function getTier(quantity: number) {
  if (quantity <= 10) return { label: 'Starter', range: '1–10 systems', className: 'tier-starter' }
  if (quantity < 50) return { label: 'Institutional Lab', range: '11–50 systems', className: 'tier-institutional' }
  return { label: 'Enterprise Campus', range: '50+ systems', className: 'tier-enterprise' }
}

function getTimeline(quantity: number, addons: DeploymentAddon[]) {
  const days = Math.max(3, Math.ceil(quantity / 20) + (addons.includes('networking') ? 3 : 1))
  return `${days}–${days + 2} business days`
}

function getTopology(config: DeploymentConfig) {
  if (config.hardwareTier === 'Server & Thin-Client Setup') {
    return 'Central server with managed thin clients'
  }
  if (config.quantity >= 50) {
    return 'Core switch with segmented VLAN access layer'
  }
  if (config.quantity >= 11 || config.addons.includes('networking')) {
    return 'Managed star topology with a central rack'
  }
  return 'Secure gateway with a small managed switch'
}

export function DeploymentConfigurator({ onRequestQuote }: DeploymentConfiguratorProps) {
  const [config, setConfig] = useState<DeploymentConfig>(defaultDeploymentConfig)
  const tier = useMemo(() => getTier(config.quantity), [config.quantity])
  const timeline = useMemo(() => getTimeline(config.quantity, config.addons), [config.quantity, config.addons])
  const topology = useMemo(() => getTopology(config), [config])
  const selectedAddons = addonOptions
    .filter(({ id }) => config.addons.includes(id))
    .map(({ label }) => label)
  const contactDetails = [
    siteConfig.contact.phone && `Phone: ${siteConfig.contact.phone}`,
    siteConfig.contact.email && `Email: ${siteConfig.contact.email}`,
  ].filter(Boolean)

  const toggleAddon = (addon: DeploymentAddon) => {
    setConfig((current) => ({
      ...current,
      addons: current.addons.includes(addon)
        ? current.addons.filter((item) => item !== addon)
        : [...current.addons, addon],
    }))
  }

  return (
    <section className="configurator-section section-pad" id="configurator">
      <div className="shell">
        <motion.div
          className="configurator-intro"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> CUSTOM SYSTEM CONFIGURATOR</div>
            <h2>Configure your hardware.<br /><span>Plan your deployment.</span></h2>
          </div>
          <p>Choose your institution, system quantity, and hardware tier. Add software or infrastructure only if you need it, then request a tailored system quote.</p>
        </motion.div>
        <div className="configurator-layout">
          <motion.div
            className="configurator-controls"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.06, ease: 'easeOut' }}
          >
            <div className="config-step">
              <div className="config-step-heading"><span>01</span><div><h3>Choose your institution</h3><p>Build systems around your working environment</p></div></div>
              <div className="institution-options">
                {institutionTypes.map((type) => {
                  const Icon = institutionIcons[type]
                  const selected = config.institutionType === type
                  return (
                    <button
                      aria-pressed={selected}
                      className={`institution-option${selected ? ' selected' : ''}`}
                      key={type}
                      onClick={() => setConfig((current) => ({ ...current, institutionType: type }))}
                      type="button"
                    >
                      <Icon size={16} />
                      <span>{type}</span>
                      {selected && <Check size={13} className="option-check" />}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="config-step">
              <div className="config-step-heading">
                <span>02</span>
                <div><h3>How many systems?</h3><p>Estimate the workstation or PC fleet size</p></div>
                <label className="quantity-display">
                  <input
                    aria-label="Workstation quantity"
                    max={200}
                    min={1}
                    onChange={(event) => {
                      const quantity = Number(event.target.value)
                      if (Number.isFinite(quantity)) setConfig((current) => ({ ...current, quantity: Math.min(200, Math.max(1, quantity)) }))
                    }}
                    type="number"
                    value={config.quantity}
                  />
                  <span>{config.quantity === 200 ? '200+' : 'systems'}</span>
                </label>
              </div>
              <input
                aria-label="Workstation quantity slider"
                className="quantity-slider"
                max={200}
                min={1}
                onChange={(event) => setConfig((current) => ({ ...current, quantity: Number(event.target.value) }))}
                style={{ '--range-progress': `${((config.quantity - 1) / 199) * 100}%` } as CSSProperties}
                type="range"
                value={config.quantity}
              />
              <div className="slider-endpoints"><span>1 SYSTEM</span><span>200+ SYSTEMS</span></div>
              <div className="deployment-tiers">
                {[
                  { label: 'Starter', range: '1–10', active: config.quantity <= 10 },
                  { label: 'Institutional Lab', range: '11–50', active: config.quantity >= 11 && config.quantity <= 50 },
                  { label: 'Enterprise Campus', range: '50+', active: config.quantity >= 50 },
                ].map((item) => (
                  <div className={`deployment-tier${item.active ? ` ${tier.className} active` : ''}`} key={item.label}>
                    <span>{item.label}</span><small>{item.range}</small>
                  </div>
                ))}
              </div>
            </div>

            <div className="config-step">
              <div className="config-step-heading"><span>03</span><div><h3>Select your computer hardware tier</h3><p>Choose system architecture for the workload</p></div></div>
              <div className="hardware-options">
                {hardwareTiers.map((hardwareTier, index) => (
                  <label className={`hardware-option${config.hardwareTier === hardwareTier ? ' selected' : ''}`} key={hardwareTier}>
                    <input
                      checked={config.hardwareTier === hardwareTier}
                      name="hardware-tier"
                      onChange={() => setConfig((current) => ({ ...current, hardwareTier }))}
                      type="radio"
                    />
                    <span className="hardware-radio" />
                    <span className="hardware-option-copy"><strong>{hardwareTier}</strong><small>{[
                      'Reliable everyday computing for classrooms and front desks',
                      'More headroom for design, analysis, and demanding workloads',
                      'Centralized compute with low-maintenance endpoint access',
                    ][index]}</small></span>
                  </label>
                ))}
              </div>
            </div>

            <div className="config-step addon-step">
              <div className="config-step-heading"><span>04</span><div><h3>Optional Software &amp; Infrastructure Add-Ons</h3><p>Keep the hardware core; add software or services as needed</p></div></div>
              <div className="addon-options">
                {addonOptions.map(({ id, label, detail, icon: Icon }) => (
                  <label className={`addon-option${config.addons.includes(id) ? ' selected' : ''}`} key={id}>
                    <input checked={config.addons.includes(id)} onChange={() => toggleAddon(id)} type="checkbox" />
                    <span className="custom-checkbox">{config.addons.includes(id) && <Check size={11} />}</span>
                    <Icon size={15} />
                    <span><strong>{label}</strong><small>{detail}</small></span>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
          <motion.aside
            className="architecture-summary"
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12, ease: 'easeOut' }}
          >
            <div className="summary-topline"><span><span className="summary-live-dot" /> LIVE PLAN</span><span>CONFIG / 0{config.quantity}</span></div>
            <div className="summary-title"><span className="summary-icon"><Network size={18} /></span><div><span>HARDWARE SYSTEM SPECIFICATION</span><h3>Deployment summary</h3></div></div>
            <div className="summary-tier"><span className={`tier-indicator ${tier.className}`} /><div><strong>{tier.label}</strong><small>{tier.range} · {config.institutionType}</small></div><span className="summary-system-count">{config.quantity === 200 ? '200+' : config.quantity}<small> SYSTEMS</small></span></div>
            <div className="summary-specs">
              <div><span><Server size={13} /> HARDWARE</span><strong>{config.hardwareTier}</strong></div>
              <div><span><Clock3 size={13} /> ESTIMATED DEPLOYMENT</span><strong>{timeline}</strong></div>
              <div><span><Network size={13} /> RECOMMENDED TOPOLOGY</span><strong>{topology}</strong></div>
            </div>
            <div className="summary-coverage">
              <div><ShieldCheck size={15} /><span><strong>Validated before handover</strong><small>48-hour burn-in &amp; stress testing</small></span><Check size={13} /></div>
              <div><ShieldCheck size={15} /><span><strong>Warranty coverage</strong><small>Coverage terms confirmed in your quote</small></span><Check size={13} /></div>
            </div>
            <div className="summary-addons">
              <span>INCLUDED OPTIONS</span>
              {config.addons.length === 0
                ? <small>No add-ons selected yet</small>
                : config.addons.map((addon) => <span className="summary-addon-chip" key={addon}><Check size={10} />{addonOptions.find((option) => option.id === addon)?.label}</span>)}
            </div>
            <div className="summary-actions">
              <motion.button
                className="button summary-quote-button"
                onClick={() => onRequestQuote(config)}
                type="button"
                whileTap={{ scale: 0.98 }}
              >
                Request a tailored quote <ArrowRight size={16} />
              </motion.button>
              <button className="button summary-print-button" onClick={() => window.print()} type="button">
                <Printer size={14} /> Download / Print Spec Sheet
              </button>
            </div>
            <p className="summary-footnote">Planning estimate only. Final scope and schedule confirmed with your team.</p>
          </motion.aside>
        </div>
      </div>
      {typeof document !== 'undefined' && createPortal(
        <article aria-hidden="true" className="print-spec-sheet">
          <header className="print-spec-header">
            <svg aria-hidden="true" viewBox="0 0 42 42" fill="none">
              <path d="M21 2.8 38.2 12.7v16.6L21 39.2 3.8 29.3V12.7L21 2.8Z" stroke="currentColor" strokeWidth="1.5" />
              <path d="m12 13 9-5.2 9 5.2v10.5l-9 5.2-9-5.2V13Z" stroke="currentColor" strokeWidth="1.5" opacity=".55" />
              <path d="M13.5 20.8h15M21 12v17" stroke="currentColor" strokeLinecap="round" strokeWidth="1.7" />
              <circle cx="21" cy="20.8" r="3" fill="white" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="21" cy="20.8" r="1" fill="currentColor" />
            </svg>
            <div>
              <p>INSTITUTIONAL DEPLOYMENT PLANNING</p>
              <h1>{siteConfig.brandName}</h1>
              <span>{siteConfig.tagline}</span>
            </div>
            <span className="print-spec-label">SYSTEM SPECIFICATION</span>
          </header>

          <section className="print-spec-section">
            <h2>Deployment overview</h2>
            <dl className="print-spec-grid">
              <div><dt>Institution type</dt><dd>{config.institutionType}</dd></div>
              <div><dt>Deployment tier</dt><dd>{tier.label} ({tier.range})</dd></div>
              <div><dt>Workstation quantity</dt><dd>{config.quantity === 200 ? '200+' : config.quantity} systems</dd></div>
              <div><dt>Estimated timeline</dt><dd>{timeline}</dd></div>
              <div className="print-spec-wide"><dt>Hardware architecture</dt><dd>{config.hardwareTier}</dd></div>
              <div className="print-spec-wide"><dt>Recommended networking topology</dt><dd>{topology}</dd></div>
            </dl>
          </section>

          <section className="print-spec-section">
            <h2>Software &amp; infrastructure options</h2>
            {selectedAddons.length > 0
              ? <ul>{selectedAddons.map((addon) => <li key={addon}>{addon}</li>)}</ul>
              : <p>No optional software or infrastructure add-ons selected.</p>}
          </section>

          <section className="print-spec-section">
            <h2>Validation &amp; coverage standards</h2>
            <ul>
              <li>48-hour system stress and burn-in testing before handover.</li>
              <li>Warranty coverage terms are confirmed in the final project quote.</li>
              <li>Deployment scope and schedule are validated with the institution before work begins.</li>
            </ul>
          </section>

          <footer className="print-spec-footer">
            <div>
              <strong>{siteConfig.brandName}</strong>
              <span>{siteConfig.division.name} — {siteConfig.division.description}</span>
            </div>
            <div>
              {contactDetails.length > 0
                ? contactDetails.map((detail) => <span key={detail}>{detail}</span>)
                : <span>Contact details available upon request.</span>}
            </div>
          </footer>
          <p className="print-spec-disclaimer">Planning estimate only. Final scope, warranty terms, and schedule are confirmed in the tailored quote.</p>
        </article>,
        document.body,
      )}
    </section>
  )
}
