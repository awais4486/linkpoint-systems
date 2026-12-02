import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  Check,
  CheckCircle2,
  Clock3,
  LoaderCircle,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  Server,
  ShieldCheck,
  X,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { siteConfig } from '../config/siteConfig'
import { hardwareTiers, type DeploymentConfig } from '../types/quote'

type QuoteModalProps = {
  open: boolean
  onClose: () => void
  config: DeploymentConfig | null
}

const addonLabels = {
  software: 'Optional pre-installed institutional software suite',
  networking: 'Structured LAN & Rack Cabling',
  amc: 'Annual Maintenance Contract (AMC)',
} as const

type Web3FormsResponse = {
  success?: boolean
  message?: string
  error?: string
}

function formatSummary(config: DeploymentConfig) {
  return `${config.institutionType} · ${config.quantity >= 200 ? '200+' : config.quantity} systems · ${config.hardwareTier}${config.addons.length > 0 ? ` · ${config.addons.map((addon) => addonLabels[addon]).join(', ')}` : ''}`
}

function getWhatsAppUrl(organization: string, config: DeploymentConfig | null, hardwareTier: string) {
  const phone = (siteConfig.contact.whatsappPhone || siteConfig.contact.phone || '').replace(/\D/g, '')
  if (!phone) return undefined

  const message = [
    'Hello LinkPoint Systems, I would like to discuss custom-built computer systems and an institutional hardware deployment.',
    `Organization: ${organization.trim() || 'Not provided'}`,
    `Institution type: ${config?.institutionType ?? 'Not specified'}`,
    `Workstation quantity: ${config ? (config.quantity >= 200 ? '200+' : config.quantity) : 'Not specified'}`,
    `Hardware tier: ${hardwareTier}`,
    `Add-ons: ${config?.addons.length ? config.addons.map((addon) => addonLabels[addon]).join(', ') : 'None selected'}`,
  ].join('\n')

  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
}

