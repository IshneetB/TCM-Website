// Edit this file to change all text on the Home page.
// Pictures live in /public/images. Use .webp files where possible (much smaller).
// Icons are named in src/components/Icon.tsx.

export const hero = {
  slides: [
    {
      title: 'Technology. Construction. Management.',
      text: 'Driven to deliver a better world together',
      image: '/images/tcm-crew.webp',
      alt: 'TCM crew members in hi-vis vests watching a concrete pour',
    },
    {
      title: 'Vision got larger',
      text: 'Helping deliver projects that enable future generations to thrive',
      image: '/images/concrete-pour.webp',
      alt: 'TCM crew guiding concrete from a mixer truck chute around new bollards',
    },
    {
      title: 'Building a better community together',
      text: 'Delivering transportation and infrastructure projects with integrity, technical excellence and a commitment to the communities we serve.',
      image: '/images/community.webp',
      alt: 'TCM inspector beside a concrete mixer truck during a pour',
    },
  ],
  primaryButton: { label: 'Our services', to: '/services' },
  secondaryButton: { label: 'Contact us', to: '/contact' },
}

// Short facts shown in the strip under the hero
export const credentials = [
  { icon: 'badge', text: 'Certified DBE' },
  { icon: 'badge', text: 'SWaM certified' },
  { icon: 'cone', text: 'Class A highway heavy contractor' },
  { icon: 'pin', text: 'Northern Virginia' },
]

export const features = {
  title: 'Delivering projects safely, on time and to the highest standard',
  text: 'We build rigorous quality control and a safety-first culture into every phase, from planning through closeout, so clients get reliable results and every crew member goes home safe.',
  image: '/images/safety.webp',
  alt: 'Two TCM crew members in hi-vis vests on site',
  items: [
    { icon: 'hardhat', title: 'Health & Safety', text: 'A safety-first culture on every site.' },
    { icon: 'shield', title: 'Integrity', text: 'Honest, transparent work with clients and partners.' },
    { icon: 'sprout', title: 'Environment', text: 'Protecting the communities and resources around our projects.' },
    { icon: 'leaf', title: 'Sustainability', text: 'Infrastructure built to serve future generations.' },
  ],
}

// The service areas themselves live in src/content/services.ts
export const services = {
  title: 'Our services',
  text: 'TCM is a full-service highway heavy construction, construction management and engineering solutions company serving public and private owners and contractors.',
}

export const process = {
  title: 'Our working process',
  steps: ['Design build', 'Preliminary drawings', 'Detail drawings', 'Construction and consulting'],
}

// Titles describe the photos; replace with real project names and locations when you have them.
export const work = {
  title: 'Recent work in the field',
  items: [
    { image: '/images/vision.webp', alt: 'Accessible parking spaces with fresh blue and yellow striping', type: 'Paving and parking lots', title: 'Parking lot restriping and ADA markings' },
    { image: '/images/community.webp', alt: 'Concrete chute pouring into formwork beside a TCM inspector', type: 'Site concrete and structures', title: 'Concrete pour and field inspection' },
  ],
}

export const commitment = {
  title: 'Driven to deliver a better world together',
  text: 'We\'re committed to technical excellence, honest partnership and sustainable results, delivering the transportation and infrastructure projects that communities depend on.',
  button: { label: 'More about TCM', to: '/about' },
}

export const testimonials = {
  title: 'What clients say',
  items: [
    { name: 'Robert Miller', quote: 'TCM has consistently delivered quality work. They have expertise, experience and perspective to lead small and large infrastructure programs.' },
    { name: 'Mark Thompson', quote: 'TCM has been very professional in their handling of our contractor and subcontractors. We are pleased with their services.' },
  ],
}

// Blue call-to-action band at the bottom of Home, About and Services
export const ctaBottom = {
  title: "Let's build your next project together",
  text: 'Tell us about your highway, transportation or site project and we\'ll get back to you.',
  primary: { label: 'Contact us', to: '/contact' },
}
