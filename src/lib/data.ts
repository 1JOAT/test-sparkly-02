
import type { Project, Experience, SkillCategory } from '../types';

export const projects: Project[] = [
  {
    id: 'gob-framework',
    title: 'Gob Framework',
    description:
      'Built Gob Framework — A professional, high-performance Go CLI framework for building web applications with real-time hot-reloading and built-in MongoDB support. Experience modern Go development with professional scaffolding, automated project generation, and streamlined development workflows featuring instant code reloading, MongoDB integration, and comprehensive CLI tooling.',
    tags: ['Go', 'Cobra', 'MongoDB', 'CLI', 'Scaffolding'],
  },
  {
    id: 'blockchain-explorer',
    title: 'Blockchain Explorer',
    description:
      'Built Blockchain Explorer — A full-stack blockchain implementation with a cyberpunk-themed frontend and high-performance Rust backend. Experience real-time blockchain operations, proof-of-work mining, and transaction processing in a modern, responsive interface featuring live blockchain visualization, interactive mining, and real-time balance tracking.',
    tags: ['Rust', 'Axum', 'React', 'TypeScript', 'Vite'],
  },
  {
    id: 'linkly',
    title: 'Linkly',
    description:
      'Built Linkly — a modern full-stack web application that provides users with powerful tools to manage their digital presence and share multiple links efficiently. Built with a sleek, animated frontend and robust backend API, it combines URL shortening capabilities with personalized profile pages featuring multiple social and professional links in an elegant masonry layout.',
    tags: ['Go', 'Fiber', 'Next.js', 'TypeScript', 'MongoDB'],
  },
  {
    id: 'receiptbuddy',
    title: 'ReceiptBuddy MVP',
    description:
      'Built ReceiptBuddy — A tool that lets online sellers send branded digital receipts via WhatsApp chat, track sales, and access simple analytics needed to grow their businesses - boosting trust effortlessly.',
    tags: ['Next.js', 'Paystack', 'WhatsApp Business API', 'TypeScript'],
  },
  {
    id: 'js-formx',
    title: 'JS-Formx',
    description:
      'Built JS-FORMX — A Zero Config form validation library for JavaScript and TypeScript. It simplifies form validation by automatically handling common validation tasks without requiring any configuration, making it easy to integrate into web applications.',
    tags: ['Express.js', 'TypeScript', 'Vitest'],
  },
  {
    id: 'gasguru',
    title: 'GasGuru Telegram Bot',
    description:
      'Built GasGuru — a real-time cryptocurrency tracking bot that provides instant Ethereum gas fees and token price information. This bot features interactive menus, multiple token support (ETH, BTC, SOL, MATIC, BNB, XRP, DOGE, ADA), and seamless integration with CoinGecko API for accurate price data.',
    tags: ['Telegraf', 'Etherscan', 'Express.js', 'TypeScript'],
  },
  {
    id: 'etherlens',
    title: 'EtherLens',
    description:
      'Built EtherLens — a platform that transforms raw on-chain data into clear, digestible insights for everyday users and traders. It simplifies complex blockchain jargon, delivers real-time wallet analytics in milliseconds, and provides actionable metrics that actually make sense.',
    tags: ['Web3', 'Next.js', 'TypeScript', 'Etherscan'],
  },
  {
    id: 'chatz',
    title: 'AI-Native Chat Platform',
    description:
      'Built Chatz — a next-gen conversational platform designed for fast, intelligent, and engaging interactions. This MVP leverages Retrieval-Augmented Generation (RAG) and Qdrant for high-speed, context-aware chatting, integrates natural-feeling chat-to-chat flows.',
    tags: ['Express.js', 'Qdrant', 'React', 'Gemini'],
  },
  {
    id: 'tabzen',
    title: 'TabZen - Smart Tab Management',
    description:
      'A powerful Chrome extension that revolutionizes how you manage browser tabs. TabZen combines intelligent organization with a sleek interface to make tab management effortless and efficient.',
    tags: ['Chrome Extension', 'TypeScript'],
  },
];

export const experiences: Experience[] = [
  {
    role: 'Software Developer',
    company: 'Applic AI',
    period: 'December 2025 - February 2026',
    tags: ['TypeScript', 'Manifest', 'Chrome Runtime'],
  },
  {
    role: 'Software Engineer',
    company: 'Marketsmate Enterprise',
    period: 'May 2025 - Present',
    tags: ['Termii', 'Next.js', 'TypeScript', 'Paystack'],
  },
  {
    role: 'Backend Developer',
    company: 'OMOBILE World',
    period: '2025 - October 2025',
    tags: ['Node.js', 'TypeScript', 'MongoDB', 'Express.js'],
  },
  {
    role: 'Software Developer',
    company: 'Infinity Forex Academy',
    period: '2024 - May 2025',
    tags: ['PHP', 'Paystack', 'HTML', 'CSS'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    skills: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'HTML/CSS'],
  },
  {
    title: 'Backend Development',
    skills: ['Node.js', 'PHP', 'Go', 'Fiber', 'Rust'],
  },
  {
    title: 'Mobile Development',
    skills: ['React Native', 'Lynx'],
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase', 'Redis'],
  },
  {
    title: 'Tools & Version Control',
    skills: ['Git', 'Redux', 'Cline', 'VS Code', 'Postman'],
  },
];
