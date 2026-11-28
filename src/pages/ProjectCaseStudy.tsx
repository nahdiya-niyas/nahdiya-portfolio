import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Github, ExternalLink, CheckCircle2, Clock, Circle } from 'lucide-react';
import { projects } from '../data/projects';

// --- Architecture diagrams as SVG components ---

function NexusArchitectureDiagram() {
  return (
    <div className="terminal-window p-6 overflow-x-auto">
      <p className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">NEXUS — Architecture Overview</p>
      <svg viewBox="0 0 700 420" className="w-full max-w-2xl mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <text x="350" y="22" textAnchor="middle" fill="#94a3b8" fontSize="11" fontFamily="monospace">NEXUS Cloud Architecture — Fully Deployed</text>

        {/* Developer workstation */}
        <rect x="20" y="50" width="130" height="55" rx="6" fill="#1f2937" stroke="#374151" strokeWidth="1"/>
        <text x="85" y="72" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">Developer</text>
        <text x="85" y="86" textAnchor="middle" fill="#94a3b8" fontSize="9" fontFamily="monospace">Workstation</text>
        <text x="85" y="98" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">(Docker Compose)</text>

        {/* GitHub Actions */}
        <rect x="285" y="40" width="130" height="60" rx="6" fill="#1a2e0a" stroke="#22c55e" strokeWidth="1.5"/>
        <text x="350" y="63" textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">GitHub Actions</text>
        <text x="350" y="77" textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">CI/CD Workflow</text>
        <text x="350" y="91" textAnchor="middle" fill="#16a34a" fontSize="8" fontFamily="monospace">✓ Completed</text>

        {/* Amazon ECR */}
        <rect x="550" y="40" width="130" height="60" rx="6" fill="#1a1f2e" stroke="#22d3ee" strokeWidth="1.5"/>
        <text x="615" y="63" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">Amazon ECR</text>
        <text x="615" y="77" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">Container Registry</text>
        <text x="615" y="91" textAnchor="middle" fill="#0e7490" fontSize="8" fontFamily="monospace">✓ Images Published</text>

        {/* Arrow: workstation → GitHub */}
        <line x1="150" y1="77" x2="285" y2="70" stroke="#374151" strokeWidth="1.5" markerEnd="url(#arrow)"/>
        <text x="217" y="66" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">git push</text>

        {/* Arrow: GitHub → ECR */}
        <line x1="415" y1="68" x2="550" y2="68" stroke="#22c55e" strokeWidth="1.5" markerEnd="url(#arrowGreen)"/>
        <text x="482" y="62" textAnchor="middle" fill="#16a34a" fontSize="8" fontFamily="monospace">docker push ✓</text>

        {/* AWS VPC box */}
        <rect x="20" y="140" width="660" height="260" rx="8" fill="none" stroke="#22d3ee" strokeWidth="1.5"/>
        <text x="40" y="160" fill="#22d3ee" fontSize="10" fontFamily="monospace">AWS VPC  (Terraform ✓ Applied)</text>

        {/* Public subnet */}
        <rect x="40" y="170" width="280" height="210" rx="6" fill="#0a1628" stroke="#3b82f6" strokeWidth="1"/>
        <text x="180" y="190" textAnchor="middle" fill="#3b82f6" fontSize="9" fontFamily="monospace">Public Subnet</text>

        {/* Internet Gateway */}
        <rect x="55" y="200" width="110" height="45" rx="5" fill="#1e3a5f" stroke="#3b82f6" strokeWidth="1"/>
        <text x="110" y="221" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="monospace">Internet</text>
        <text x="110" y="234" textAnchor="middle" fill="#93c5fd" fontSize="9" fontFamily="monospace">Gateway ✓</text>

        {/* EC2 */}
        <rect x="195" y="200" width="110" height="45" rx="5" fill="#1a2e0a" stroke="#22c55e" strokeWidth="1.5"/>
        <text x="250" y="221" textAnchor="middle" fill="#86efac" fontSize="9" fontFamily="monospace">EC2 Instance</text>
        <text x="250" y="234" textAnchor="middle" fill="#16a34a" fontSize="8" fontFamily="monospace">✓ Deployed</text>

        {/* Route Table */}
        <rect x="55" y="265" width="250" height="40" rx="5" fill="#152030" stroke="#22d3ee" strokeWidth="1"/>
        <text x="180" y="283" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">Route Table + Security Groups</text>
        <text x="180" y="296" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">✓ Configured via Terraform</text>

        {/* Private subnet */}
        <rect x="350" y="170" width="310" height="210" rx="6" fill="#0a1628" stroke="#8b5cf6" strokeWidth="1"/>
        <text x="505" y="190" textAnchor="middle" fill="#8b5cf6" fontSize="9" fontFamily="monospace">Private Subnet</text>

        {/* Backend container */}
        <rect x="365" y="200" width="120" height="45" rx="5" fill="#1a1f2e" stroke="#22d3ee" strokeWidth="1"/>
        <text x="425" y="221" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">Backend Container</text>
        <text x="425" y="234" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">Node.js (Docker) ✓</text>

        {/* Frontend container */}
        <rect x="510" y="200" width="130" height="45" rx="5" fill="#1a1f2e" stroke="#22d3ee" strokeWidth="1"/>
        <text x="575" y="221" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">Frontend Container</text>
        <text x="575" y="234" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">React (Docker) ✓</text>

        {/* PostgreSQL */}
        <rect x="410" y="265" width="210" height="40" rx="5" fill="#1a1f2e" stroke="#22d3ee" strokeWidth="1"/>
        <text x="515" y="283" textAnchor="middle" fill="#22d3ee" fontSize="9" fontFamily="monospace">PostgreSQL Container</text>
        <text x="515" y="296" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">✓ Docker Compose volume</text>

        {/* Terraform label */}
        <rect x="40" y="350" width="620" height="38" rx="5" fill="#0f1a0f" stroke="#22c55e" strokeWidth="1"/>
        <text x="350" y="368" textAnchor="middle" fill="#22c55e" fontSize="9" fontFamily="monospace">Terraform: VPC + Subnets + IGW + Route Tables + Security Groups  ✓ Applied</text>
        <text x="350" y="381" textAnchor="middle" fill="#16a34a" fontSize="8" fontFamily="monospace">terraform validate ✓   terraform plan ✓   terraform apply ✓</text>

        <defs>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#374151"/>
          </marker>
          <marker id="arrowGreen" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#22c55e"/>
          </marker>
          <marker id="arrowCyan" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M0,0 L0,6 L8,3 z" fill="#22d3ee"/>
          </marker>
        </defs>

        {/* Arrow: ECR → EC2 */}
        <line x1="615" y1="100" x2="615" y2="130" stroke="#22d3ee" strokeWidth="1.5"/>
        <line x1="615" y1="130" x2="250" y2="200" stroke="#22d3ee" strokeWidth="1.5" markerEnd="url(#arrowCyan)"/>
        <text x="480" y="155" textAnchor="middle" fill="#0e7490" fontSize="8" fontFamily="monospace">pull &amp; deploy ✓</text>
      </svg>

      {/* Legend */}
      <div className="flex flex-wrap gap-5 mt-4 justify-center text-xs font-mono">
        <div className="flex items-center gap-1.5"><span className="w-8 h-px bg-cyan-400 inline-block"/><span className="text-cyan-400">Implemented ✓</span></div>
        <div className="flex items-center gap-1.5"><span className="w-8 h-px bg-green-400 inline-block"/><span className="text-green-400">CI/CD Deployed ✓</span></div>
      </div>
    </div>
  );
}

