export interface Project {
  id: string;
  title: string;
  description: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
  website: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  bio: string;
  skills: string[];
  projects: Project[];
  social: SocialLinks;
  avatarUrl: string;
  themeColor: 'purple' | 'blue' | 'green' | 'orange' | 'pink';
  template: 'modern' | 'minimal' | 'creative' | 'futuristic';
  isDark: boolean;
}

export const defaultPortfolio: PortfolioData = {
  name: 'Alex Johnson',
  role: 'Full-Stack Developer',
  bio: 'Passionate developer crafting beautiful digital experiences. I love building products that make a difference.',
  skills: ['React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'Python'],
  projects: [
    { id: '1', title: 'AI Dashboard', description: 'Real-time analytics platform with ML-powered insights and predictive modeling.' },
    { id: '2', title: 'E-Commerce Platform', description: 'Modern shopping experience with seamless checkout and inventory management.' },
  ],
  social: { github: 'https://github.com', linkedin: 'https://linkedin.com', twitter: '', website: '' },
  avatarUrl: '',
  themeColor: 'purple',
  template: 'modern',
  isDark: true,
};
