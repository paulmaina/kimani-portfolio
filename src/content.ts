// Everything the site says lives in this file. Edit the text here; the components only lay it out.
import type { IconType } from 'react-icons';
import { FaAws, FaCloud, FaDocker, FaNetworkWired } from 'react-icons/fa';
import { FaKey, FaMagnifyingGlassChart, FaHeadset, FaDatabase } from 'react-icons/fa6';
import { TbAutomation, TbInfinity, TbFileText, TbMicrophone, TbMovie, TbChecks, TbReceipt, TbFileSpreadsheet, TbUserCheck, TbRoute, TbSeeding, TbSettingsAutomation, TbSparkles, TbSunrise } from 'react-icons/tb';
import {
  SiAnsible, SiArgo, SiClaude, SiCloudflareworkers, SiDatadog, SiFastapi, SiGithubactions, SiGitlab, SiGooglecloud, SiGrafana, SiHelm, SiJenkins, SiKubernetes, SiLinux,
  SiNginx, SiOpentelemetry, SiOracle, SiPrometheus, SiPython, SiReact, SiTerraform, SiVercel,
} from 'react-icons/si';

export const links = {
  github: 'https://github.com/paulmaina',
  linkedin: 'https://www.linkedin.com/in/paul-kimani-b1b996162gt5',
  x: 'https://x.com/Paul__kimani',
  email: 'paulkim841@gmail.com',
  phone: '+254722206607',
};

export const resumeUrl = '/Paul_Kimani_Resume.pdf'; // the file is in public/

export const nav = [
  { label: 'Home', id: 'hero' },
  { label: 'About', id: 'about' },
  { label: 'Portfolio', id: 'portfolio' },
  { label: 'Playground', id: 'playground' },
  { label: 'Resume', id: 'resume' },
  { label: 'Contact', id: 'contact' },
];

export const hero = {
  roles: ['DevOps Engineer', 'Cloud Engineer', 'Technical Support Engineer', 'AI Automation Builder'],
  tagline: 'Automating secure, scalable cloud solutions with DevOps and AI.',
  text: 'I build modern, resilient infrastructure by automating deployments, integrating secure APIs, and implementing DevSecOps best practices, with AI built in. With experience across AWS, GCP, Oracle Cloud, containerization, K8s, GitOps, and CI/CD pipelines, I design systems that are efficient, secure, and built to scale.',
};

export const tools: { name: string; icon: IconType }[] = [
  { name: 'Kubernetes', icon: SiKubernetes }, { name: 'Docker', icon: FaDocker }, { name: 'Terraform', icon: SiTerraform },
  { name: 'Argo CD', icon: SiArgo }, { name: 'Claude', icon: SiClaude }, { name: 'AWS', icon: FaAws }, { name: 'Google Cloud', icon: SiGooglecloud },
  { name: 'Oracle Cloud', icon: SiOracle }, { name: 'GitHub Actions', icon: SiGithubactions }, { name: 'Workers AI', icon: SiCloudflareworkers }, { name: 'GitLab CI/CD', icon: SiGitlab },
  { name: 'Jenkins', icon: SiJenkins }, { name: 'Ansible', icon: SiAnsible }, { name: 'Helm', icon: SiHelm },
  { name: 'Prometheus', icon: SiPrometheus }, { name: 'Grafana', icon: SiGrafana }, { name: 'Datadog', icon: SiDatadog },
  { name: 'OpenTelemetry', icon: SiOpentelemetry }, { name: 'NGINX', icon: SiNginx }, { name: 'Python', icon: SiPython }, { name: 'Linux', icon: SiLinux },
];