function StudyFlowDiagram() {
  return (
    <div className="terminal-window p-6 overflow-x-auto">
      <p className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">StudyFlow — CI/CD & Kubernetes Pipeline</p>
      <svg viewBox="0 0 700 220" className="w-full max-w-2xl mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Stage boxes */}
        {[
          { x: 10,  label: 'Code', sub: 'Python/Flask', color: '#374151', text: '#94a3b8' },
          { x: 130, label: 'GitHub', sub: 'git push', color: '#1e3a5f', text: '#93c5fd' },
          { x: 250, label: 'GitHub\nActions', sub: 'docker build', color: '#1a2e0a', text: '#86efac' },
          { x: 370, label: 'Docker Hub', sub: 'image registry', color: '#1a1f2e', text: '#22d3ee' },
          { x: 490, label: 'Kubernetes', sub: 'Minikube', color: '#1a0a2e', text: '#c4b5fd' },
          { x: 610, label: 'Running\nPod', sub: 'Service exposed', color: '#0a1f1a', text: '#6ee7b7' },
        ].map((stage, i) => (
          <g key={i}>
            <rect x={stage.x} y="60" width="100" height="80" rx="6" fill="#111" stroke={stage.color} strokeWidth="1.5"/>
            <text x={stage.x + 50} y="97" textAnchor="middle" fill={stage.text} fontSize="9" fontFamily="monospace">{stage.label.split('\n')[0]}</text>
            {stage.label.includes('\n') && (
              <text x={stage.x + 50} y="109" textAnchor="middle" fill={stage.text} fontSize="9" fontFamily="monospace">{stage.label.split('\n')[1]}</text>
            )}
            <text x={stage.x + 50} y="128" textAnchor="middle" fill="#6b7280" fontSize="8" fontFamily="monospace">{stage.sub}</text>
            {i < 5 && <line x1={stage.x + 100} y1="100" x2={stage.x + 118} y2="100" stroke="#374151" strokeWidth="1.5" markerEnd="url(#arrowSm)"/>}
          </g>
        ))}

        {/* Kubernetes sub-components */}
        <rect x="390" y="160" width="80" height="28" rx="4" fill="#1a0a2e" stroke="#8b5cf6" strokeWidth="1"/>
        <text x="430" y="176" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">Deployment</text>
        <rect x="490" y="160" width="80" height="28" rx="4" fill="#1a0a2e" stroke="#8b5cf6" strokeWidth="1"/>
        <text x="530" y="176" textAnchor="middle" fill="#c4b5fd" fontSize="8" fontFamily="monospace">Service / PVC</text>

        <defs>
          <marker id="arrowSm" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
            <path d="M0,0 L0,6 L6,3 z" fill="#374151"/>
          </marker>
        </defs>
      </svg>
    </div>
  );
}

