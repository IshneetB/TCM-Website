// The four service areas, used by the homepage, the Services page and the
// Contact form ("What do you need help with?"). The `id` goes in the link,
// e.g. /contact?service=inspection, so keep ids short and don't rename them.
// Summaries and descriptions are drafts: please review them.

export type ServiceArea = {
  id: string
  name: string
  cta: string
  summary: string
  image: string
  imagePosition?: string
  items: { title: string; text: string }[]
}

export const serviceAreas: ServiceArea[] = [
  {
    id: 'management',
    name: 'Program and construction management',
    cta: 'Talk to us about management',
    summary: 'Experienced managers who keep transportation programs and construction projects on schedule, on budget and compliant, from planning through closeout.',
    image: '/images/community.webp',
    items: [
      { title: 'Program management', text: 'Oversight of multi-project transportation programs, from funding through delivery.' },
      { title: 'Construction management', text: 'Day-to-day management so work stays on schedule, on budget and compliant.' },
      { title: 'Project controls', text: 'Tracking cost, schedule and progress so decisions rest on current data.' },
      { title: 'Scheduling', text: 'Realistic baseline schedules and updates that flag delays early.' },
      { title: 'Cost estimating', text: 'Independent estimates for planning, bidding and change orders.' },
      { title: 'Risk management', text: 'Identifying and reducing risks before they become claims or delays.' },
    ],
  },
  {
    id: 'inspection',
    name: 'Inspection and quality',
    cta: 'Talk to us about inspection',
    summary: 'Field inspectors and engineers who verify the work meets plans, specifications and quality standards at every phase.',
    image: '/images/safety.webp',
    imagePosition: '72% center',
    items: [
      { title: 'Inspections and field engineering', text: 'On-site inspectors and engineers who check the work against plans and specifications.' },
      { title: 'QA/QC inspections', text: 'Quality assurance and quality control testing at every phase.' },
    ],
  },
  {
    id: 'construction',
    name: 'Highway heavy construction',
    cta: 'Talk to us about construction',
    summary: 'Class A highway heavy construction for paving, parking lots, site concrete, earthwork, demolition and utility work.',
    image: '/images/vision.webp',
    items: [
      { title: 'Paving and asphalt', text: 'Asphalt paving and resurfacing for roads, lots and access drives.' },
      { title: 'Parking lots', text: 'Construction, repair, striping and ADA-compliant markings.' },
      { title: 'Site concrete and structures', text: 'Curbs, sidewalks, pads, foundations and other site concrete.' },
      { title: 'Earthwork and grading', text: 'Excavation, fill and grading that set a stable base.' },
      { title: 'Selective demolition', text: 'Controlled removal of structures and pavement, protecting what stays.' },
      { title: 'Utilities (electric, water, gas)', text: 'Utility relocation, installation and coordination.' },
    ],
  },
  {
    id: 'technology',
    name: 'Technology',
    cta: 'Talk to us about IT solutions',
    summary: 'IT solutions and consulting that help project teams share data and make decisions faster.',
    image: '/images/tcm-crew.webp',
    imagePosition: '30% center',
    items: [
      { title: 'IT solutions and consulting', text: 'Technology that helps project teams share data and work faster.' },
    ],
  },
]