export const about = {
  intro: 'A passionate DevOps Engineer with 5+ years of experience designing and automating scalable, secure infrastructure using tools like Docker, Kubernetes, Terraform, and CI/CD pipelines, and using AI to power high-impact digital solutions.',
  story: [
    { title: 'Where it started', icon: TbSeeding, text: 'I’m a DevOps Engineer passionate about automating infrastructure and building secure, scalable systems. My journey started with a curiosity for how systems work and how to make them better. It has taken me from traditional monoliths to cloud-native microservices, and now to putting AI to work alongside the DevOps tools I know well.' },
    {
      title: 'How I work with AI', icon: TbSettingsAutomation,
      text: 'I bring AI into the tools I already use, like Kubernetes, Docker, Terraform and CI/CD pipelines. It speeds up the work, but I check every result and make the final call.',
      points: [
        ['DevOps', 'Drafting pipelines, manifests and tests, then reviewing every change before it ships.'],
        ['Cloud', 'Writing and reviewing infrastructure as code, and catching risks before anything is applied.'],
        ['Technical support', 'Reading logs, shaping SQL queries and getting to the root cause faster.'],
      ],
    },
    { title: 'After hours', icon: TbSunrise, text: 'Outside of work, I build my own tools with AI. My AI Video Editor uses AI models to write prompts, draw scenes, and check their quality. Whether I’m automating on Linux, fine-tuning YAML, or learning something new before sunrise, I stay curious, focused, and driven to keep building better systems.' },
  ] as { title: string; icon: IconType; text: string; points?: [string, string][] }[],
};

// The career path under My Story, drawn like a git history. Dates come from the resume.
export const path: { year: string; title: string; place: string; note: string; branch?: boolean }[] = [
  { year: '2015', title: 'Software Engineering', place: 'Kisii University', note: 'A degree in computer systems networking and software engineering principles.' },
  { year: '2019', title: 'Network Engineer', place: 'Electroserve', note: 'BGP, OSPF and VLANs across 25+ endpoints, with 99.99% availability.' },
  { year: '2022', title: 'System Upgrade Consultant', place: 'AARO Systems', note: 'Helped move a legacy monolith to cloud-native microservices, cutting deployment time by 40%.' },
  { year: '2025', title: 'Technical Support Engineer', place: 'Clipboard Health', note: 'Datadog, SQL and live incidents, from detection to resolution.' },
  { year: '2026', title: 'My own tools', place: 'Side projects', note: 'Built with AI: the AI Video Editor, and HakikiTax in progress.', branch: true },
];

// AI tags are picked out in colour, here and on the projects
export const isAi = (tag: string) => /\bAI\b|LLM|Claude|Whisper/.test(tag);

