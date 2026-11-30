export type ProjectStatus = 'completed' | 'in-progress' | 'planned';

export interface ProjectTask {
  label: string;
  status: ProjectStatus;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: 'cloud-devops' | 'fullstack' | 'iot';
  featured: boolean;
  status: ProjectStatus;
  description: string;
  longDescription: string;
  technologies: string[];
  highlights: ProjectTask[];
  githubUrl: string | null;
  liveUrl: string | null;
  imagePlaceholder: string; // path relative to /public — replace with real screenshot
  imageAlt: string;
  caseStudy: boolean;
}

export const projects: Project[] = [
  {
    id: 'nexus',
    title: 'NEXUS',
    subtitle: 'Cloud Infrastructure & DevOps Deployment',
    category: 'cloud-devops',
    featured: true,
    status: 'completed',
    description:
      'A full-stack academic management platform deployed to the cloud through containerization, Infrastructure as Code, and automated delivery workflows.',
    longDescription:
      'NEXUS is a full-stack academic management system built and deployed using modern cloud and DevOps practices. The project covers containerization of a multi-service application, AWS networking infrastructure provisioned via Terraform, GitHub Actions workflows for automated image builds and delivery to Amazon ECR, and EC2 deployment.',
    technologies: ['AWS', 'Terraform', 'Docker', 'Docker Compose', 'GitHub Actions', 'Amazon ECR', 'EC2', 'PostgreSQL', 'React', 'Node.js'],
    highlights: [
      { label: 'Containerized frontend, backend, and PostgreSQL services using Docker', status: 'completed' },
      { label: 'Configured multi-container deployment with Docker Compose', status: 'completed' },
      { label: 'Developed Terraform configurations for AWS VPC, subnets, Internet Gateway, route tables, and security groups', status: 'completed' },
      { label: 'Validated Terraform configurations and reviewed infrastructure plans (terraform validate, terraform plan)', status: 'completed' },
      { label: 'Built GitHub Actions workflows for automated image builds and ECR publishing', status: 'completed' },
      { label: 'Deployed application to EC2 from ECR-hosted images', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: 'http://nexuslms03.duckdns.org',
    imagePlaceholder: '/images/projects/nexus-placeholder.svg',
    imageAlt: 'NEXUS project — replace with nexus-screenshot.jpeg',
    caseStudy: true,
  },
  {
    id: 'studyflow',
    title: 'StudyFlow',
    subtitle: 'Containerization & CI/CD Automation',
    category: 'cloud-devops',
    featured: true,
    status: 'completed',
    description:
      'A student productivity application fully containerized with Docker, deployed to a local Kubernetes cluster, with GitHub Actions automating image builds and Docker Hub publishing.',
    longDescription:
      'StudyFlow demonstrates a complete containerization and automation workflow. Starting from a Python/Flask application, the project covers writing a production-grade Dockerfile, orchestrating services with Docker Compose, publishing images to Docker Hub via GitHub Actions CI/CD, and deploying to a local Kubernetes cluster with proper storage configuration.',
    technologies: ['Python', 'Flask', 'Docker', 'Docker Compose', 'Docker Hub', 'Kubernetes', 'Minikube', 'GitHub Actions'],
    highlights: [
      { label: 'Developed the student productivity application with Python and Flask', status: 'completed' },
      { label: 'Containerized the application using Docker and Docker Compose', status: 'completed' },
      { label: 'Built and published container images to Docker Hub', status: 'completed' },
      { label: 'Implemented GitHub Actions workflows for automated image builds and Docker Hub publishing', status: 'completed' },
      { label: 'Deployed the application to a local Kubernetes cluster using Minikube', status: 'completed' },
      { label: 'Configured Kubernetes Deployments, Services, Persistent Volumes, and Persistent Volume Claims', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: null,
    imagePlaceholder: '/images/projects/studyflow-placeholder.svg',
    imageAlt: 'StudyFlow project — replace with studyflow-screenshot.jpeg',
    caseStudy: true,
  },
  {
    id: 'pennywise',
    title: 'PennyWise',
    subtitle: 'AWS Cloud Deployment',
    category: 'cloud-devops',
    featured: true,
    status: 'completed',
    description:
      'A cloud-based application deployed on AWS, using EC2 for web hosting, S3 for storage, IAM for permissions management, and CloudWatch for monitoring.',
    longDescription:
      'PennyWise explores practical AWS deployment of a web application. The project covers EC2 instance configuration and web server setup, S3 bucket management for static assets and backups, IAM role and policy configuration for resource access control, and CloudWatch for operational visibility.',
    technologies: ['AWS EC2', 'S3', 'IAM', 'Lambda', 'API Gateway', 'CloudWatch'],
    highlights: [
      { label: 'Deployed and configured EC2 instance for web hosting', status: 'completed' },
      { label: 'Configured S3 buckets for application storage and backup', status: 'completed' },
      { label: 'Defined IAM roles, policies, and permission boundaries for resource access', status: 'completed' },
      { label: 'Set up CloudWatch alarms and log monitoring', status: 'completed' },
      { label: 'Explored AWS Lambda and API Gateway integration', status: 'completed' },
      { label: 'Documented cloud architecture decisions', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: 'https://main.dz0nebtio16p.amplifyapp.com',
    imagePlaceholder: '/images/projects/pennywise-placeholder.svg',
    imageAlt: 'PennyWise project — replace with actual screenshot',
    caseStudy: true,
  },
  {
    id: 'serverless-task-api',
    title: 'Serverless Task API',
    subtitle: 'AWS Lambda & API Gateway',
    category: 'cloud-devops',
    featured: false,
    status: 'completed',
    description:
      'A serverless REST API for task management, built with Python Lambda functions and API Gateway for HTTP routing.',
    longDescription:
      'A focused serverless project demonstrating AWS Lambda function development in Python, API Gateway configuration for RESTful routing, and task management operations without managing any server infrastructure.',
    technologies: ['Python', 'AWS Lambda', 'API Gateway'],
    highlights: [
      { label: 'Built Python-based Lambda functions for task management operations', status: 'completed' },
      { label: 'Configured API Gateway for REST endpoint routing', status: 'completed' },
      { label: 'Implemented CRUD operations in a serverless architecture', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: null,
    imagePlaceholder: '/images/projects/serverless-placeholder.svg',
    imageAlt: 'Serverless Task API — replace with actual screenshot',
    caseStudy: false,
  },
  {
    id: 'aws-internship-labs',
    title: 'AWS Cloud & DevOps Internship Labs',
    subtitle: 'Codomax Digital Solutions — November 2026',
    category: 'cloud-devops',
    featured: false,
    status: 'completed',
    description:
      'Practical AWS lab work completed during the virtual internship at Codomax Digital Solutions, covering core cloud services and infrastructure operations.',
    longDescription:
      'Lab exercises and practical assignments completed as part of the AWS & DevOps Virtual Internship at Codomax Digital Solutions. Covered S3 static hosting, IAM configuration, EC2 deployment, and cloud resource management.',
    technologies: ['AWS S3', 'IAM', 'EC2', 'CloudWatch', 'AWS CLI'],
    highlights: [
      { label: 'Configured S3 static website hosting', status: 'completed' },
      { label: 'Defined and applied IAM permissions and policies', status: 'completed' },
      { label: 'Deployed and managed EC2 web server instances', status: 'completed' },
      { label: 'Practiced cloud resource lifecycle management', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: null,
    imagePlaceholder: '/images/projects/aws-labs-placeholder.svg',
    imageAlt: 'AWS Internship Labs — replace with actual screenshot',
    caseStudy: false,
  },
  {
    id: 'food-saver',
    title: 'Food Saver',
    subtitle: 'Full-Stack Food Marketplace',
    category: 'fullstack',
    featured: false,
    status: 'completed',
    description:
      'A full-stack food marketplace with product listings, shopping cart, order management, role-based authentication, and a REST API backend.',
    longDescription:
      'Food Saver is a full-stack web application built with React on the frontend and Node.js/Express on the backend, with MongoDB as the database. It demonstrates full-stack architecture, REST API design, role-based access control, and integration between a React frontend and an Express API.',
    technologies: ['React.js', 'Vite', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      { label: 'Built food listing and browsing interface with React', status: 'completed' },
      { label: 'Implemented shopping cart and order management', status: 'completed' },
      { label: 'Developed role-based authentication (buyer/seller/admin)', status: 'completed' },
      { label: 'Designed and built REST API with Express.js', status: 'completed' },
    ],
    githubUrl: 'https://github.com/nahdiya-niyas',
    liveUrl: null,
    imagePlaceholder: '/images/projects/foodsaver-placeholder.svg',
    imageAlt: 'Food Saver project — replace with actual screenshot',
    caseStudy: false,
  },
  {
    id: 'smart-pet-feeder',
    title: 'Smart Pet Feeding System',
    subtitle: 'IoT Embedded Project',
    category: 'iot',
    featured: false,
    status: 'completed',
    description:
      'An IoT-based automated pet feeding system using microcontrollers, sensors, and motor control for scheduled and sensor-triggered food dispensing.',
    longDescription:
      'The Smart Pet Feeding System is an embedded systems project that uses microcontrollers, sensors, and motor control to automate pet food dispensing on a schedule or in response to sensor inputs.',
    technologies: ['Microcontrollers', 'Sensors', 'Embedded C', 'Motor Control'],
    highlights: [
      { label: 'Implemented automated food dispensing with motor control', status: 'completed' },
      { label: 'Configured scheduled feeding intervals', status: 'completed' },
      { label: 'Integrated sensor-based hardware interaction', status: 'completed' },
      { label: 'Developed embedded control logic', status: 'completed' },
    ],
    githubUrl: null,
    liveUrl: null,
    imagePlaceholder: '/images/projects/petfeeder-placeholder.svg',
    imageAlt: 'Smart Pet Feeder project — replace with actual screenshot',
    caseStudy: false,
  },
];
