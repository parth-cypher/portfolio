import {
  FiArrowUpRight,
  FiGithub,
  FiGlobe,
  FiLayers,
  FiLinkedin,
  FiMail,
  FiPenTool,
  FiTwitter,
} from 'react-icons/fi'

export const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const profile = {
  name: 'Parth P Patil',
  role: 'Creative Developer & Freelancer',
  location: 'India',
  availability: 'Available for selected freelance work',
  email: 'parthpatil8106@gmail.com',
  resume: '/resume.html',
  github: 'https://github.com/parth-cypher',
  linkedin: 'https://www.linkedin.com/in/parth-patil-32ab08394',
  twitter: 'https://x.com/parthppatil8',
  headline: 'Creative Developer & Freelancer building premium web experiences and real-world projects in AI, frontend, and full-stack development.',
  building:
    'Currently building a freelance and product-based career through thoughtful design, real projects, and steady growth.',
  tagline:
    'A second-year BTech CSE student with a founder mindset, shaping clean systems and refined interfaces for real-world use.',
  intro:
    'My work sits between thoughtful interface design and clean engineering: light, responsive, cinematic when useful, and always built with a long-term mindset.',
  about:
    'I am a second-year BTech CSE student, creative developer, and freelancer building with a founder mindset. I care about thoughtful interfaces, clean systems, and projects that feel credible enough for real clients. My path is shaped by steady growth: AI workflows, full-stack product architecture, and premium frontend work that turns ideas into useful, polished digital experiences.',
}

export const stats = [
  { value: '93.3%', label: 'Accuracy' },
  { value: '3+', label: 'Projects' },
  { value: '1', label: 'Paid Client Project' },
  { value: 'Full-Stack', label: 'Learning Path' },
]

export const education = [
  {
    level: 'SSC',
    institution: 'SPM School, Parshuram, Chiplun',
    location: '415605',
  },
  {
    level: 'HSC',
    institution: 'Ligade Patil Junior College of Science and Technology, Karad',
    location: '415110',
  },
  {
    level: 'Current',
    institution: 'D. Y. Patil School of Science and Technology, Tathawade',
    location: '411033',
    detail: 'Second Year BTech CSE',
  },
]

export const skillGroups = [
  { title: 'Frontend', items: ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind'] },
  { title: 'Backend', items: ['Node.js', 'Express', 'MongoDB'] },
  { title: 'AI / ML', items: ['Python', 'TensorFlow', 'MobileNetV2'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'Framer Motion', 'Figma', 'Vercel'] },
]

export const services = [
  {
    icon: FiLayers,
    title: 'Frontend Systems',
    text: 'Responsive React interfaces with clean hierarchy, strong spacing, and subtle motion that supports the story.',
  },
  {
    icon: FiGlobe,
    title: 'Client Websites',
    text: 'Professional one-page and service websites shaped around trust, clarity, conversion, and easy deployment.',
  },
  {
    icon: FiPenTool,
    title: 'Creative Direction',
    text: 'Editorial layouts, calm visual systems, and premium presentation choices that make a brand feel intentional.',
  },
  {
    icon: FiArrowUpRight,
    title: 'Founder Mindset',
    text: 'Practical product judgment, steady communication, and a bias toward shipping work that can be used.',
  },
]

export const socials = [
  { label: 'GitHub', href: profile.github, icon: FiGithub },
  { label: 'LinkedIn', href: profile.linkedin, icon: FiLinkedin },
  { label: 'X / Twitter', href: profile.twitter, icon: FiTwitter },
  { label: 'Email', href: `mailto:${profile.email}`, icon: FiMail },
]