// The first card is about AI and runs the full width
export const skills: { category: string; icon: IconType; technologies: string[] }[] = [
  { category: 'AI in DevOps, Cloud and Support', icon: TbSparkles, technologies: ['AI Coding Agents', 'Claude Code', 'LLM APIs', 'Prompt Writing', 'Cloudflare Workers AI', 'Vision & Speech Models', 'Spending Caps', 'Backup Services', 'Human Review'] },
  { category: 'Computer Networking and Security', icon: FaNetworkWired, technologies: ['OSI & TCP/IP Models', 'IP Addressing & Subnetting', 'Routing & Switching', 'DNS', 'Network Security', 'Cryptography'] },
  { category: 'Cloud Platforms', icon: FaCloud, technologies: ['AWS', 'GCP', 'Oracle Cloud', 'Compute', 'Storage & Databases', 'Networking & IAM', 'Serverless', 'IaC', 'DaaS'] },
  { category: 'CI/CD', icon: TbInfinity, technologies: ['GitLab CI/CD', 'GitHub Actions', 'Jenkins', 'Workflow Automation', 'Artifact Management', 'Pipeline Optimization', 'Linting', 'AI Code Review'] },
  { category: 'Scripting and Automation', icon: TbAutomation, technologies: ['Bash', 'Python', 'Terraform', 'Ansible', 'Dockerfiles', 'OCI CLI', 'AI Scripting'] },
  { category: 'Monitoring and Observability', icon: FaMagnifyingGlassChart, technologies: ['Prometheus', 'Grafana', 'Datadog', 'OpenTelemetry', 'EFK & ELK', 'Metrics Collection', 'Distributed Tracing', 'AI Log Analysis'] },
  { category: 'Docker and Podman', icon: FaDocker, technologies: ['Image Optimization', 'Multi-Stage Builds', 'Container Networking', 'Persistent Volumes', 'Docker Compose'] },
  { category: 'Kubernetes', icon: SiKubernetes, technologies: ['Pod Management', 'Declarative Deployments', 'Service Discovery', 'Secrets & ConfigMaps', 'Ingress & TLS Routing', 'Helm Charts'] },
  { category: 'Argo CD', icon: SiArgo, technologies: ['GitOps Sync', 'Application CRDs', 'Automated Rollbacks', 'Multi-Cluster Management', 'Health & Drift Detection'] },
  { category: 'Terraform', icon: SiTerraform, technologies: ['Modular IaC', 'State Management', 'Remote State', 'Provisioners & Providers', 'Workspaces & Environments', 'CI/CD Integration', 'AI Plan Review'] },
  { category: 'APIs and Identity', icon: FaKey, technologies: ['Apigee', 'NGINX Ingress', 'OAuth 2.0', 'OIDC', 'SAML', 'PingOne', 'Entra ID'] },
  { category: 'Databases', icon: FaDatabase, technologies: ['SQL Server', 'PostgreSQL', 'T-SQL', 'Upgrades', 'Deadlock Analysis', 'Backup & Restore', 'AI Query Drafting'] },
  { category: 'Support and Incidents', icon: FaHeadset, technologies: ['Root Cause Analysis', 'Incident Management', 'Post-Incident Reviews', 'Zendesk', 'Jira', 'Postman', 'AI Troubleshooting'] },
];

export interface Project {
  title: string;
  description: string;
  flow: [IconType, IconType, IconType];
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  inProgress?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Personal Portfolio & Technical Showcase',
    description: 'DevOps-focused personal portfolio showcasing cloud, automation, and container projects, built with React, FastAPI and an AI coding agent, featuring a secure contact backend and continuous deployment workflows.',
    flow: [SiReact, SiFastapi, SiVercel],
    liveUrl: 'https://paulkimani.vercel.app/',
    githubUrl: 'https://github.com/paulmaina/kimani-portfolio',
    tags: ['React', 'FastAPI', 'Google Sheets', 'CI/CD', 'AI Coding Agent'],
  },
  {
    title: 'Always Free Kubernetes Platform with Terraform & GitOps',
    description: 'Cost-free Oracle Cloud Kubernetes cluster using Terraform and GitOps, leveraging the Always Free tier with ArgoCD, Gateway API, Teleport, monitoring, and secure ingress.',
    flow: [SiTerraform, SiArgo, SiKubernetes],
    tags: ['Oracle Cloud', 'Terraform', 'ArgoCD', 'Gateway API', 'Teleport', 'OIDC', 'Cert-Manager'],
  },
  {
    title: 'Full-Stack App on Kubernetes',
    description: 'A React, FastAPI and Postgres app shipped end to end. GitHub Actions tests it and publishes the images, and Kubernetes runs it with autoscaling, network policies and TLS.',
    flow: [SiGithubactions, FaDocker, SiKubernetes],
    githubUrl: 'https://github.com/paulmaina/devops-playground',
    tags: ['GitHub Actions', 'Docker', 'Kubernetes', 'Postgres'],
  },
  {
    title: 'API Gateways & Authentication Integration',
    description: 'Apigee and NGINX gateways that route, balance and secure microservices, with PingOne single sign-on on CloudFront for 5,000+ users across 10+ edge locations.',
    flow: [TbUserCheck, FaKey, TbRoute],
    tags: ['Apigee', 'NGINX', 'PingOne', 'OAuth 2.0', 'SAML'],
  },
  {
    title: 'AI Video Editor',
    description: 'A Python tool that turns a text script into narrated, captioned videos. AI models write the prompts, draw the scenes, check each image and record the voice-over, within a daily spending cap.',
    flow: [TbFileText, TbMicrophone, TbMovie],
    githubUrl: 'https://github.com/paulmaina/Keymoney-Content-Pipeline',
    tags: ['Python', 'FFmpeg', 'Remotion', 'Workers AI', 'LLMs', 'Whisper'],
  },
  {
    title: 'HakikiTax',
    description: 'An app to help Kenyan accountants check a client’s books. Still being built.',
    flow: [TbFileSpreadsheet, TbReceipt, TbChecks],
    inProgress: true,
    tags: ['JavaScript', 'Cloudflare', 'AI Coding Agent'],
  },
];

