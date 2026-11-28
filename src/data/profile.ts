export const profile = {
  name: 'Nahdiya Niyas',
  title: 'Aspiring Cloud & DevOps Engineer',
  tagline: 'Building, Automating & Deploying Reliable Cloud Infrastructure.',
  description:
    'An ICT undergraduate specializing in Network Technology, passionate about cloud computing, infrastructure automation, containerization, and building scalable deployment workflows.',
  location: 'Sri Lanka',
  email: 'nahdiyaniyas03@gmail.com',
  github: 'https://github.com/nahdiya-niyas',
  linkedin: 'https://www.linkedin.com/in/nahdiyaniyas',
  cvUrl: '/cv/nahdiya-niyas-cv.pdf', // ← Place your CV PDF in public/cv/
  profileImage: '/images/profile/profile-photo.jpeg', // ← Replace with your professional photo
  coverImage: '/images/profile/cover-image.jpeg',     // ← Replace with your cover/banner image
  education: {
    degree: 'Bachelor of Information and Communication Technology (Honours)',
    university: 'University of Sri Jayewardenepura',
    country: 'Sri Lanka',
    specialization: 'Network Technology',
    expectedGraduation: '2028',
  },
  interests: [
    'Cloud Infrastructure',
    'AWS Cloud Computing',
    'DevOps Engineering',
    'Infrastructure as Code',
    'CI/CD Automation',
    'Containerization & Orchestration',
    'Cloud Security',
    'Linux System Administration',
  ],
};

export const certifications = [
  {
    id: 'codomax-internship',
    title: 'AWS & DevOps Virtual Internship',
    issuer: 'Codomax Digital Solutions',
    date: 'November 2026',
    verificationUrl: 'https://drive.google.com/file/d/1dy815xWeOViSOIVC7lb3vXJHrMyQFLSS/view?usp=drivesdk',
    certificateImage: null,
    documentLabel: 'View Offer Letter',
    type: 'internship',
  },
  // Add more certifications here as you earn them:
  // {
  //   id: 'aws-cloud-practitioner',
  //   title: 'AWS Certified Cloud Practitioner',
  //   issuer: 'Amazon Web Services',
  //   date: 'Month Year',
  //   verificationUrl: 'https://...',
  //   certificateImage: '/images/certs/aws-clf.jpg',
  //   type: 'certification',
  // },
];

export const leadership = [
  {
    id: 'tuxa-secretary',
    role: 'Secretary',
    organization: 'TUXA',
    description: 'Served as Secretary, managing organizational communications, meetings, and documentation.',
    type: 'leadership',
  },
  {
    id: 'hus-organizing',
    role: 'Organizing Committee Member',
    organization: 'HUS',
    description: 'Contributed to event planning and coordination as a member of the organizing committee.',
    type: 'leadership',
  },
  {
    id: 'hutch-ignitex',
    role: 'Participant',
    organization: 'Hutch IgniteX Hackathon',
    description: 'Competed in the Hutch IgniteX Hackathon, working collaboratively under time constraints to build and present a technical solution.',
    type: 'hackathon',
  },
  {
    id: 'teaching-assistant',
    role: 'Teaching Assistant',
    organization: 'Benhill College (Pvt) Ltd',
    description: 'Supported students as a Teaching Assistant, assisting with coursework, clarifying concepts, and contributing to a productive learning environment.',
    type: 'teaching',
  },
];
