
export interface Skill {
  name: string;
  category: 'Programming' | 'Data Analytics' | 'Visualization' | 'Cloud' | 'Tools';
  icon: string;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  link?: string;
  image: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}