export interface Case { seen: string; at: string; area: string; code?: string; cause: string }

export const cases: Case[] = [
  { seen: 'Customer reports that needed proof before Engineering could act', at: 'Clipboard Health', area: 'Datadog, SQL', cause: 'I traced them through Datadog logs, internal dashboards and SQL, reproduced the bugs, and escalated each one with the evidence attached.' },
  { seen: 'One user could not sign in, while everyone else could', at: 'AARO Systems', area: 'PingOne', code: 'INVALID_VALUE', cause: 'The single sign-on setup was fine. That user’s directory record was stale or malformed, so PingOne rejected the username.' },
  { seen: 'The same incidents kept coming back', at: 'Clipboard Health', area: 'Root cause analysis', cause: 'I ran root cause analysis and post-incident reviews, and turned each issue into a lesson the team could use. Recurrence dropped, and monitoring improved by 25%.' },
  { seen: 'Transactions kept deadlocking', at: 'AARO Systems', area: 'SQL Server', cause: 'I traced the deadlocks and recommended read committed snapshot isolation, so reads stop blocking writes. I wrote it up for engineers and for the customer.' },
  { seen: 'Fixes were taking too long to land', at: 'Clipboard Health', area: 'Incident response', cause: 'I implemented fixes where appropriate and tested them before handing over to Engineering for final review, improving mean time to resolution by 30%.' },
  { seen: 'Server errors always arrived in pairs', at: 'AARO Systems', area: 'WildFly', code: 'UT005023', cause: 'Clients were disconnecting mid-request, and each dropped call logged two failures. A related error came from proxy and load balancer timeouts.' },
  { seen: 'Outages had to be caught before customers felt them', at: 'Clipboard Health', area: 'Datadog, Hex', cause: 'I monitor production through Datadog and live Hex dashboards, act on alerts early, and manage live incidents from detection to resolution with Support, Engineering and Product.' },
  { seen: 'Microsoft sign-in stopped before the login page', at: 'AARO Systems', area: 'Entra ID', code: 'AADSTS500113', cause: 'The app had no reply URL registered, so Microsoft had nowhere to send people back to. I also wrote the plain-language explanation for the customer.' },
  { seen: 'Releases only went out once a month', at: 'Projects', area: 'Argo CD', cause: 'I set up GitOps workflows with Argo CD, with Helm and GitHub Actions handling the rollouts. Releases moved from monthly to weekly.' },
  { seen: 'AI costs and outages could stop a video halfway', at: 'Projects', area: 'Workers AI, Python', cause: 'I set a daily spending cap, cached every image, and added a backup service for when the main one fails. If a run still stops, it picks up from the last finished step.' },
  { seen: 'Packets were being lost across a multi-site network', at: 'Electroserve', area: 'BGP, OSPF', cause: 'I optimized BGP, OSPF and VLANs across 25+ endpoints, reducing packet loss by 20% and keeping availability at 99.99%.' },
];

