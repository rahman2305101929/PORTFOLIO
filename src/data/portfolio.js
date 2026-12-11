// Single source of truth — edit content here only.
export const profile = {
  name: 'Md. Hasibur Rahman',
  role: 'Undergraduate · Software Developer',
  degree: 'B.Sc. in Computer Science & Engineering',
  university: 'Daffodil International University',
  location: 'Dhaka, Bangladesh',
  image: '/images/profile1.jpg',
  email: 'rahman2305101929@diu.edu.bd',
  github: '', // e.g. https://github.com/username
  linkedin: '', // e.g. https://linkedin.com/in/username
  tagline:
    'I craft games, interfaces and visuals — blending clean code with thoughtful UI/UX and immersive map design.',
  about: [
    "I'm a CSE undergraduate at Daffodil International University with a strong interest in software development.",
    'Beyond code, I love gaming, UI/UX, graphic design and editing — which shapes how I build: functional first, beautiful always.',
    'I also work as a freelancer on Fiverr and have designed maps for a gaming application.',
  ],
};

export const skills = [
  { title: 'Languages', items: ['C', 'Java', 'HTML'] },
  { title: 'Design', items: ['UI/UX', 'Graphic Design', 'Editing', 'Map Design'] },
  { title: 'Interests', items: ['Software Development', 'Gaming', 'UI/UX', 'Graphic Design'] },
];

export const projects = [
  {
    title: 'Urban Coin Quest',
    type: 'Game',
    description:
      'A city-themed coin collecting game with custom-designed maps and an engaging quest-driven gameplay loop.',
    tags: ['Game', 'Map Design', 'UI/UX'],
    image: '/images/urban-coin-quest.jpg',
    link: '', // live/demo URL
    repo: '', // source URL
  },
];

export const experience = [
  {
    role: 'Freelancer',
    place: 'Fiverr',
    description: 'Delivering design and development gigs for international clients.',
  },
  {
    role: 'Map Designer',
    place: 'Gaming Application',
    description: 'Designed game maps focusing on playability, flow and visual identity.',
  },
];

export const certifications = ['UI/UX', 'Graphic Design', 'C Programming'];
