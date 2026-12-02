export const siteConfig = {
  brandName: 'LinkPoint Systems',
  tagline: 'Custom-built systems. Engineered for institutions.',
  division: {
    name: 'DeskSide IT',
    description: 'On-site rapid support for the moments that cannot wait.',
  },
  contact: {
    email: 'waisigondal4486@gmail.com',
    phone: '+923390104486',
    whatsappPhone: '923390104486',
  },
  navigation: [
    { label: 'Systems & Builds', href: '#solutions' },
    { label: 'Infrastructure', href: '#infrastructure' },
    { label: 'Hardware Specs', href: '#hardware-specs' },
    { label: 'Configurator', href: '#configurator' },
  ],
  pillars: [
    {
      id: 'workstations',
      number: '01',
      title: 'Custom Computer Systems & Institutional PC Builds',
      description:
        'Custom-assembled, stress-tested computer fleets and workstations for classrooms, clinical teams, and enterprise operations.',
      audiences: ['10–200+ PC labs', 'Clinical workstations', 'Admin & CAD systems', 'Servers'],
      includes: [
        'Component planning, precision assembly, and thermal validation',
        '48-hour burn-in testing and locked image deployment',
        'On-site installation, handover, and hardware warranty',
      ],
      icon: 'systems',
    },
    {
      id: 'infrastructure',
      number: '02',
      title: 'Enterprise Hardware Infrastructure & Networking',
      description:
        'Resilient server rooms, secure campus networks, and support for the hardware institutions depend on.',
      audiences: ['Cat6 / fiber LAN', 'Servers & racks', 'Firewalls & CCTV', 'DeskSide IT / AMC'],
      includes: [
        'Structured cabling, managed switching, and rack integration',
        'MikroTik / pfSense gateways, biometrics, and IP CCTV',
        'Preventive maintenance and on-site hardware support',
      ],
      icon: 'infrastructure',
    },
    {
      id: 'software-addon',
      number: '03',
      title: 'Optional Pre-Installed Institutional Software',
      description:
        'A ready-to-use software layer available with LinkPoint hardware deployments—not the center of the build.',
      audiences: ['EduCore SMS', 'MedPoint HMS', 'Retail / Pharmacy POS'],
      includes: [
        'Pre-configured school administration and parent portals',
        'Hospital patient, diagnostics, and pharmacy workflows',
        'Retail and pharmacy point-of-sale systems',
      ],
      icon: 'optional-software',
    },
  ],
} as const

export type ServicePillar = (typeof siteConfig.pillars)[number]