export const experience = [
  {
    title: 'Technical Support Engineer',
    company: 'Clipboard Health',
    period: 'Sep 2025 - Present',
    description: 'Investigate product, platform and data issues with Datadog, SQL and internal dashboards, and manage live incidents from detection to resolution.',
    points: [
      'Handle high-volume client requests through Zendesk and Amazon Connect calls, with consistently high satisfaction scores.',
      'Reproduce bugs and send Engineering evidence-backed escalations.',
      'Implement and test fixes before Engineering’s final review, improving mean time to resolution by 30%.',
      'Run root cause analysis and post-incident reviews that reduced recurrence and improved monitoring by 25%.',
      'Watch production through Datadog and live Hex dashboards, responding to alerts before customers are affected.',
    ],
  },
  {
    title: 'System Upgrade Consultant',
    company: 'AARO Systems',
    period: 'Feb 2022 - June 2025',
    description: 'Worked with developers and senior DevOps Engineers to refactor a legacy monolith into cloud-native microservices, cutting deployment time by 40% and improving scalability.',
    points: [
      'Troubleshot web applications, APIs, CI/CD pipelines, and Kubernetes-based services, reducing recurring client incidents through root cause analysis and permanent fixes.',
      'Provided one-touch resolution for common operational and application issues across multi-cloud SaaS environments.',
      'Configured and supported API gateways (Apigee, NGINX ingress controllers) to manage routing, load balancing, and security for microservices.',
      'Supported and troubleshot web applications, RESTful APIs, and SQL database upgrades, resolving complex incidents and reducing downtime by 25%.',
      'Analyzed recurring post go-live issues and recommended improvements to documentation, templates, and support processes.',
    ],
  },
  {
    title: 'Network Engineer/Ass. ICT Project Manager',
    company: 'Electroserve Limited',
    period: 'Nov 2019 - Dec 2021',
    description: 'Deployed, supported, and troubleshot enterprise network and security systems for multi-site customers.',
    points: [
      'Implemented and optimized multi-protocol networks (BGP, OSPF, VLANs) across 25+ endpoints, ensuring 99.99% availability and reducing packet loss by 20%.',
      'Oversaw ICT infrastructure projects, delivering secure, scalable and reliable solutions that met technical standards.',
      'Documented configurations, incident resolutions, and operational procedures to support knowledge transfer.',
    ],
  },
];

export const education = {
  degree: 'Bachelor of Science in Software Engineering',
  school: 'Kisii University',
  period: 'Sep 2015 - Nov 2019',
  description: 'Focused on Computer Systems Networking and Software Engineering Principles. Member of the Computing Club and St John Ambulance.',
};

export const certifications = [
  'KCNA: Kubernetes and Cloud Native Associate',
  'Oracle Cloud Infrastructure 2025 Architect Associate',
  'Oracle Cloud Infrastructure Foundations 2025',
  'CCNA: Cisco Certified Network Associate',
  'Microsoft Azure Fundamentals',
  'API Development on Google Cloud’s Apigee API Platform',
  'API Security on Google Cloud’s Apigee API Platform',
];

export const stats = [
  { label: 'Years of Experience', value: 5 },
  { label: 'Projects Completed', value: 50 },
  { label: 'Happy Clients', value: 20 },
];

export const competencies = ['Cloud Architecture', 'Containerization & Orchestration', 'CI/CD & Automation', 'Security & Compliance', 'Monitoring & Observability', 'AI in DevOps & Support'];

export const heroChips: { icon: IconType; name: string; color: string }[] = [
  { icon: SiKubernetes, name: 'Kubernetes', color: '#4c82f7' },
  { icon: SiTerraform, name: 'Terraform', color: '#9b6bff' },
  { icon: FaDocker, name: 'Docker', color: '#2f9bf0' },
  { icon: SiArgo, name: 'Argo CD', color: '#f27a4b' },
  { icon: TbSparkles, name: 'AI', color: '#e26bb4' },
];
