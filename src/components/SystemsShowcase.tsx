import { motion } from 'framer-motion'
import {
  Activity,
  ArrowUpRight,
  Check,
  CircuitBoard,
  Cpu,
  Database,
  HardDrive,
  HeartPulse,
  Layers3,
  Monitor,
  Network,
  Server,
  ShieldCheck,
  Thermometer,
  Zap,
} from 'lucide-react'
import { useState } from 'react'

type SystemTab = 'school' | 'clinical' | 'server' | 'software'
type SoftwareProduct = 'sms' | 'hms' | 'pos'

const systemTabs: { id: SystemTab; label: string; icon: typeof Monitor }[] = [
  { id: 'school', label: 'School & University Lab PCs', icon: Monitor },
  { id: 'clinical', label: 'Hospital & Clinical Workstations', icon: HeartPulse },
  { id: 'server', label: 'Enterprise Servers & Network Racks', icon: Server },
  { id: 'software', label: 'Optional Software Suite', icon: Database },
]

const softwareProducts: { id: SoftwareProduct; name: string; brand: string; description: string; features: string[] }[] = [
  { id: 'sms', name: 'School Management System', brand: 'EduCore SMS', description: 'School administration configured to work on your new campus PC fleet.', features: ['Attendance & parent portals', 'Fee and voucher billing', 'Exam results & student records'] },
  { id: 'hms', name: 'Hospital Management System', brand: 'MedPoint HMS', description: 'Clinical workflows ready for reception terminals, OPD stations, and local infrastructure.', features: ['OPD / IPD patient queues', 'Digital prescriptions & lab results', 'Pharmacy inventory tracking'] },
  { id: 'pos', name: 'Retail & Pharmacy POS', brand: 'LinkPoint POS', description: 'A responsive point-of-sale layer configured for retail counters and pharmacy systems.', features: ['Barcode billing & thermal receipts', 'Stock and branch synchronization', 'Offline-first checkout'] },
]

const profileSpecs = {
  standard: {
    label: 'Standard lab fleet',
    cpu: 'Intel Core i5 / equivalent',
    memory: 'DDR4 or DDR5, workload matched',
    storage: 'NVMe SSD, image-ready',
    power: 'Power-efficient classroom profile',
    score: 78,
  },
  performance: {
    label: 'Performance lab fleet',
    cpu: 'Intel Core i7 / equivalent',
    memory: 'DDR5 or ECC options by platform',
    storage: 'High-throughput NVMe SSD',
    power: 'Balanced performance & acoustics',
    score: 92,
  },
} as const

function SchoolLabPanel() {
  const [profile, setProfile] = useState<keyof typeof profileSpecs>('standard')
  const spec = profileSpecs[profile]

  return (
    <div className="system-panel-grid">
      <div className="system-spec-panel">
        <div className="system-panel-heading"><span><CircuitBoard size={20} /> LAB FLEET SPECIFICATION</span><span className="hardware-live"><i /> CONFIGURABLE</span></div>
        <div className="profile-switch" role="group" aria-label="Select lab PC build profile">
          {Object.entries(profileSpecs).map(([id, value]) => (
            <button aria-pressed={profile === id} className={profile === id ? 'selected' : ''} key={id} onClick={() => setProfile(id as keyof typeof profileSpecs)} type="button">{value.label}</button>
          ))}
        </div>
        <dl className="hardware-spec-list">
          <div><dt><Cpu size={18} /> Processor</dt><dd>{spec.cpu}</dd></div>
          <div><dt><Layers3 size={18} /> Memory</dt><dd>{spec.memory}</dd></div>
          <div><dt><HardDrive size={18} /> Storage</dt><dd>{spec.storage}</dd></div>
          <div><dt><Zap size={18} /> Power profile</dt><dd>{spec.power}</dd></div>
        </dl>
        <div className="hardware-assurances">
          <span><Check size={17} /> Locked image deployment</span>
          <span><ShieldCheck size={17} /> 3-year hardware warranty</span>
        </div>
      </div>
      <div className="thermal-panel">
        <div className="thermal-panel-heading"><span><Thermometer size={19} /> THERMAL &amp; BENCHMARK</span><span>BUILD QA</span></div>
        <div className="thermal-visual">
          <div className="thermal-core"><Cpu size={39} /><span>CPU</span></div>
          <div className="thermal-ring ring-one" /><div className="thermal-ring ring-two" />
          <div className="thermal-orbit orbit-a" /><div className="thermal-orbit orbit-b" />
        </div>
        <div className="benchmark-score"><span>VALIDATION PROFILE</span><strong>{spec.score}<small>/100</small></strong></div>
        <div className="benchmark-track"><i style={{ width: `${spec.score}%` }} /></div>
        <p>Every fleet configuration is tested for stability, thermals, and repeatable imaging before deployment.</p>
        <div className="thermal-foot"><span>48-HOUR BURN-IN</span><span><Activity size={16} /> STRESS VERIFIED</span></div>
      </div>
    </div>
  )
}

