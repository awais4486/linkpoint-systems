export type InstitutionType =
  | 'School / College Lab'
  | 'Hospital / Clinic'
  | 'Corporate Office'
  | 'Retail / Commercial'

export type HardwareTier =
  | 'Essential Office/Lab PC'
  | 'High-Performance Admin/CAD Workstation'
  | 'Server & Thin-Client Setup'

export type DeploymentAddon = 'software' | 'networking' | 'amc'

export type DeploymentConfig = {
  institutionType: InstitutionType
  quantity: number
  hardwareTier: HardwareTier
  addons: DeploymentAddon[]
}

export const institutionTypes: InstitutionType[] = [
  'School / College Lab',
  'Hospital / Clinic',
  'Corporate Office',
  'Retail / Commercial',
]

export const hardwareTiers: HardwareTier[] = [
  'Essential Office/Lab PC',
  'High-Performance Admin/CAD Workstation',
  'Server & Thin-Client Setup',
]

export const defaultDeploymentConfig: DeploymentConfig = {
  institutionType: institutionTypes[0],
  quantity: 30,
  hardwareTier: hardwareTiers[0],
  addons: [],
}
