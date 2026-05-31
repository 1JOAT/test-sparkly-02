
export const PROFILE = {
  name: 'Praise Oke',
  title: 'Full-Stack Developer & Wellness Advocate',
  tagline: 'Building digital experiences that promote health, balance, and well-being.',
  bio: `I'm a passionate full-stack developer from Nigeria who believes technology should enhance our well-being, not detract from it. With over 5 years of experience building web applications, I specialize in creating intuitive, accessible, and performant digital products focused on health and wellness.

When I'm not coding, you'll find me exploring local cuisine, staying active, or diving into community wellness initiatives. I bring the same dedication and mindfulness I practice in my personal life to every project I work on.`,
  avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
  resumeUrl: '#',
  email: 'praiseoke215@gmail.com',
  phone: '08125556472',
  location: 'Lagos, Nigeria',
  available: true,
};

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  { label: 'Skills', href: '/#skills' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Contact', href: '/#contact' },
];

export const SOCIAL_LINKS = [
  { platform: 'Email', url: 'mailto:praiseoke215@gmail.com', icon: 'mail', label: 'Email' },
];

export const SKILLS = [
  { name: 'React', level: 90, category: 'frontend' as const },
  { name: 'TypeScript', level: 85, category: 'frontend' as const },
  { name: 'Tailwind CSS', level: 92, category: 'frontend' as const },
  { name: 'JavaScript', level: 95, category: 'frontend' as const },
  { name: 'HTML/CSS', level: 95, category: 'frontend' as const },
  { name: 'Next.js', level: 80, category: 'frontend' as const },
  { name: 'Node.js', level: 85, category: 'backend' as const },
  { name: 'Express', level: 80, category: 'backend' as const },
  { name: 'PostgreSQL', level: 75, category: 'backend' as const },
  { name: 'MongoDB', level: 78, category: 'backend' as const },
  { name: 'REST APIs', level: 88, category: 'backend' as const },
  { name: 'Git & GitHub', level: 90, category: 'tools' as const },
  { name: 'Docker', level: 70, category: 'tools' as const },
  { name: 'VS Code', level: 95, category: 'tools' as const },
  { name: 'Figma', level: 72, category: 'tools' as const },
  { name: 'Meditation', level: 85, category: 'wellness' as const },
  { name: 'Nutrition', level: 80, category: 'wellness' as const },
  { name: 'Fitness', level: 78, category: 'wellness' as const },
  { name: 'Mindfulness', level: 88, category: 'wellness' as const },
];

export const PROJECTS = [
  {
    id: 'wellness-tracker',
    title: 'Wellness Tracker',
    description: 'A comprehensive health and wellness tracking app with habit monitoring, mood journaling, and fitness goals.',
    longDescription: 'Full-stack wellness application built with React and Node.js, featuring daily habit tracking, mood journaling, fitness goal setting, and progress analytics.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop',
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
  },
  {
    id: 'mindful-meals',
    title: 'Mindful Meals',
    description: 'A nutrition planning platform that helps users build healthy eating habits with personalized meal plans.',
    longDescription: 'Nutrition-focused web app with meal planning, calorie tracking, recipe suggestions, and grocery list generation.',
    tags: ['React', 'TypeScript', 'MongoDB', 'Express'],
    imageUrl: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&h=400&fit=crop',
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
  },
  {
    id: 'zen-focus',
    title: 'Zen Focus',
    description: 'A productivity app combining Pomodoro technique with guided meditation breaks for balanced work sessions.',
    longDescription: 'Productivity tool that integrates timed work sessions with mindfulness breaks, ambient sounds, and focus analytics.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
    imageUrl: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=600&h=400&fit=crop',
    liveUrl: '#',
    repoUrl: '#',
    featured: false,
  },
  {
    id: 'community-wellness',
    title: 'Community Wellness Hub',
    description: 'A platform connecting local wellness practitioners with community members for events and workshops.',
    longDescription: 'Community platform for discovering wellness events, booking workshops, and connecting with local health practitioners.',
    tags: ['Next.js', 'PostgreSQL', 'Tailwind CSS', 'Node.js'],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop',
    liveUrl: '#',
    repoUrl: '#',
    featured: true,
  },
];
  