export function QuoteModal({ open, onClose, config }: QuoteModalProps) {
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [organization, setOrganization] = useState('')
  const [selectedHardwareTier, setSelectedHardwareTier] = useState(config?.hardwareTier ?? hardwareTiers[0])
  const [submitError, setSubmitError] = useState('')
  const whatsappUrl = getWhatsAppUrl(organization, config, selectedHardwareTier)

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  useEffect(() => {
    if (open) {
      setSubmitted(false)
      setIsSubmitting(false)
      setSubmitError('')
      setOrganization('')
      setSelectedHardwareTier(config?.hardwareTier ?? hardwareTiers[0])
    }
  }, [open, config])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return

    const data = new FormData(form)
    const requiredFields = ['organization', 'contactPerson', 'phone', 'email', 'city']
    const emptyField = requiredFields.find((field) => !String(data.get(field) ?? '').trim())
    if (emptyField) {
      const field = form.elements.namedItem(emptyField)
      if (field instanceof HTMLElement) field.focus()
      setSubmitError('Please complete each required field before submitting.')
      return
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_KEY?.trim()
    if (!accessKey) {
      setSubmitError('Quote email is not configured yet. Add VITE_WEB3FORMS_KEY to your local .env file. You can still send the setup via WhatsApp when a number is configured.')
      return
    }

    const orgName = String(data.get('organization')).trim()
    const contactPerson = String(data.get('contactPerson')).trim()
    const requestConfig = config
    const addons = requestConfig?.addons.map((addon) => addonLabels[addon]) ?? []
    const payload = {
      access_key: accessKey,
      subject: `Custom systems quote request — ${orgName}`,
      from_name: contactPerson,
      replyto: String(data.get('email')).trim(),
      name: orgName,
      email: String(data.get('email')).trim(),
      phone: String(data.get('phone')).trim(),
      city: String(data.get('city')).trim(),
      institution_type: requestConfig?.institutionType ?? 'Not specified',
      workstation_quantity: requestConfig ? (requestConfig.quantity >= 200 ? '200+' : requestConfig.quantity) : 'Not specified',
      hardware_tier: String(data.get('hardwareTier') ?? hardwareTiers[0]),
      add_ons: addons.length ? addons.join(', ') : 'None selected',
      requirements: String(data.get('requirements') ?? '').trim(),
    }

    setSubmitError('')
    setIsSubmitting(true)
    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const result = await response.json() as Web3FormsResponse
      if (!response.ok || result.success !== true) {
        setSubmitError(result.message || result.error || 'We could not send your quote request. Please try again or use WhatsApp.')
        return
      }

      setOrganization(orgName)
      setSubmitted(true)
    } catch {
      setSubmitError('We could not confirm that your request was sent. Check your connection and try again, or use WhatsApp.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          animate={{ opacity: 1 }}
          className="quote-overlay"
          exit={{ opacity: 0 }}
          initial={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose()
          }}
        >
          <motion.section
            animate={{ opacity: 1, y: 0, scale: 1 }}
            aria-labelledby="quote-modal-title"
            aria-modal="true"
            className="quote-modal"
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            role="dialog"
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            <div className="quote-modal-topline">
              <span><span className="quote-modal-live" /> LINKPOINT / PROJECT INTAKE</span>
              <button aria-label="Close quote request" className="quote-close" onClick={onClose} type="button"><X size={17} /></button>
            </div>
            {submitted ? (
              <motion.div animate={{ opacity: 1, y: 0 }} className="quote-confirmation" initial={{ opacity: 0, y: 8 }} role="status">
                <div className="confirmation-icon"><CheckCircle2 size={26} /></div>
              <span className="eyebrow">REQUEST SENT SUCCESSFULLY</span>
                <h2 id="quote-modal-title">Thanks, {organization}.</h2>
              <p>Your custom systems and hardware quote request has been sent to the LinkPoint Systems team.</p>
                {config && <div className="confirmation-config"><Check size={14} />{formatSummary(config)}</div>}
              <a aria-disabled={!whatsappUrl} className={`button whatsapp-button${whatsappUrl ? '' : ' is-unavailable'}`} href={whatsappUrl} rel="noreferrer" tabIndex={whatsappUrl ? undefined : -1} target="_blank">
                <MessageCircle size={15} /> Send via WhatsApp <ArrowUpRight size={14} />
              </a>
              <button className="button confirmation-close" onClick={onClose} type="button">Back to the site <ArrowRight size={15} /></button>
            </motion.div>
            ) : (
              <>
                <div className="quote-heading">
                  <span className="eyebrow"><span className="eyebrow-line" /> CUSTOM SYSTEMS &amp; HARDWARE</span>
                  <h2 id="quote-modal-title">Let’s spec your<br /><span>institutional build.</span></h2>
                  <p>Tell us about your computer systems, workstation fleet, or infrastructure requirements. Software is optional.</p>
                </div>
                {config && (
                  <div className="quote-config-summary">
                    <div className="quote-config-heading"><span><Network size={14} /> YOUR HARDWARE CONFIGURATION</span><button onClick={onClose} type="button"><ArrowLeft size={12} /> Edit setup</button></div>
                    <p>{formatSummary(config)}</p>
                  </div>
                )}
                <form aria-busy={isSubmitting} className="quote-form" noValidate onSubmit={handleSubmit}>
                  <label className="quote-field"><span><Building2 size={13} /> Organization name <b>*</b></span><input autoComplete="organization" name="organization" onChange={(event) => { setOrganization(event.target.value); setSubmitError('') }} placeholder="e.g. Northview College" required value={organization} /></label>
                  <label className="quote-field"><span>Contact person <b>*</b></span><input autoComplete="name" name="contactPerson" placeholder="Your full name" required /></label>
                  <label className="quote-field"><span><Phone size={13} /> Phone / WhatsApp <b>*</b></span><input autoComplete="tel" name="phone" pattern="[\d\s\(\)\+\.\-]{7,20}" placeholder="+__ ___ _______" required title="Enter a phone number with 7–20 digits or common phone separators." type="tel" /></label>
                  <label className="quote-field"><span><Mail size={13} /> Email <b>*</b></span><input autoComplete="email" name="email" placeholder="you@organization.com" required type="email" /></label>
                  <label className="quote-field"><span><MapPin size={13} /> City <b>*</b></span><input autoComplete="address-level2" name="city" placeholder="Your city" required /></label>
                  <label className="quote-field quote-field-tier"><span><Server size={13} /> Hardware tier</span><select name="hardwareTier" onChange={(event) => setSelectedHardwareTier(event.target.value as typeof hardwareTiers[number])} value={selectedHardwareTier}>{hardwareTiers.map((tier) => <option key={tier}>{tier}</option>)}</select></label>
                  <label className="quote-field quote-field-wide"><span>Project requirements <small>Optional</small></span><textarea defaultValue={config ? `Institution type: ${config.institutionType}\nQuantity: ${config.quantity >= 200 ? '200+' : config.quantity} systems\nAdd-ons: ${config.addons.length ? config.addons.map((addon) => addonLabels[addon]).join(', ') : 'None selected'}` : ''} name="requirements" placeholder="Tell us about locations, timelines, existing systems, or anything else we should know..." rows={3} /></label>
                  {submitError && <p className="quote-form-error" role="alert">{submitError}</p>}
                  <div className="quote-form-footnote"><ShieldCheck size={13} /> Submitted to LinkPoint Systems using Web3Forms.</div>
                  <button className="button quote-submit" disabled={isSubmitting} type="submit">
                    {isSubmitting ? <><LoaderCircle className="submit-spinner" size={15} /> Sending request…</> : <>Request System Quote <ArrowRight size={16} /></>}
                  </button>
                  <a aria-disabled={!whatsappUrl} className={`button whatsapp-button${whatsappUrl ? '' : ' is-unavailable'}`} href={whatsappUrl} rel="noreferrer" tabIndex={whatsappUrl ? undefined : -1} target="_blank">
                    <MessageCircle size={15} /> Send via WhatsApp <ArrowUpRight size={14} />
                  </a>
                </form>
              </>
            )}
            <div className="quote-modal-footer"><span><Clock3 size={12} /> DEPLOYMENT PLANNING / INTAKE</span><span>LINKPOINT SYSTEMS</span></div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
