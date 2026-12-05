// Edit this file to change the words on your site.
export const about =
  "I'm an Informatics Engineering student at Hasanuddin University, Indonesia whos passionate about creating interactive, user-friendly digital experiences, combining a strong foundation in computer science with creative media skills to design intuitive interfaces and meaningful digital solutions."

export type Project = {
  name: string
  context: string
  role: string
  summary: string
  highlights: string[]
  tags: string[]
  image?: string // e.g. '/myocare.png' (put the file in the public folder)
  link?: string
}

export const projects: Project[] = [
  {
    name: 'Myocare',
    context: 'IT FEST, FILKOM UB',
    role: 'Primary designer',
    summary: 'A digital platform that closes communication and care gaps between elderly people, their families and their caregivers.',
    highlights: [
      'Created the brand identity, including the logo.',
      'Designed an accessible, intuitive interface built around the needs of elderly users.',
    ],
    tags: ['UI/UX', 'Brand identity', 'Accessibility'],
    image: '/myocare.webp',
  },
  {
    name: 'Salama Coffee & Art',
    context: 'UINAM Branding Sprint, 3rd place',
    role: 'Design sketching and brand strategy',
    summary: 'A branding competition entry that took our team to 3rd place.',
    highlights: [
      'Sketched the foundational design elements.',
      'Developed strategies to make the brand more attractive to its audience.',
    ],
    tags: ['Branding', 'Sketching', 'Strategy'],
    image: '/salama.webp',
  },
  {
    name: 'Chiikawa Dream Board',
    context: 'Google Developer Groups on Campus',
    role: 'Frontend developer and illustrator',
    summary: 'An interactive website with a hand-illustrated visual world.',
    highlights: [
      'Helped brainstorm the initial concept and user experience.',
      'Owned the visual design and illustrated every graphic asset in Ibis Paint.',
    ],
    tags: ['Frontend', 'Illustration', 'Ibis Paint'],
    image: '/chiikawa.webp',
  },
  {
    name: 'Suara Angka',
    context: 'Accessible math tutoring',
    role: 'Logo and interface designer',
    summary: 'A math tutoring platform that helps learners with disabilities strengthen their math education.',
    highlights: ['Designed the logo.', 'Designed the platform interface.'],
    tags: ['UI design', 'Logo', 'Education'],
    image: '/suaraangka.webp',
  },
]

export const experience = [
  { role: 'Creative Media Staff', org: 'ICC Unhas' },
  { role: 'Event Organizer Staff', org: 'Recursion 2.0' },
  { role: 'Public Relations Staff', org: 'Seminar Coder Institute 2026' },
  { role: 'Public Relations Coordinator', org: 'Englishteens SMAN 13 MAKASSAR' },
]

export const marquee = [
  ['Figma', 'TypeScript', 'React', 'Tailwind CSS', 'Git', 'GitHub', 'VS Code', 'Node.js'],
  ['HTML', 'CSS', 'JavaScript', 'C', 'Python', 'C++', 'Java', 'Ibis Paint', 'Canva'],
]

export const toolGroups = [
  { title: 'Design', items: ['Figma', 'Ibis Paint', 'Canva'] },
  { title: 'Web', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Node.js'] },
  { title: 'Languages', items: ['C', 'C++', 'Python', 'Java'] },
  { title: 'Workflow', items: ['Git', 'GitHub', 'VS Code'] },
]

export const email = 'fakhirohpannyiwi@gmail.com'
export const links = [
  { label: 'Email', href: `mailto:${email}` },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/fakhiroh-pannyiwi' },
  { label: 'GitHub', href: 'https://github.com/hiiroz-themenace' },
  { label: 'Instagram', href: 'https://www.instagram.com/page.hiiroz' },
  { label: 'Spotify', href: 'https://open.spotify.com/user/312csm3iq3r3flv2rr6y6uveubay' },
]
