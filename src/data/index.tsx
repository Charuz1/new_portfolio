import {
  FaReact,
  FaNodeJs,
  FaHtml5,
  FaCss3Alt,
  FaGitAlt,
  FaGithub,
  FaLinkedin,
  FaFacebook,
  FaFigma,
  FaDatabase,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiJavascript,
  SiMongodb,
  SiExpress,
  SiTailwindcss,
  SiRedux,
  SiPostman,
  SiJsonwebtokens,
} from 'react-icons/si';
import { VscCode } from 'react-icons/vsc';
import {
  HiCode,
  HiServer,
  HiTemplate,
  HiCube,
  HiLocationMarker,
  HiAcademicCap,
  HiBriefcase,
  HiMail,
  HiStatusOnline,
  HiFolder,
  HiChip,
  HiStar,
  HiClock,
} from 'react-icons/hi';
import React from 'react';

import type { NavLink, Project, Experience } from '../types';

export const navLinks: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Services', href: '#services' },
  { name: 'Contact', href: '#contact' },
];

export const typingTexts = [
  'MERN Stack Developer',
  'Full Stack Developer',
  'React & Node.js Developer',
  'Software Engineering Student',
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/Charuz1',
    icon: React.createElement(FaGithub),
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/charuka-herath-503122354',
    icon: React.createElement(FaLinkedin),
  },
  {
    name: 'Facebook',
    url: 'https://facebook.com/charuka',
    icon: React.createElement(FaFacebook),
  },
];

export const aboutInfo = [
  {
    icon: React.createElement(HiLocationMarker),
    label: 'Location',
    value: 'Kurunegala, Sri Lanka',
  },
  {
    icon: React.createElement(HiAcademicCap),
    label: 'Education',
    value: 'BICT(Hons) Undergraduate',
  },
  {
    icon: React.createElement(HiBriefcase),
    label: 'Experience',
    value: 'Entry Level',
  },
  {
    icon: React.createElement(HiMail),
    label: 'Email',
    value: 'herathcwh@gmail.com',
  },
  {
    icon: React.createElement(HiStatusOnline),
    label: 'Availability',
    value: 'Open to Work',
  },
];

export const stats = [
  {
    icon: React.createElement(HiFolder),
    label: 'Projects Completed',
    value: 15,
    suffix: '+',
  },
  {
    icon: React.createElement(HiChip),
    label: 'Technologies Learned',
    value: 20,
    suffix: '+',
  },
  {
    icon: React.createElement(HiStar),
    label: 'GitHub Repositories',
    value: 25,
    suffix: '+',
  },
  {
    icon: React.createElement(HiClock),
    label: 'Coding Hours',
    value: 2000,
    suffix: '+',
  },
];