function ClinicalPanel() {
  const [profile, setProfile] = useState<'reception' | 'diagnostic'>('reception')
  const diagnostic = profile === 'diagnostic'

  return (
    <div className="system-panel-grid">
      <div className="system-spec-panel clinical-panel">
        <div className="system-panel-heading"><span><HeartPulse size={20} /> 24/7 CLINICAL SYSTEMS</span><span className="hardware-live"><i /> DUTY-CYCLE READY</span></div>
        <div className="profile-switch" role="group" aria-label="Select clinical workstation profile">
          <button aria-pressed={!diagnostic} className={!diagnostic ? 'selected' : ''} onClick={() => setProfile('reception')} type="button">Reception &amp; OPD</button>
          <button aria-pressed={diagnostic} className={diagnostic ? 'selected' : ''} onClick={() => setProfile('diagnostic')} type="button">Diagnostic &amp; Admin</button>
        </div>
        <div className="clinical-workstation-visual">
          <div className="monitor-bezel"><div><Activity size={29} /><span>{diagnostic ? 'DIAGNOSTICS' : 'CLINICAL WORKFLOW'}</span></div></div>
          {diagnostic && <div className="monitor-bezel secondary-monitor"><div><Activity size={21} /><span>RESULTS</span></div></div>}
          <div className="monitor-stand" /><div className="monitor-base" />
        </div>
        <ul className="system-feature-list">
          <li><Check size={17} /> {diagnostic ? 'Multi-display support for diagnostics and administration' : 'Reception terminals for continuous patient check-in'}</li>
          <li><Check size={17} /> Low-noise cooling profiles for clinical spaces</li>
          <li><Check size={17} /> UPS integration and orderly power recovery</li>
          <li><Check size={17} /> 24/7-rated hardware options for always-on workloads</li>
        </ul>
      </div>
      <aside className="clinical-status-panel">
        <span className="hardware-live"><i /> DEPLOYMENT READY</span>
        <h3>{diagnostic ? 'Diagnostic workstation' : 'Clinical reception terminal'}</h3>
        <p>Duty-cycle, display, power backup, and acoustic requirements are matched to the specific clinical room and workflow.</p>
        <div className="clinical-status-metrics">
          <div><HeartPulse size={19} /><strong>24/7</strong><span>Duty-cycle options</span></div>
          <div><Zap size={19} /><strong>UPS</strong><span>Power integration</span></div>
          <div><Monitor size={19} /><strong>{diagnostic ? '2+' : '1–2'}</strong><span>Display setup</span></div>
        </div>
        <div className="clinical-footnote"><ShieldCheck size={17} /> Burn-in tested before handover</div>
      </aside>
    </div>
  )
}

function ServerRackPanel() {
  const [formFactor, setFormFactor] = useState<'rack' | 'tower'>('rack')
  const isRack = formFactor === 'rack'

  return (
    <div className="system-panel-grid">
      <div className="system-spec-panel server-panel">
        <div className="system-panel-heading"><span><Server size={20} /> SERVER &amp; NETWORK HARDWARE</span><span className="hardware-live"><i /> TOPOLOGY PREVIEW</span></div>
        <div className="profile-switch" role="group" aria-label="Select server form factor">
          <button aria-pressed={isRack} className={isRack ? 'selected' : ''} onClick={() => setFormFactor('rack')} type="button">Rack deployment</button>
          <button aria-pressed={!isRack} className={!isRack ? 'selected' : ''} onClick={() => setFormFactor('tower')} type="button">Tower server</button>
        </div>
        <div className="rack-diagram">
          <div className={`rack-frame${isRack ? '' : ' tower-frame'}`}>
            <div className="rack-unit"><span><Server size={21} /> {isRack ? 'Xeon / EPYC rack server' : 'Xeon / EPYC tower server'}</span><i /></div>
            <div className="rack-unit"><span><Database size={21} /> RAID storage array</span><i /></div>
            {isRack && <div className="rack-unit"><span><Network size={21} /> Managed PoE switch</span><i /></div>}
            <div className="rack-unit"><span><ShieldCheck size={21} /> pfSense / MikroTik gateway</span><i /></div>
          </div>
          <div className="rack-endpoints"><span /><span /><span /><span /></div>
        </div>
        <div className="rack-legend"><span><i className="legend-server" /> COMPUTE</span><span><i className="legend-network" /> NETWORK</span><span><i className="legend-security" /> SECURITY</span></div>
      </div>
      <aside className="server-detail-panel">
        <span className="server-detail-label">DESIGNED FOR YOUR ENVIRONMENT</span>
        <h3>{isRack ? 'Integrated rack systems' : 'Expandable tower servers'}</h3>
        <p>Compute, storage, network switching, and gateway appliances sized to your institution’s workloads and growth plan.</p>
        <ul className="system-feature-list">
          <li><Check size={17} /> Intel Xeon or AMD EPYC server platforms</li>
          <li><Check size={17} /> RAID storage arrays and backup planning</li>
          <li><Check size={17} /> Managed PoE switching and firewall gateways</li>
          <li><Check size={17} /> Rack layout, cooling, and cable organization</li>
        </ul>
        <div className="server-health"><span><i /> HARDWARE TOPOLOGY</span><strong>{isRack ? 'RACK / CENTRALIZED' : 'TOWER / EXPANDABLE'}</strong></div>
      </aside>
    </div>
  )
}

