
import { Skill, Project, Experience } from './types';

export const RESUME_DATA = {
  name: "Debadatta Swain",
  title: "AI/ML Engineer & Data Analyst",
  location: "Bhubaneswar, Odisha, India",
  email: "devadattaswain7@gmail.com",
  phone: "7894243481",
  linkedin: "https://www.linkedin.com/in/debadatta-swain-0094b42b7?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
  github: "https://github.com/DEBADATTA2004/Portfolio.git",
  resume: "#", // Placeholder for actual resume PDF link
  summary: "Detail-oriented final-year Computer Science Engineering student specializing in AI/ML and Data Analytics. Experienced in data cleaning, visualization, and cloud-based analytics through hands-on internships.",
  education: {
    institution: "Gandhi Engineering College",
    degree: "B.Tech in Computer Science & Engineering (AI/ML)",
    period: "Sep 2022 – May 2026"
  }
};

export const SKILLS: Skill[] = [
  { name: 'Python', category: 'Programming', icon: '🐍' },
  { name: 'HTML/CSS', category: 'Programming', icon: '🎨' },
  { name: 'Pandas', category: 'Data Analytics', icon: '🐼' },
  { name: 'NumPy', category: 'Data Analytics', icon: '🔢' },
  { name: 'Matplotlib', category: 'Data Analytics', icon: '📊' },
  { name: 'Tableau', category: 'Visualization', icon: '📈' },
  { name: 'Power BI', category: 'Visualization', icon: '💹' },
  { name: 'Google Cloud', category: 'Cloud', icon: '☁️' },
  { name: 'IBM Cloud', category: 'Cloud', icon: '🌩️' },
  { name: 'Git/GitHub', category: 'Tools', icon: '🐙' }
];

export const PROJECTS: Project[] = [
  {
    title: "Second-Hand Car Sales Analysis",
    description: "End-to-end data analytics project identifying pricing trends and demand patterns using Kaggle datasets. Implemented deep data cleaning and interactive dashboards.",
    tags: ["Python", "Pandas", "Tableau", "Matplotlib"],
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "AI/ML Predictive Modeling",
    description: "Specialized models for structured data classification and regression tasks focusing on accuracy and feature engineering.",
    tags: ["Scikit-Learn", "Python", "Data Cleaning"],
    image: "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "UI/UX Case Study - E-commerce",
    description: "Comprehensive design workflow from wireframing to high-fidelity prototyping focusing on user retention for social-commerce.",
    tags: ["Figma", "UI/UX", "Visual Design"],
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?auto=format&fit=crop&q=80&w=800"
  }
];

export const EXPERIENCES: Experience[] = [
  {
    company: "CTTC Bhubaneswar",
    role: "Data Analytics Intern",
    period: "Jun 2024 – Aug 2024",
    location: "Bhubaneswar, Odisha",
    highlights: [
      "Performed data cleaning and preprocessing on structured datasets using Python.",
      "Utilized Pandas and Seaborn to generate actionable business insights.",
      "Designed interactive dashboards in Tableau for stakeholder reporting.",
      "Collaborated with teams to support data-driven decision-making."
    ]
  }
];
