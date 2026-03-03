export type ContactKind = 'phone' | 'site' | 'instagram'

export interface NavItem {
  label: string
  href: string
}

export interface StatItem {
  value: string
  label: string
}

export interface ServiceItem {
  title: string
  description: string
}

export interface EquipmentItem {
  title: string
  icon: string
  description: string
}

export interface WorkflowStep {
  title: string
  description: string
}

export interface ProjectItem {
  title: string
  image: string
}

export interface ContactLink {
  label: string
  href: string
  kind: ContactKind
}

export interface SectionContent {
  id: string
  eyebrow: string
  title: string
  description: string
}

export interface CollectionSection<T> extends SectionContent {
  items: T[]
}

export interface BrandInfo {
  shortName: string
  legalName: string
  descriptor: string
  phoneDisplay: string
  phoneHref: string
  website: string
  websiteLabel: string
  instagram: string
  instagramHandle: string
}

export interface HeroContent {
  id: string
  kicker: string
  title: string
  description: string
  badges: string[]
}

export interface ProjectsContent extends CollectionSection<ProjectItem> {
  partners: string[]
  partnerNote: string
}

export interface ContactsContent extends SectionContent {
  caption: string
  links: ContactLink[]
}

export interface CompanyContent {
  brand: BrandInfo
  nav: NavItem[]
  hero: HeroContent
  stats: CollectionSection<StatItem>
  services: CollectionSection<ServiceItem>
  equipment: CollectionSection<EquipmentItem>
  workflow: CollectionSection<WorkflowStep>
  projects: ProjectsContent
  contacts: ContactsContent
  footerNote: string
}
