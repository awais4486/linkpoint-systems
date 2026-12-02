import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Cable,
  Check,
  Cpu,
  Database,
  Layers3,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Timer,
  Wrench,
} from 'lucide-react'
import type { MouseEvent } from 'react'
import { useState } from 'react'

const engineeringStages = [
  { title: 'Component architecture & compatibility', detail: 'Validated CPU, memory, storage, and board pairings', icon: Cpu },
  { title: 'Thermal & precision assembly', detail: 'Airflow, acoustics, cable management, and quality checks', icon: Layers3 },
  { title: '48-hour burn-in stress test', detail: 'Thermal, memory, storage, and system stability testing', icon: Activity },
  { title: 'On-site lab deployment', detail: 'Imaging, installation, and institutional handover', icon: Cable },
]

function useSpotlight() {
  return (event: MouseEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--pointer-x', `${event.clientX - bounds.left}px`)
    event.currentTarget.style.setProperty('--pointer-y', `${event.clientY - bounds.top}px`)
  }
}

function CardHeader({ index, label }: { index: string; label: string }) {
  return (
    <div className="bento-card-header">
      <span>{index} / SYSTEMS</span>
      <ArrowUpRight aria-hidden="true" size={18} />
      <span className="sr-only">{label}</span>
    </div>
  )
}

function BuildPipeline() {
  const [activeStage, setActiveStage] = useState(0)
  const ActiveIcon = engineeringStages[activeStage].icon

  return (
    <div className="systems-pipeline">
      <div className="pipeline-heading">
        <span>ENGINEERING PIPELINE</span>
        <span><i /> QUALITY CONTROL</span>
      </div>
      <div className="pipeline-steps" role="tablist" aria-label="Computer build engineering stages">
        {engineeringStages.map(({ title, icon: Icon }, index) => (
          <button
            aria-selected={activeStage === index}
            className={`pipeline-step${activeStage === index ? ' is-active' : ''}`}
            key={title}
            onClick={() => setActiveStage(index)}
            role="tab"
            type="button"
          >
            <span className="pipeline-step-number">0{index + 1}</span>
            <Icon aria-hidden="true" size={20} />
            <span>{title}</span>
            {index < engineeringStages.length - 1 && <span className="pipeline-connector" aria-hidden="true" />}
          </button>
        ))}
      </div>
      <div className="pipeline-active-detail" role="tabpanel">
        <span className="pipeline-active-icon"><ActiveIcon size={24} /></span>
        <div>
          <strong>{engineeringStages[activeStage].title}</strong>
          <p>{engineeringStages[activeStage].detail}</p>
        </div>
        <span className="pipeline-validated"><Check size={17} /> VALIDATED</span>
      </div>
      <div className="pipeline-specs">
        <span><Monitor size={16} /> 10–200+ PC fleets</span>
        <span><ShieldCheck size={16} /> 3-year hardware warranty</span>
        <span><Timer size={16} /> Stress-tested before dispatch</span>
      </div>
    </div>
  )
}

export function ServicesBento() {
  const spotlight = useSpotlight()
  const cards = [
    { className: 'bento-workstations', index: '02', icon: Monitor, kicker: 'BUILT FOR CONTINUOUS WORK', title: 'Hospital & enterprise workstations', description: 'Quiet, 24/7-rated reception terminals, doctor OPD workstations, dual-monitor admin rigs, and local database servers.', features: ['Low-noise thermal profiles', 'Clinical & admin workloads', 'UPS-ready configurations'] },
    { className: 'bento-infrastructure', index: '03', icon: Network, kicker: 'CAMPUS-GRADE CONNECTIVITY', title: 'Campus networking, servers & security', description: 'A complete hardware foundation, from Cat6 and fiber LAN to server racks, managed switching, and secured gateways.', features: ['MikroTik / pfSense firewalls', 'Biometric attendance & IP CCTV', 'Rack integration & managed PoE'] },
    { className: 'bento-managed', index: '04', icon: Wrench, kicker: 'DESKSIDE IT / AMC', title: 'Managed IT & rapid hardware support', description: 'On-site diagnostics, preventive maintenance, and spare-part replacement SLAs for critical institutional systems.', features: ['On-site hardware diagnostics', 'Scheduled preventive maintenance', 'Spare-part response planning'] },
    { className: 'bento-software-addon', index: '05', icon: Database, kicker: 'OPTIONAL PRE-INSTALLED SUITE', title: 'Turnkey institutional software', description: 'Pre-configured software ready to ship on LinkPoint hardware—available as an optional layer in your system deployment.', features: ['EduCore SMS for schools', 'MedPoint HMS for hospitals', 'Retail & pharmacy POS'] },
  ]

  return (
    <div className="services-bento">
      <motion.article
        className="bento-card bento-pc"
        onMouseMove={spotlight}
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
      >
        <CardHeader index="01" label="Institutional computer labs and bulk PC builds" />
        <div className="bento-pc-layout">
          <div className="bento-card-copy">
            <span className="bento-kicker"><Layers3 size={18} /> CUSTOM-ASSEMBLED COMPUTER FLEETS</span>
            <h3>Institutional computer labs &amp; bulk PC builds</h3>
            <p>Custom-assembled desktop fleets from 10 to 200+ units for schools, universities, and offices. Every rollout is matched to the workload, site, and support plan.</p>
            <div className="bento-chip-row">
              <span><Check size={16} /> Custom component specifications</span>
              <span><Check size={16} /> Locked image deployment</span>
              <span><Check size={16} /> On-site installation &amp; handover</span>
            </div>
          </div>
          <BuildPipeline />
        </div>
      </motion.article>

      {cards.map(({ className, index, icon: Icon, kicker, title, description, features }, cardIndex) => (
        <motion.article
          className={`bento-card ${className}`}
          id={className === 'bento-infrastructure' ? 'infrastructure' : undefined}
          initial={{ opacity: 0, y: 18 }}
          key={className}
          onMouseMove={spotlight}
          transition={{ duration: 0.45, delay: (cardIndex + 1) * 0.06 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <CardHeader index={index} label={title} />
          <div className="bento-card-icon"><Icon size={23} /></div>
          <span className="bento-kicker">{kicker}</span>
          <h3>{title}</h3>
          <p>{description}</p>
          <ul className="bento-feature-list">
            {features.map((feature) => <li key={feature}><Check size={16} />{feature}</li>)}
          </ul>
          {className === 'bento-managed' && (
            <div className="uptime-badge">
              <span className="uptime-live"><i /> LIVE HARDWARE TELEMETRY</span>
              <strong>99.9<span>%</span></strong>
              <span>UPTIME SLA TARGET</span>
              <div>{Array.from({ length: 16 }, (_, index) => <i key={index} style={{ height: `${30 + ((index * 19) % 60)}%` }} />)}</div>
            </div>
          )}
          {className === 'bento-software-addon' && (
            <div className="software-addon-flow"><Server size={17} /><span>LinkPoint hardware</span><span className="addon-flow-line" /><Database size={17} /><strong>Optional software layer</strong></div>
          )}
        </motion.article>
      ))}
    </div>
  )
}
