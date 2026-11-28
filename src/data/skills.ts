export type SkillLevel = 'experienced' | 'practiced' | 'familiar';

export interface Skill {
  name: string;
  level: SkillLevel;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'cloud',
    title: 'Cloud — AWS',
    icon: 'Cloud',
    skills: [
      { name: 'EC2', level: 'practiced' },
      { name: 'S3', level: 'practiced' },
      { name: 'IAM', level: 'practiced' },
      { name: 'VPC', level: 'practiced' },
      { name: 'Lambda', level: 'practiced' },
      { name: 'API Gateway', level: 'familiar' },
      { name: 'CloudWatch', level: 'practiced' },
      { name: 'Amazon ECR', level: 'familiar' },
      { name: 'AWS CLI', level: 'practiced' },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    icon: 'GitBranch',
    skills: [
      { name: 'Docker', level: 'practiced' },
      { name: 'Docker Compose', level: 'practiced' },
      { name: 'Docker Hub', level: 'practiced' },
      { name: 'GitHub Actions', level: 'practiced' },
      { name: 'CI/CD Pipelines', level: 'practiced' },
    ],
  },
  {
    id: 'orchestration',
    title: 'Orchestration',
    icon: 'Layers',
    skills: [
      { name: 'Kubernetes', level: 'practiced' },
      { name: 'Minikube', level: 'practiced' },
      { name: 'Deployments & Services', level: 'practiced' },
      { name: 'Persistent Volumes', level: 'practiced' },
    ],
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    icon: 'Code2',
    skills: [
      { name: 'Terraform', level: 'practiced' },
    ],
  },
  {
    id: 'os',
    title: 'Operating Systems',
    icon: 'Terminal',
    skills: [
      { name: 'Linux / Ubuntu', level: 'practiced' },
      { name: 'Windows', level: 'experienced' },
      { name: 'Bash', level: 'familiar' },
    ],
  },
  {
    id: 'vcs',
    title: 'Version Control',
    icon: 'GitBranch',
    skills: [
      { name: 'Git', level: 'practiced' },
      { name: 'GitHub', level: 'practiced' },
    ],
  },
  {
    id: 'programming',
    title: 'Programming',
    icon: 'Code',
    skills: [
      { name: 'Python', level: 'practiced' },
      { name: 'JavaScript', level: 'practiced' },
      { name: 'TypeScript', level: 'familiar' },
      { name: 'Bash scripting', level: 'familiar' },
    ],
  },
  {
    id: 'web',
    title: 'Web Technologies',
    icon: 'Globe',
    skills: [
      { name: 'React', level: 'practiced' },
      { name: 'Flask', level: 'practiced' },
      { name: 'Node.js', level: 'practiced' },
      { name: 'Express.js', level: 'practiced' },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: 'Database',
    skills: [
      { name: 'PostgreSQL', level: 'practiced' },
      { name: 'SQLite', level: 'familiar' },
      { name: 'MongoDB', level: 'familiar' },
    ],
  },
  {
    id: 'networking',
    title: 'Networking',
    icon: 'Network',
    skills: [
      { name: 'TCP/IP', level: 'practiced' },
      { name: 'IP Addressing & Subnetting', level: 'experienced' },
      { name: 'DNS & HTTP/HTTPS', level: 'practiced' },
      { name: 'Routing fundamentals', level: 'practiced' },
      { name: 'Security Groups & Firewalls', level: 'practiced' },
    ],
  },
];