function OptionalSoftwarePanel() {
  const [selected, setSelected] = useState<SoftwareProduct>('sms')
  const product = softwareProducts.find(({ id }) => id === selected) ?? softwareProducts[0]

  return (
    <div className="optional-software-panel">
      <div className="software-addon-callout"><span><Database size={22} /> OPTIONAL SOFTWARE LAYER</span><p>Pre-installed software is an optional add-on available with any LinkPoint computer, workstation, or server deployment.</p></div>
      <div className="optional-software-content">
        <div className="software-switcher" role="tablist" aria-label="Optional bundled software previews">
          {softwareProducts.map(({ id, brand }) => (
            <button aria-selected={selected === id} className={selected === id ? 'selected' : ''} key={id} onClick={() => setSelected(id)} role="tab" type="button">{brand}</button>
          ))}
        </div>
        <motion.div
          animate={{ opacity: 1, x: 0 }}
          className="optional-product-card"
          initial={{ opacity: 0, x: 8 }}
          key={product.id}
          role="tabpanel"
          transition={{ duration: 0.18 }}
        >
          <div className="optional-product-icon">{product.id === 'sms' ? <Monitor size={25} /> : product.id === 'hms' ? <HeartPulse size={25} /> : <CircuitBoard size={25} />}</div>
          <span className="optional-product-brand">{product.brand} / OPTIONAL</span>
          <h3>{product.name}</h3>
          <p>{product.description}</p>
          <ul>{product.features.map((feature) => <li key={feature}><Check size={17} />{feature}</li>)}</ul>
          <div className="software-hardware-link"><Server size={18} /><span>Available pre-installed on a configured LinkPoint hardware system</span><ArrowUpRight size={17} /></div>
        </motion.div>
      </div>
    </div>
  )
}

export function SystemsShowcase() {
  const [activeTab, setActiveTab] = useState<SystemTab>('school')
  const currentTab = systemTabs.find(({ id }) => id === activeTab) ?? systemTabs[0]

  return (
    <section className="systems-showcase-section section-pad" id="hardware-specs">
      <div className="shell">
        <motion.div
          className="systems-showcase-intro"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          <div>
            <div className="eyebrow"><span className="eyebrow-line" /> HARDWARE ENGINEERING &amp; BUILD TIERS</div>
            <h2>Inspect the system.<br /><span>Trust the spec.</span></h2>
          </div>
          <p>Explore custom computer builds, clinical workstations, and server infrastructure. Add pre-installed institutional software only when it fits your deployment.</p>
        </motion.div>

        <motion.div
          className="systems-showcase-shell"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.06, ease: 'easeOut' }}
        >
          <div className="systems-showcase-toolbar">
            <div className="showcase-window-dots"><i /><i /><i /></div>
            <span><ShieldCheck size={17} /> LINKPOINT SYSTEMS / HARDWARE LAB</span>
            <span className="showcase-toolbar-status"><i /> SYSTEMS READY</span>
          </div>
          <div aria-label="Hardware system and software previews" className="systems-tablist" role="tablist">
            {systemTabs.map(({ id, label, icon: Icon }) => (
              <button
                aria-selected={activeTab === id}
                className={`systems-tab${activeTab === id ? ' is-active' : ''}`}
                id={`systems-tab-${id}`}
                key={id}
                onClick={() => setActiveTab(id)}
                role="tab"
                type="button"
              >
                <Icon size={19} />
                <span>{label}</span>
                {activeTab === id && <motion.span className="systems-tab-indicator" layoutId="systems-tab-indicator" />}
              </button>
            ))}
          </div>
          <div aria-labelledby={`systems-tab-${activeTab}`} className="systems-showcase-content" role="tabpanel">
            <div className="systems-panel-heading">
              <div><span className="systems-panel-kicker">SYSTEM PROFILE / {String(systemTabs.findIndex(({ id }) => id === activeTab) + 1).padStart(2, '0')}</span><h3>{currentTab.label}</h3></div>
              <span className="spec-reference"><CircuitBoard size={17} /> CONFIGURABLE TO YOUR SITE</span>
            </div>
            <motion.div
              animate={{ opacity: 1, y: 0 }}
              className="systems-tab-content"
              initial={{ opacity: 0, y: 8 }}
              key={activeTab}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'school' && <SchoolLabPanel />}
              {activeTab === 'clinical' && <ClinicalPanel />}
              {activeTab === 'server' && <ServerRackPanel />}
              {activeTab === 'software' && <OptionalSoftwarePanel />}
            </motion.div>
          </div>
          <div className="systems-showcase-footer"><span><ShieldCheck size={17} /> COMPONENT-MATCHED · STRESS-TESTED · INSTITUTION-READY</span><span><ArrowUpRight size={17} /> SPECIFICATIONS CONFIRMED DURING SCOPING</span></div>
        </motion.div>
      </div>
    </section>
  )
}
