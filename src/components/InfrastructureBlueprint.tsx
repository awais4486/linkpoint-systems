import { motion } from 'framer-motion'
import { Activity, Database, Monitor, Server, ShieldCheck } from 'lucide-react'

const nodes = [
  {
    id: 'server',
    label: 'Custom server & rack',
    detail: 'Custom server build · power, cooling & RAID',
    icon: Server,
    className: 'node-server',
    delay: 0,
  },
  {
    id: 'lab',
    label: '50-PC school lab fleet',
    detail: '50 precision-built endpoints · imaged & validated',
    icon: Monitor,
    className: 'node-lab',
    delay: 0.2,
  },
  {
    id: 'opd',
    label: 'Hospital clinical workstations',
    detail: '24/7-rated terminals · quiet cooling & UPS ready',
    icon: Activity,
    className: 'node-opd',
    delay: 0.4,
  },
  {
    id: 'software',
    label: 'Optional bundled software',
    detail: 'Pre-installed SMS · HMS · POS software suite',
    icon: Database,
    className: 'node-pos',
    delay: 0.6,
  },
]

export function InfrastructureBlueprint() {
  return (
    <div className="blueprint-wrap" id="blueprint">
      <div className="blueprint-glow" />
      <motion.div
        animate={{ y: [0, -7, 0], rotateX: [0, 1, 0] }}
        className="blueprint-card"
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <div className="blueprint-topline">
          <div className="blueprint-heading">
            <span className="eyebrow">HARDWARE SYSTEMS / 001</span>
            <h2>Live systems deployment blueprint</h2>
          </div>
          <span className="live-status"><i /> LIVE</span>
        </div>

        <div className="blueprint-canvas">
          <svg
            aria-hidden="true"
            className="network-lines"
            preserveAspectRatio="none"
            viewBox="0 0 560 390"
          >
            <defs>
              <linearGradient id="lineGradient" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#06B6D4" stopOpacity=".75" />
                <stop offset="100%" stopColor="#3B82F6" stopOpacity=".35" />
              </linearGradient>
            </defs>
            <path d="M160 102 278 174 407 102M278 174 407 264M160 102 160 264 278 174" />
            <path className="line-dash" d="M160 102 278 174 407 102M278 174 407 264M160 102 160 264 278 174" />
            <circle cx="160" cy="102" r="3" />
            <circle cx="278" cy="174" r="3" />
            <circle cx="407" cy="102" r="3" />
            <circle cx="160" cy="264" r="3" />
            <circle cx="407" cy="264" r="3" />
          </svg>

          <div className="blueprint-grid-label label-core">SYSTEMS BUILD <span>HARDWARE FIRST</span></div>
          {nodes.map(({ id, label, detail, icon: Icon, className, delay }) => (
            <motion.div
              animate={{ opacity: [0.72, 1, 0.72] }}
              className={`infra-node ${className}`}
              key={id}
              transition={{ duration: 3.2, repeat: Infinity, delay, ease: 'easeInOut' }}
              tabIndex={0}
            >
              <span className="node-icon"><Icon size={18} strokeWidth={1.7} /></span>
              <span className="node-copy">
                <strong>{label}</strong>
                <small><i /> Connected</small>
              </span>
              <span className="node-tooltip" role="tooltip">{detail}</span>
            </motion.div>
          ))}

          <div className="blueprint-grid-label label-edge">OPTIONAL SOFTWARE</div>
        </div>

        <div className="blueprint-footer">
          <div className="security-label"><ShieldCheck size={15} /> TESTED BEFORE HANDOVER</div>
          <div className="telemetry"><span>3</span> HARDWARE BUILDS <b /> <span>1</span> OPTIONAL SUITE</div>
        </div>
      </motion.div>
      <div className="blueprint-orbit orbit-one" />
      <div className="blueprint-orbit orbit-two" />
    </div>
  )
}