export const skillCategories = [
  {
    title: 'Frontend',
    icon: React.createElement(HiCode),
    color: '#38bdf8',
    skills: [
      { name: 'React.js', icon: React.createElement(FaReact), level: 90, color: '#61DAFB' },
      { name: 'TypeScript', icon: React.createElement(SiTypescript), level: 80, color: '#3178C6' },
      { name: 'JavaScript', icon: React.createElement(SiJavascript), level: 90, color: '#F7DF1E' },
      { name: 'HTML5', icon: React.createElement(FaHtml5), level: 95, color: '#E34F26' },
      { name: 'CSS3', icon: React.createElement(FaCss3Alt), level: 90, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: React.createElement(SiTailwindcss), level: 88, color: '#06B6D4' },
      { name: 'Redux Toolkit', icon: React.createElement(SiRedux), level: 75, color: '#764ABC' },
    ],
  },
  {
    title: 'Backend',
    icon: React.createElement(HiServer),
    color: '#818cf8',
    skills: [
      { name: 'Node.js', icon: React.createElement(FaNodeJs), level: 85, color: '#339933' },
      { name: 'Express.js', icon: React.createElement(SiExpress), level: 85, color: '#ffffff' },
      { name: 'REST APIs', icon: React.createElement(HiServer), level: 88, color: '#38bdf8' },
      { name: 'JWT Auth', icon: React.createElement(SiJsonwebtokens), level: 80, color: '#fb923c' },
    ],
  },
  {
    title: 'Database',
    icon: React.createElement(FaDatabase),
    color: '#34d399',
    skills: [
      { name: 'MongoDB', icon: React.createElement(SiMongodb), level: 85, color: '#47A248' },
      { name: 'Mongoose', icon: React.createElement(FaDatabase), level: 82, color: '#880000' },
    ],
  },
  {
    title: 'Tools',
    icon: React.createElement(HiCube),
    color: '#f472b6',
    skills: [
      { name: 'Git', icon: React.createElement(FaGitAlt), level: 85, color: '#F05032' },
      { name: 'GitHub', icon: React.createElement(FaGithub), level: 90, color: '#ffffff' },
      { name: 'Postman', icon: React.createElement(SiPostman), level: 82, color: '#FF6C37' },
      { name: 'VS Code', icon: React.createElement(VscCode), level: 92, color: '#007ACC' },
      { name: 'Figma', icon: React.createElement(FaFigma), level: 70, color: '#F24E1E' },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: 'LifeVault AI',
    description: 'Smart document management with AI capabilities',
    longDescription:
      'An intelligent document management system powered by AI. Features OCR integration for document scanning, smart search functionality, and secure document storage built on the MERN stack.',
    tech: ['React', 'Node.js', 'MongoDB', 'Express', 'TypeScript'],
    features: ['Document Management', 'OCR Integration', 'Smart Search', 'Secure Storage'],
    image: '',
    github: 'https://github.com/Charuz1/Life_Vault',
    live: 'https://life-vault-alpha.vercel.app/',
    category: 'Full Stack',
  },
  {
    id: 2,
    title: 'Weather Hub',
    description: 'Real-time weather application with location search',
    longDescription:
      'A sleek weather application that provides real-time weather data, location-based search, and detailed forecasts. Built with React and integrated with weather APIs for accurate, up-to-date information.',
    tech: ['React', 'API Integration', 'CSS3', 'JavaScript'],
    features: ['Real-time Weather', 'Search Locations', 'Forecasts', 'Responsive UI'],
    image: '',
    github: 'https://github.com/Charuz1/Weather-Hub',
    live: '#',
    category: 'Frontend',
  },
  {
    id: 3,
    title: 'Japanese Learning Web Site',
    description: 'A platform to learn Japanese effectively',
    longDescription:
      'An interactive platform designed to help users learn the Japanese language. Includes various lessons, quizzes, and progress tracking to make learning engaging and effective.',
    tech: ['JavaScript', 'HTML', 'CSS', 'React'],
    features: ['Interactive Lessons', 'Quizzes', 'Progress Tracking', 'User Authentication'],
    image: '',
    github: 'https://github.com/Charuz1/japanese-learning-web-site',
    live: '#',
    category: 'Frontend',
  },
  {
    id: 4,
    title: 'To-Do List Web App',
    description: 'Simple but powerful task management application',
    longDescription:
      'A clean and efficient to-do list web application for managing daily tasks. Features intuitive UI for adding, editing, and deleting tasks with persistent storage.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Task Management', 'Persistent Storage', 'Responsive Design', 'Intuitive UI'],
    image: '',
    github: 'https://github.com/Charuz1/To-Do-List-Web-application',
    live: '#',
    category: 'Frontend',
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'Modern developer portfolio with premium design',
    longDescription:
      'A premium developer portfolio website featuring glassmorphism effects, smooth animations, and a responsive design optimized for showcasing projects and skills.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion', 'TypeScript'],
    features: ['Responsive Design', 'Animations', 'Dark Theme', 'Contact Form'],
    image: '',
    github: 'https://github.com/Charuz1/Portfolio_Updated',
    live: '#',
    category: 'Frontend',
  },
  {
    id: 6,
    title: 'Lumina Media Engine',
    description: 'Advanced media processing engine',
    longDescription:
      'A powerful media engine built for processing and managing digital media assets efficiently. Includes features for handling various media formats and transformations.',
    tech: ['JavaScript', 'Node.js', 'Express'],
    features: ['Media Processing', 'Format Conversion', 'Asset Management', 'API Integration'],
    image: '',
    github: 'https://github.com/Charuz1/lumina-media-engine',
    live: 'https://luminalk-git-main-charuz1s-projects.vercel.app/',
    category: 'Full Stack',
  }
];

export const experiences: Experience[] = [
  {
    id: 1,
    title: 'MERN Stack Learning Journey',
    company: 'Self-Directed Learning',
    period: '2023 - Present',
    description:
      'Embarked on a deep-dive into the MERN stack, mastering MongoDB, Express.js, React, and Node.js through intensive self-study, online courses, and hands-on project development.',
    tech: ['MongoDB', 'Express.js', 'React', 'Node.js'],
    type: 'education',
  },
  {
    id: 2,
    title: 'Full Stack Project Development',
    company: 'Personal Projects',
    period: '2023 - Present',
    description:
      'Designed and developed multiple full-stack web applications including social platforms, weather apps, and AI-powered document management systems using modern development practices.',
    tech: ['React', 'TypeScript', 'REST APIs', 'MongoDB'],
    type: 'project',
  },
  {
    id: 3,
    title: 'Freelance Web Development',
    company: 'Freelance',
    period: '2024 - Present',
    description:
      'Providing professional web development services to clients, building responsive, modern websites and web applications with a focus on performance and user experience.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'Git'],
    type: 'work',
  },
  {
    id: 4,
    title: 'Internship Preparation',
    company: 'Career Development',
    period: '2024 - Present',
    description:
      'Actively preparing for software engineering internships by building a strong portfolio, contributing to open-source projects, and practicing data structures and algorithms.',
    tech: ['DSA', 'System Design', 'Open Source', 'Portfolio'],
    type: 'education',
  },
];

export const services = [
  {
    id: 1,
    title: 'Frontend Development',
    description: 'Building modern, responsive React applications with cutting-edge UI/UX design.',
    features: ['React Applications', 'Responsive Design', 'State Management', 'Performance Optimization'],
    icon: React.createElement(HiCode),
  },
  {
    id: 2,
    title: 'Backend Development',
    description: 'Creating robust server-side applications with Node.js and Express.',
    features: ['REST APIs', 'Authentication Systems', 'Database Design', 'API Integration'],
    icon: React.createElement(HiServer),
  },
  {
    id: 3,
    title: 'Full Stack Development',
    description: 'End-to-end MERN stack application development from concept to deployment.',
    features: ['Complete MERN Apps', 'Real-time Features', 'Cloud Deployment', 'CI/CD Pipeline'],
    icon: React.createElement(HiCube),
  },
  {
    id: 4,
    title: 'UI/UX Development',
    description: 'Crafting beautiful, intuitive interfaces with modern design principles.',
    features: ['Modern Interfaces', 'Tailwind CSS', 'Framer Motion', 'Accessibility'],
    icon: React.createElement(HiTemplate),
  },
];
