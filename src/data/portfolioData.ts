export interface ProjectItem {
  id: string;
  title: string;
  statusLabel: string;
  category: string;
  year: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  stack: string[];
  primaryActionLabel: string;
  metrics: { label: string; value: string }[];
  highlights: string[];
  liveUrl: string;
  repoUrl: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface SkillCardItem {
  title: string;
  subtitle: string;
  items: string[];
}

export interface CodingJourneyProfile {
  platform: string;
  detail: string;
  url: string;
  actionLabel: string;
}

export const HERO_BANNER_IMAGE = '/src/assets/images/hero_alpine_lookout_1797258388061.jpg';

export const PROFILE_INFO = {
  brandName: 'Atul Tiwari',
  heroName: 'Atul Kumar Tiwari.',
  firstName: 'Atul',
  greeting: "Hello, I'm",
  role: 'Aspiring Software Developer',
  heroBio:
    'I build web applications, solve problems, and explore technologies to turn ideas into useful products.',
  location: 'Kanpur, India',
  discipline: 'Computer Science Engineering',
  aboutLead:
    "I'm a Computer Science Engineering student passionate about software development, problem-solving, and building real-world applications.",
  aboutSecondary:
    'I enjoy working across the full stack—from clean, responsive React interfaces and Node.js APIs to applied Python and computer vision prototypes—while strengthening my core foundations in Data Structures, Algorithms, and System Design.',
  quote: '“Consistency in problem-solving, clarity in code, and curiosity for what comes next.”',
  contactQuote: '“Your message might be the start of something amazing.”',
  contactInviteTitle: "Let's build something together.",
  contactInviteText:
    'Have an opportunity, an idea, or just want to connect? Feel free to reach out.',
  emails: ['at782453@gmail.com', 'atulkumartiwari8081@gmail.com'],
  phone: '8081866374',
  socials: {
    github: 'https://github.com',
    linkedin: 'https://linkedin.com',
    instagram: 'https://instagram.com',
    x: 'https://x.com',
    leetcode: 'https://leetcode.com',
  },
};

export const PROFILE_FACTS: ProfileFact[] = [
  { label: 'Education', value: 'B.Tech in CSE' },
  { label: 'Location', value: 'Kanpur, India' },
  { label: 'Primary Focus', value: 'Web Dev & DSA' },
  { label: 'Availability', value: 'Open to Opportunities' },
];

export const ABOUT_HIGHLIGHTS = [
  { value: 'CSE', label: 'Student' },
  { value: '200+', label: 'LeetCode problems' },
  { value: '3+', label: 'Projects' },
];

export const SKILL_CARDS: SkillCardItem[] = [
  {
    title: 'Programming',
    subtitle: 'Core Languages',
    items: ['Java', 'JavaScript', 'Python', 'C'],
  },
  {
    title: 'Web Development',
    subtitle: 'Frontend & Backend',
    items: ['React', 'HTML', 'CSS', 'Node.js'],
  },
  {
    title: 'Database',
    subtitle: 'Data Storage',
    items: ['MongoDB', 'MySQL'],
  },
  {
    title: 'Core CS',
    subtitle: 'Fundamentals',
    items: ['DSA', 'OOP', 'DBMS', 'OS'],
  },
];

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'zenxshop',
    title: 'ZenXShop',
    statusLabel: 'Deployed project',
    category: 'Full-Stack E-Commerce',
    year: '2026',
    summary:
      'A streetwear and fragrance e-commerce platform with shopping and dashboard functionality.',
    description:
      'ZenXShop is a full-stack online store built for modern streetwear apparel and fragrances. It includes product browsing, cart and checkout workflows, cloud-hosted media management via Cloudinary, and an integrated admin dashboard for catalog and order control.',
    image: '/src/assets/images/project_zenxshop_1797258849649.jpg',
    imageAlt:
      'Minimalist studio composition of a folded charcoal streetwear hoodie next to a glass fragrance bottle on travertine stone',
    stack: ['React', 'Vite', 'MongoDB', 'Cloudinary'],
    primaryActionLabel: 'Live Demo',
    metrics: [
      { label: 'Status', value: 'Deployed & Live' },
      { label: 'Media Pipeline', value: 'Cloudinary CDN' },
      { label: 'Database', value: 'MongoDB Atlas' },
    ],
    highlights: [
      'Complete storefront browsing with category filtering, product detail pages, and shopping cart state.',
      'Admin dashboard for adding, updating, and managing streetwear and fragrance inventory.',
      'Optimized image upload and delivery workflow powered by Cloudinary.',
    ],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
  {
    id: 'gesture-talk',
    title: 'Gesture Talk',
    statusLabel: 'Accessibility AI',
    category: 'Computer Vision',
    year: '2025',
    summary:
      'A sign-language recognition project designed to make communication easier for deaf and hard-of-hearing people.',
    description:
      'Gesture Talk captures real-time hand landmarks through MediaPipe and classifies sign-language gestures with a TensorFlow neural model served via Flask. Built with accessibility at its core to bridge everyday communication gaps smoothly in the browser.',
    image: '/src/assets/images/project_gesture_talk_1797258850526.jpg',
    imageAlt:
      'Open hand positioned in front of a laptop with subtle white hand landmark geometry lines for sign language recognition',
    stack: ['Python', 'MediaPipe', 'TensorFlow', 'Flask'],
    primaryActionLabel: 'View Project',
    metrics: [
      { label: 'Landmark Tracking', value: '21-Point MediaPipe' },
      { label: 'Inference Engine', value: 'TensorFlow Model' },
      { label: 'Web Service', value: 'Python Flask' },
    ],
    highlights: [
      'Real-time hand keypoint extraction using MediaPipe for reliable gesture tracking.',
      'Trained TensorFlow classifier translating recognized gestures into readable text output.',
      'Lightweight Flask backend streaming predictions to an approachable web interface.',
    ],
    liveUrl: 'https://github.com',
    repoUrl: 'https://github.com',
  },
];

export const CODING_PROFILES: CodingJourneyProfile[] = [
  {
    platform: 'LeetCode Profile',
    detail: '200+ DSA problems solved in Java & Python',
    url: 'https://leetcode.com',
    actionLabel: 'View Profile',
  },
  {
    platform: 'GitHub Contributions',
    detail: 'Full-stack apps, ML prototypes & steady commits',
    url: 'https://github.com',
    actionLabel: 'View GitHub',
  },
];

export const DSA_TOPICS: string[] = [
  'Arrays & Strings',
  'Recursion & Backtracking',
  'Linked Lists',
  'Stacks & Queues',
  'Trees & Binary Search Trees',
  'Graphs & Shortest Paths',
  'Dynamic Programming',
  'Greedy & Sliding Window',
];

export const PROGRAMMING_ACHIEVEMENTS: string[] = [
  'Solved 200+ algorithmic coding problems on LeetCode across Easy, Medium, and Hard sets.',
  'Built and deployed ZenXShop, an end-to-end e-commerce storefront with an admin dashboard.',
  'Engineered Gesture Talk to assist deaf and hard-of-hearing communication using computer vision.',
  'Maintained consistent coursework strength across DSA, OOP, DBMS, and Operating Systems.',
];