const caseStudyContent: Record<string, {
  overview: string;
  problem: string;
  architecture: React.ReactNode;
  implementation: { phase: string; steps: string[] }[];
  challenges: { challenge: string; solution: string }[];
  lessons: string[];
}> = {
  nexus: {
    overview: 'NEXUS is a full-stack academic management platform deployed to AWS using modern cloud and DevOps practices. The project covers the full pipeline — from containerizing a multi-service application, defining AWS networking infrastructure as code with Terraform, automating image builds and publishing to Amazon ECR via GitHub Actions, and deploying to EC2.',
    problem: 'Take a multi-service full-stack application (React frontend, Node.js backend, PostgreSQL database) and deploy it to AWS production infrastructure using containerization, IaC, and CI/CD — building each layer correctly rather than taking shortcuts.',
    architecture: <NexusArchitectureDiagram />,
    implementation: [
      {
        phase: 'Phase 1 — Containerization',
        steps: [
          'Wrote Dockerfiles for the React frontend (multi-stage build with nginx) and Node.js backend.',
          'Defined a docker-compose.yml to orchestrate frontend, backend, and PostgreSQL services with environment variable configuration and persistent volume for the database.',
          'Verified all three services start, communicate, and function correctly via Docker Compose.',
        ],
      },
      {
        phase: 'Phase 2 — AWS Networking Infrastructure with Terraform',
        steps: [
          'Wrote Terraform configurations defining a VPC, public and private subnets, Internet Gateway, and route tables.',
          'Configured security groups for the application tier (HTTP/HTTPS inbound) and database tier (PostgreSQL port inbound from app security group only).',
          'Ran terraform validate and terraform fmt, then reviewed and applied the infrastructure plan.',
          'terraform apply completed — 8 resources created successfully.',
        ],
      },
      {
        phase: 'Phase 3 — CI/CD Pipeline with GitHub Actions',
        steps: [
          'Created a GitHub Actions workflow that triggers on push to main.',
          'Workflow builds Docker images, authenticates to Amazon ECR using OIDC, and pushes images to ECR repositories.',
          'ECR repository names and AWS region configured via workflow environment variables.',
          'Images successfully published to ECR on every push.',
        ],
      },
      {
        phase: 'Phase 4 — EC2 Deployment',
        steps: [
          'EC2 instance provisioned in the public subnet via Terraform.',
          'User data script pulls the latest images from ECR and runs docker-compose up on instance launch.',
          'Application running and accessible via EC2 public IP.',
          'CloudWatch logging configured for the application tier.',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'Docker Compose inter-service networking',
        solution: 'Initially the backend could not reach the PostgreSQL container by hostname. Fixed by understanding Docker Compose service discovery — the service name defined in docker-compose.yml acts as the hostname within the Docker network. Updated the database connection string accordingly.',
      },
      {
        challenge: 'Terraform security group circular dependency',
        solution: 'Encountered a circular dependency when referencing the app security group inside the database security group rule. Resolved by separating the ingress rule as a standalone aws_security_group_rule resource instead of inline, breaking the cycle.',
      },
      {
        challenge: 'GitHub Actions OIDC authentication to AWS',
        solution: 'Configured the OIDC trust policy for the IAM role used by GitHub Actions, ensuring the principal condition includes the specific repository path. This enables keyless authentication without long-lived IAM access keys.',
      },
    ],
    lessons: [
      'Docker Compose service names function as DNS hostnames within the shared network — container-to-container communication uses these, not localhost.',
      'Terraform\'s dependency graph handles most ordering automatically, but inline security group rules can create cycles that standalone rules avoid.',
      'Reading terraform plan output carefully before applying is valuable — it makes you think through what will actually be created and in what order.',
      'AWS OIDC-based authentication for CI/CD is more secure than long-lived IAM access keys and worth the additional setup complexity.',
    ],
  },
  studyflow: {
    overview: 'StudyFlow is a Python/Flask student productivity application used as a complete end-to-end containerization and CI/CD exercise. The focus is on the infrastructure around the application rather than the application itself.',
    problem: 'Build a complete container lifecycle: Dockerize an application, automate image publishing through CI, and deploy to a local Kubernetes cluster with proper storage configuration — all from a single git repository.',
    architecture: <StudyFlowDiagram />,
    implementation: [
      {
        phase: 'Application Development',
        steps: [
          'Built the Flask application with task tracking, notes, and study timer features.',
          'Structured the application to read configuration from environment variables for portability.',
        ],
      },
      {
        phase: 'Containerization',
        steps: [
          'Wrote a Dockerfile using python:3.11-slim as the base image.',
          'Added a .dockerignore to exclude unnecessary files from the build context.',
          'Created a docker-compose.yml for local development with volume mounts for hot reload.',
          'Tested the container locally to verify it starts and handles requests correctly.',
        ],
      },
      {
        phase: 'CI/CD with GitHub Actions',
        steps: [
          'Created a workflow file at .github/workflows/docker-publish.yml.',
          'Workflow triggers on push to main and runs on ubuntu-latest.',
          'Steps: checkout code, log in to Docker Hub using repository secrets, build image with the commit SHA as tag, push to Docker Hub.',
          'Added a latest tag to the same image using docker/build-push-action.',
        ],
      },
      {
        phase: 'Kubernetes Deployment',
        steps: [
          'Wrote a Deployment manifest (studyflow-deployment.yaml) defining 2 replicas, the Docker Hub image, resource requests/limits, and liveness/readiness probes.',
          'Created a Service manifest (studyflow-service.yaml) of type NodePort to expose the application.',
          'Defined a PersistentVolume and PersistentVolumeClaim for the application data directory.',
          'Applied all manifests with kubectl apply -f . and verified pods reached Running state.',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'Kubernetes pod stuck in ImagePullBackOff',
        solution: 'The Docker Hub image name in the Deployment manifest had a typo. Fixed the image reference and confirmed with kubectl describe pod to verify the event log showed successful image pull.',
      },
      {
        challenge: 'PVC not binding to PV',
        solution: 'The storageClassName in the PVC did not match the PV. Added a matching storageClassName to both manifests and the binding succeeded.',
      },
    ],
    lessons: [
      'kubectl describe is indispensable for debugging pod startup issues — the Events section tells you exactly what failed.',
      'GitHub Actions secrets must be set at the repository level before the workflow can reference them. Missing secrets produce a confusing "Login failed" error rather than "secret not found."',
      'Resource requests and limits on Kubernetes Deployments are important even in local clusters — without them, Minikube can run out of memory and start evicting pods unpredictably.',
    ],
  },
  pennywise: {
    overview: 'PennyWise is a cloud-based application deployed on AWS, using the opportunity to practice core AWS service configuration: EC2 for hosting, S3 for storage and backup, IAM for access control, and CloudWatch for monitoring.',
    problem: 'Deploy a web application to AWS from scratch, applying correct IAM permissions, networking configuration, and observability — not just getting it running but configuring it properly.',
    architecture: (
      <div className="terminal-window p-6">
        <p className="text-xs font-mono text-slate-500 mb-4 uppercase tracking-widest">PennyWise — AWS Architecture</p>
        <div className="font-mono text-xs space-y-2 text-slate-400">
          <div>┌─────────────────────────────────────────────────┐</div>
          <div>│  <span className="text-cyan-400">AWS Cloud</span>                                       │</div>
          <div>│                                                 │</div>
          <div>│   <span className="text-blue-400">EC2 Instance</span>  ←──HTTP/HTTPS──→  <span className="text-blue-400">Internet</span>       │</div>
          <div>│   (web server)        (Security Group)          │</div>
          <div>│        │                                        │</div>
          <div>│        ↓                                        │</div>
          <div>│   <span className="text-green-400">S3 Bucket</span>   ←── IAM Role attached to EC2       │</div>
          <div>│   (storage/backup)                              │</div>
          <div>│        │                                        │</div>
          <div>│        ↓                                        │</div>
          <div>│   <span className="text-amber-400">CloudWatch</span>  (logs + alarms)                   │</div>
          <div>│                                                 │</div>
          <div>│   <span className="text-purple-400">Lambda + API Gateway</span>  (serverless endpoints) │</div>
          <div>└─────────────────────────────────────────────────┘</div>
        </div>
      </div>
    ),
    implementation: [
      {
        phase: 'EC2 Setup',
        steps: [
          'Launched an EC2 instance (t2.micro) in a VPC with a public subnet.',
          'Configured a security group allowing inbound HTTP (80) and HTTPS (443) from 0.0.0.0/0, and SSH (22) from a specific IP.',
          'Installed and configured the web server via user data script.',
          'Attached an IAM role with an S3 access policy to the instance (no hardcoded credentials).',
        ],
      },
      {
        phase: 'S3 Configuration',
        steps: [
          'Created an S3 bucket with versioning enabled for backup storage.',
          'Configured bucket policy to allow access only from the attached EC2 IAM role.',
          'Tested S3 access from the EC2 instance using the AWS CLI (aws s3 ls, aws s3 cp).',
        ],
      },
      {
        phase: 'IAM Configuration',
        steps: [
          'Created an IAM role with an EC2 trust policy.',
          'Attached a custom inline policy granting s3:GetObject, s3:PutObject, s3:ListBucket on the specific bucket only.',
          'Verified the principle of least privilege — no wildcard Resource ARNs.',
        ],
      },
      {
        phase: 'CloudWatch Monitoring',
        steps: [
          'Configured CloudWatch agent on the EC2 instance for application logs.',
          'Set up CloudWatch alarms for CPU utilization (>80%) and status check failures.',
          'Verified logs appearing in the CloudWatch log group.',
        ],
      },
    ],
    challenges: [
      {
        challenge: 'EC2 instance could not access S3',
        solution: 'The IAM role was created but not attached to the instance profile. Created an instance profile, attached the role to it, then associated the instance profile with the EC2 instance. Verified with aws sts get-caller-identity from the instance.',
      },
      {
        challenge: 'CloudWatch agent not sending logs',
        solution: 'The CloudWatch agent configuration file had the wrong log file path. Used the CloudWatch agent wizard (amazon-cloudwatch-agent-config-wizard) to generate a correct configuration, then restarted the agent.',
      },
    ],
    lessons: [
      'IAM roles must be attached to an instance profile to be usable by an EC2 instance — the role itself is not directly assignable.',
      'The AWS CLI on an EC2 instance with an attached role needs no credentials configuration — it uses the instance metadata service automatically.',
      'Scoping S3 bucket policies to specific IAM roles is preferable to making buckets public, even for internal applications.',
    ],
  },
};

export default function ProjectCaseStudy() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const project = projects.find(p => p.id === id);
  const content = id ? caseStudyContent[id] : undefined;

  if (!project || !content) {
    return (
      <div className="min-h-screen bg-navy-950 flex items-center justify-center">
        <div className="text-center">
          <p className="text-slate-400 mb-4">Project not found.</p>
          <button onClick={() => navigate('/')} className="btn-secondary">Go Home</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-navy-950 pt-20">
      {/* Back button */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-slate-400 hover:text-slate-100 transition-colors text-sm font-mono group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Projects
        </button>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="tag">Case Study</span>
            {project.status === 'completed' && <span className="status-completed"><CheckCircle2 size={12}/>Completed</span>}
            {project.status === 'in-progress' && <span className="status-inprogress"><Clock size={12}/>In Progress</span>}
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-100 mb-2">{project.title}</h1>
          <p className="text-xl text-cyan-400 font-medium mb-4">{project.subtitle}</p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.technologies.map(tech => <span key={tech} className="tag">{tech}</span>)}
          </div>

          {/* Links */}
          <div className="flex gap-4">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary text-sm">
                <Github size={15}/> View Repository
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn-primary text-sm">
                <ExternalLink size={15}/> Live Demo
              </a>
            )}
          </div>
        </motion.div>

        <div className="space-y-10">
          {/* Overview */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">01.</span> Project Overview
            </h2>
            <div className="card p-5">
              <p className="text-slate-300 leading-relaxed">{content.overview}</p>
            </div>
          </section>

          {/* Problem statement */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">02.</span> Problem Statement & Objectives
            </h2>
            <div className="card p-5">
              <p className="text-slate-300 leading-relaxed">{content.problem}</p>
            </div>
          </section>

          {/* Architecture */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">03.</span> Architecture Diagram
            </h2>
            {content.architecture}
          </section>

          {/* Task status */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-3 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">04.</span> Task Status
            </h2>
            <div className="card p-5 space-y-3">
              {project.highlights.map((h) => (
                <div key={h.label} className="flex items-start gap-3 text-sm">
                  {h.status === 'completed' && <CheckCircle2 size={15} className="text-green-400 shrink-0 mt-0.5"/>}
                  {h.status === 'in-progress' && <Clock size={15} className="text-amber-400 shrink-0 mt-0.5"/>}
                  {h.status === 'planned' && <Circle size={15} className="text-slate-500 shrink-0 mt-0.5"/>}
                  <span className={
                    h.status === 'completed' ? 'text-slate-200' :
                    h.status === 'in-progress' ? 'text-amber-200/80' :
                    'text-slate-500'
                  }>{h.label}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Implementation */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">05.</span> Implementation Process
            </h2>
            <div className="space-y-5">
              {content.implementation.map((phase) => (
                <div key={phase.phase} className="card p-5">
                  <h3 className="text-sm font-semibold text-cyan-400 font-mono mb-3">{phase.phase}</h3>
                  <ul className="space-y-2">
                    {phase.steps.map((step, i) => (
                      <li key={i} className="flex items-start gap-3 text-sm text-slate-300">
                        <span className="text-cyan-500 font-mono shrink-0 mt-0.5">→</span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Challenges */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">06.</span> Challenges & Troubleshooting
            </h2>
            <div className="space-y-4">
              {content.challenges.map((c, i) => (
                <div key={i} className="card p-5">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="text-amber-400 font-mono text-xs shrink-0 mt-0.5">CHALLENGE</span>
                    <h3 className="text-sm font-semibold text-slate-200">{c.challenge}</h3>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-green-400 font-mono text-xs shrink-0 mt-0.5">SOLUTION&nbsp;</span>
                    <p className="text-sm text-slate-400 leading-relaxed">{c.solution}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Lessons learned */}
          <section>
            <h2 className="text-xl font-bold text-slate-100 mb-4 flex items-center gap-2">
              <span className="text-cyan-400 font-mono text-sm">07.</span> Lessons Learned
            </h2>
            <div className="card p-5 space-y-3">
              {content.lessons.map((lesson, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <span className="text-cyan-500 font-mono shrink-0">{String(i + 1).padStart(2, '0')}.</span>
                  <p className="text-slate-300 leading-relaxed">{lesson}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
