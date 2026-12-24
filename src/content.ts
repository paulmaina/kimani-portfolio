import hakikitaxHome from './assets/hakikitax.webp';

// Everything the site says lives in this file. Edit the text here; the components only lay it out.

export const links = {
  site: 'https://paulkimani.vercel.app',
  github: 'https://github.com/paulmaina',
  linkedin: 'https://www.linkedin.com/in/paul-kimani-b1b996162gt5',
  x: 'https://x.com/Paul__kimani',
  email: 'paulkim841@gmail.com',
  phone: '+254722206607',
};

// To show the download button, add the PDF to public/ and set this to '/Paul_Kimani_Resume.pdf'.
export const resumeUrl: string | null = null;

export const nav = [
  { label: 'Work', id: 'work' },
  { label: 'Problems solved', id: 'problems' },
  { label: 'Experience', id: 'experience' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

export interface Project {
  title: string;
  summary: string;
  path?: { step: string; detail: string }[];
  points?: string[];
  stack: string[];
  image?: { src: string; alt: string; note: string };
  url?: string; // leave out while the code is private
}

export const featured: Project[] = [
  {
    title: 'HakikiTax',
    summary:
      'An app for Kenyan accountants. It checks a client’s books against KRA eTIMS, the bank and M-Pesa, then lists what is missing, what it is worth and the date to claim it by.',
    image: {
      src: hakikitaxHome,
      alt: 'HakikiTax home screen: 32 things to fix across three clients, with the largest amounts first and claim dates alongside',
      note: 'Version 0.6.2, shown with made-up clients.',
    },
    points: [
      'Reads Excel, CSV and zip exports, works out what each file is, and asks before it guesses.',
      'Client files are matched and saved in the browser, so the hosted app needs no server or database.',
      'Every pull request runs 186 unit tests and a browser suite. Only a version that passes is published.',
    ],
    stack: ['JavaScript', 'IndexedDB', 'Playwright', 'GitHub Actions', 'Cloudflare'],
  },
  {
    title: 'Portfolio platform on Kubernetes',
    summary:
      'A full-stack version of this site, built the way I would ship a production service: tested on every push, packaged as images and described entirely in manifests.',
    path: [
      { step: 'Push', detail: 'A commit to main starts the pipeline' },
      { step: 'Test', detail: 'GitHub Actions lints and builds beside a live Postgres 16' },
      { step: 'Package', detail: 'Front-end and API images go to Docker Hub' },
      { step: 'Run', detail: 'Kubernetes serves both behind a TLS ingress' },
    ],
    points: [
      'The front end and the API each scale from 2 to 5 replicas, aiming for 70% CPU.',
      'Network policies limit what can reach the API and the database.',
      'Postgres keeps its data on a persistent volume, and cert-manager handles the certificates.',
    ],
    stack: ['React', 'FastAPI', 'Postgres', 'Docker', 'GitHub Actions', 'Kubernetes'],
    url: 'https://github.com/paulmaina/devops-playground',
  },
  {
    title: 'AI video editor',
    summary:
      'A command-line tool that turns a plain text script into narrated, captioned videos, with the full-length cut, the Shorts, a thumbnail and the YouTube notes in one folder.',
    path: [
      { step: 'Script', detail: 'One paragraph per scene in a text file' },
      { step: 'Pictures', detail: 'Cloudflare Workers AI draws scenes and stock footage fills in' },
      { step: 'Voice', detail: 'Narration and captions are made once and shared' },
      { step: 'Render', detail: 'Remotion and FFmpeg produce wide and vertical cuts' },
    ],
    points: [
      'A vision model checks each picture, and free Kaggle GPUs sharpen them.',
      'Checkpoints let a failed run pick up from its last finished stage.',
      'More than 370 automated tests cover the pipeline.',
    ],
    stack: ['Python', 'FFmpeg', 'Remotion', 'Cloudflare Workers AI', 'Kaggle', 'Whisper'],
    url: 'https://github.com/paulmaina/Keymoney-Content-Pipeline',
  },
];

export const moreProjects: Project[] = [
  {
    title: 'Cloud CI/CD automation',
    summary:
      'Terraform provisions the environments on Oracle Cloud, which cut manual setup by 40%. Helm and GitHub Actions handle the rollouts, and Argo CD took releases from monthly to weekly.',
    stack: ['Oracle Cloud', 'Terraform', 'Kubernetes', 'Helm', 'Argo CD'],
  },
  {
    title: 'API gateways and single sign-on',
    summary:
      'Routing, load balancing and access control for microservices, with API responses 15% faster. PingOne sign-in on CloudFront secures 5,000+ users across 10+ edge locations.',
    stack: ['Apigee', 'NGINX', 'PingOne', 'OAuth 2.0', 'SAML'],
  },
  {
    title: 'Kubernetes practice cluster',
    summary:
      'A web app and MongoDB with the safeguards a real cluster needs: autoscaling, a disruption budget, resource quotas, network policy and a restricted service account. My KCNA playground.',
    stack: ['Kubernetes', 'MongoDB', 'RBAC', 'Ingress'],
    url: 'https://github.com/paulmaina/k8s-demo',
  },
  {
    title: 'This website',
    summary:
      'React and TypeScript on Vercel, deployed on every commit. The contact form posts to a small FastAPI function that validates each message and filters out bots.',
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Vercel'],
    url: 'https://github.com/paulmaina/kimani-portfolio',
  },
];

export const problems: { seen: string; code?: string; cause: string; area: string }[] = [
  {
    seen: 'One person could not sign in, while everyone else could',
    code: 'INVALID_VALUE',
    cause:
      'The single sign-on setup was fine. That user’s record in the PingOne directory was stale or malformed, so PingOne rejected the username.',
    area: 'PingOne, OpenID Connect',
  },
  {
    seen: 'Microsoft sign-in stopped before the login page',
    code: 'AADSTS500113',
    cause:
      'The app had no reply URL registered in Entra ID, so Microsoft had nowhere to send people back to. I also wrote the plain-language explanation for the customer.',
    area: 'Microsoft Entra ID',
  },
  {
    seen: 'A database backup refused to restore',
    cause:
      'It was taken on SQL Server 2022 and the target ran 2019, which cannot read newer backups. I laid out the migration options for a large database.',
    area: 'SQL Server',
  },
  {
    seen: 'Transactions kept deadlocking',
    cause:
      'I traced the deadlocks and recommended read committed snapshot isolation, so reads stop blocking writes. I wrote it up for engineers and for the customer.',
    area: 'SQL Server',
  },
  {
    seen: 'Server errors that always arrived in pairs',
    code: 'UT005023',
    cause:
      'Clients were disconnecting mid-request, and each dropped call logged two failures. A related error came from proxy and load balancer timeouts.',
    area: 'WildFly, Spring Boot',
  },
  {
    seen: 'Several tools could not use the same database connection',
    cause:
      '32-bit and 64-bit ODBC data sources had been mixed across PowerShell, linked servers and SSIS packages.',
    area: 'ODBC, SSIS, PowerShell',
  },
];

export const experience = [
  {
    title: 'System Upgrade Consultant',
    company: 'AARO Systems, remote',
    period: 'February 2022 to June 2025',
    points: [
      'Worked with developers and senior DevOps engineers to break a legacy monolith into cloud-native microservices, cutting deployment time by 40%.',
      'Troubleshot web applications, APIs, CI/CD pipelines and Kubernetes services, fixing root causes so the same incidents stopped coming back.',
      'Supported REST APIs and SQL database upgrades, reducing downtime by 25%.',
      'Worked on a WildFly upgrade, including the move from the jTDS driver to Microsoft’s JDBC driver for SQL Server.',
      'Configured Apigee and NGINX ingress controllers to route, balance and secure traffic for internal teams and customers.',
      'Turned recurring post go-live issues into better documentation, templates and support processes.',
    ],
  },
  {
    title: 'Network Engineer and Assistant ICT Project Manager',
    company: 'Electroserve Limited, Nairobi',
    period: 'November 2019 to December 2021',
    points: [
      'Built and tuned BGP, OSPF and VLAN networks across 25+ endpoints, with 99.99% availability and 20% less packet loss.',
      'Deployed and supported network and security systems for customers with several sites.',
      'Oversaw ICT infrastructure projects and kept them to technical standards.',
      'Documented configurations, incident resolutions and procedures for the teams that followed.',
    ],
  },
];

export const education = {
  degree: 'BSc in Software Engineering',
  school: 'Kisii University',
  period: '2015 to 2019',
  detail: 'Focused on computer systems networking and software engineering. Member of the Computing Club and St John Ambulance.',
};

export const certifications = [
  { name: 'Kubernetes and Cloud Native Associate (KCNA)', by: 'CNCF' },
  { name: 'Cisco Certified Network Associate (CCNA)', by: 'Cisco' },
  { name: 'Oracle Cloud Infrastructure Architect Associate 2025', by: 'Oracle' },
  { name: 'Azure Fundamentals', by: 'Microsoft' },
  { name: 'API Development on Apigee', by: 'Google Cloud' },
  { name: 'API Security on Apigee', by: 'Google Cloud' },
];

export const skills = [
  { area: 'Containers and Kubernetes', uses: 'Running services that heal and scale themselves', tools: ['Docker', 'Podman', 'Docker Compose', 'Kubernetes', 'Helm', 'Argo CD', 'Ingress and TLS'] },
  { area: 'Pipelines', uses: 'Getting a commit to production without hand-holding', tools: ['GitHub Actions', 'GitLab CI/CD', 'Jenkins', 'Artifact management', 'Linting'] },
  { area: 'Infrastructure as code', uses: 'Making environments repeatable', tools: ['Terraform', 'Ansible', 'Bash', 'Python', 'OCI CLI'] },
  { area: 'Cloud', uses: 'Compute, storage, networking and access control', tools: ['AWS', 'Google Cloud', 'Oracle Cloud', 'Azure'] },
  { area: 'Observability', uses: 'Finding out before the users do', tools: ['Datadog', 'Prometheus', 'Grafana', 'OpenTelemetry', 'ELK and EFK', 'Distributed tracing'] },
  { area: 'Networking and security', uses: 'The layer I started on', tools: ['BGP', 'OSPF', 'VLANs', 'DNS', 'Subnetting', 'Network policy', 'Cryptography'] },
  { area: 'APIs and identity', uses: 'Who gets in, and where requests go', tools: ['Apigee', 'NGINX', 'OpenID Connect', 'SAML', 'PingOne', 'Entra ID'] },
  { area: 'Support and incidents', uses: 'Finding the cause, fixing it and writing it down', tools: ['Root cause analysis', 'Post-incident reviews', 'Zendesk', 'Jira', 'Postman'] },
  { area: 'Databases', uses: 'Upgrades, tuning and restores', tools: ['SQL Server', 'PostgreSQL', 'T-SQL', 'SSIS'] },
];
