export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online DevOps & Cloud Course',
  headline: 'Master Modern DevOps, CI/CD & Cloud Infrastructure',
  supporting:
    'Learn DevOps engineering fundamentals with Linux, Git, Docker, Kubernetes, CI/CD pipelines, AWS, and Terraform. Build real-world infrastructure projects. Designed for beginners, developers, and IT professionals.',
  benefits: [
    'Hands-on deployment pipelines and containerized environments',
    'Learn Linux, Docker, Kubernetes, CI/CD, AWS, and Terraform',
    'Beginner-friendly learning with practical career preparation',
  ],
  toolsLine: 'Linux · Git · Docker · Kubernetes · Jenkins · AWS · Terraform',
  facts: [
    { label: 'Level', value: 'Beginner friendly' },
    { label: 'Format', value: 'Online' },
    { label: 'Pace', value: 'Self-paced' },
    { label: 'Duration', value: '5–6 months' },
    { label: 'Learning', value: '160+ hours' },
    { label: 'Projects', value: 'Practical project work' },
    { label: 'Certificate', value: 'On completion' },
  ],
  stats: {
    enrolled: '1,100+',
    placed: '650+',
  },
}

export const overview = {
  eyebrow: 'Why DevOps',
  title: 'Automate Delivery & Scale Resilient Infrastructure',
  body: 'DevOps connects software development and IT operations to shorten the delivery lifecycle and provide continuous deployment with high quality. Learn how to write infrastructure as code, containerize applications, automate testing and deployment pipelines, and monitor systems in production.',
  workflow: [
    { num: '01', title: 'Version', text: 'Manage source code and collaboration using Git and branching workflows.', icon: 'collect' },
    { num: '02', title: 'Containerize', text: 'Package apps and dependencies into reproducible Docker containers.', icon: 'clean' },
    { num: '03', title: 'Automate', text: 'Build CI/CD pipelines for automated testing, linting, and building.', icon: 'analyze' },
    { num: '04', title: 'Orchestrate', text: 'Deploy, scale, and manage container clusters using Kubernetes.', icon: 'visualize' },
    { num: '05', title: 'Monitor', text: 'Track system metrics, application logs, and uptime with Grafana.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Linux & Shell Scripting', text: 'Master core commands, file permissions, processes, and Bash automation.', icon: 'linux' },
  { title: 'Git & GitHub Collaboration', text: 'Branching strategies, pull requests, merge conflict resolution, and hooks.', icon: 'git' },
  { title: 'Docker Containerization', text: 'Dockerfiles, multi-stage builds, networking, volumes, and Docker Compose.', icon: 'docker' },
  { title: 'CI/CD with GitHub & Jenkins', text: 'Automated continuous integration pipelines, automated tests, and artifacts.', icon: 'jenkins' },
  { title: 'Cloud Fundamentals (AWS)', text: 'EC2, S3, VPC networking, IAM security policies, and serverless compute.', icon: 'aws' },
  { title: 'Kubernetes Orchestration', text: 'Pods, Deployments, Services, Ingress controllers, and cluster scaling.', icon: 'kubernetes' },
  { title: 'Infrastructure as Code (Terraform)', text: 'Declarative cloud provisioning, state management, and reusable modules.', icon: 'terraform' },
  { title: 'Monitoring & Capstone Rollout', text: 'Prometheus metrics, Grafana dashboards, log analysis, and full release.', icon: 'monitoring' },
]

export const featured = {
  eyebrow: hero.category,
  title: 'DevOps & Cloud Engineering Course',
  body: hero.supporting,
  points: hero.benefits,
  tools: [
    { name: 'Linux', icon: 'python' },
    { name: 'Docker', icon: 'powerbi' },
    { name: 'Kubernetes', icon: 'mysql' },
    { name: 'AWS', icon: 'tableau' },
    { name: 'Terraform', icon: 'excel' },
  ],
  facts: [
    { label: 'Duration', value: '5–6 months' },
    { label: 'Learning', value: '160+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹5–9 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for beginners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Automated CI/CD · Microservices Docker Compose · Kubernetes cluster · Terraform AWS VPC · Monitoring stack',
}

export const tools = [
  { name: 'Linux / Bash', use: 'Server management, permissions and automation scripts', icon: 'python' },
  { name: 'Git & GitHub', use: 'Version control, collaborative branching and code review', icon: 'mysql' },
  { name: 'Docker', use: 'Building lightweight reproducible application containers', icon: 'powerbi' },
  { name: 'Kubernetes', use: 'Container orchestration, rolling deployments and scaling', icon: 'tableau' },
  { name: 'Jenkins / Actions', use: 'Automating build, test and deployment pipelines', icon: 'excel' },
  { name: 'AWS Cloud', use: 'Core cloud compute, virtual networks and cloud storage', icon: 'statistics' },
  { name: 'Terraform', use: 'Infrastructure as Code for automated cloud provisioning', icon: 'ai' },
  { name: 'Prometheus & Grafana', use: 'Production system monitoring, alerts and dashboards', icon: 'powerbi' },
]

export const projects = [
  {
    category: 'Automation',
    title: 'Automated CI/CD Delivery Pipeline',
    build: 'Build a zero-downtime automated pipeline that tests, builds, and deploys code on every commit.',
    tools: ['GitHub Actions', 'Docker', 'Linux'],
    image: '/programs/data-analytics.jpg',
    icon: 'sales',
  },
  {
    category: 'Containers',
    title: 'Multi-Tier Containerized Application',
    build: 'Containerize a full-stack application with frontend, backend, and PostgreSQL using Docker Compose.',
    tools: ['Docker', 'Docker Compose', 'PostgreSQL'],
    image: '/programs/ms-data-analysis.jpg',
    icon: 'dashboard',
  },
  {
    category: 'Orchestration',
    title: 'Production Kubernetes Cluster Rollout',
    build: 'Deploy a resilient microservices application with auto-healing, ingress routing, and scaling.',
    tools: ['Kubernetes', 'kubectl', 'Helm'],
    image: '/programs/excel-projects.jpg',
    icon: 'market',
  },
  {
    category: 'Cloud IaC',
    title: 'AWS Cloud Infrastructure with Terraform',
    build: 'Provision a production-ready AWS VPC with public/private subnets and EC2 instances via Terraform.',
    tools: ['Terraform', 'AWS', 'IAM'],
    image: '/programs/deeplearning.jpg',
    icon: 'brief',
  },
  {
    category: 'Observability',
    title: 'Full-Stack Monitoring & Alerting Suite',
    build: 'Implement real-time server and container metrics monitoring with custom Grafana dashboards.',
    tools: ['Prometheus', 'Grafana', 'Node Exporter'],
    image: '/programs/ml-specialization.jpg',
    icon: 'pack',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-pipeline',
    tabLabel: 'Automated CI/CD Pipeline',
    category: 'DevOps Pipeline Deliverable',
    title: 'End-to-End GitOps Continuous Deployment Pipeline',
    description: 'A complete continuous deployment setup running unit tests, linting, security scans, building container images, and pushing to a registry with zero manual intervention.',
    tools: ['GitHub Actions', 'Docker', 'Linux'],
    highlights: [
      'Automated testing and lint checks triggered on pull requests',
      'Multi-stage Docker builds optimizing image footprint',
      'Secure credential management and automated webhook notifications',
    ],
    image: '/programs/data-analytics.jpg',
  },
  {
    id: 'showcase-k8s',
    tabLabel: 'Kubernetes Cluster Setup',
    category: 'Orchestration Deliverable',
    title: 'High-Availability Microservices Deployment on K8s',
    description: 'A multi-service cluster deployment with ConfigMaps, Secrets, Ingress routing, rolling updates, and Horizontal Pod Autoscaling based on CPU utilization.',
    tools: ['Kubernetes', 'Helm', 'Docker'],
    highlights: [
      'Declarative YAML manifests for deployments and services',
      'Health check liveness and readiness probe configurations',
      'Zero-downtime rolling update strategy',
    ],
    image: '/programs/ms-data-analysis.jpg',
  },
  {
    id: 'showcase-terraform',
    tabLabel: 'Terraform AWS Infrastructure',
    category: 'Infrastructure as Code',
    title: 'Repeatable Multi-Tier Cloud VPC on AWS',
    description: 'A production VPC configured with Terraform modules including public and private subnets, NAT gateways, security groups, and automated state management.',
    tools: ['Terraform', 'AWS', 'Git'],
    highlights: [
      'Modular Terraform code supporting multiple environments',
      'Remote S3 backend state locking with DynamoDB',
      'Least-privilege IAM security role architecture',
    ],
    image: '/programs/ml-specialization.jpg',
  },
]

export const careerJourney = [
  { stage: '01', title: 'Enrollment', tag: 'Cohort Registration', icon: 'enrollment' },
  { stage: '02', title: 'Induction', tag: 'Linux Environment', icon: 'induction' },
  { stage: '03', title: 'Git & Scripting', tag: 'Bash Automation', icon: 'start' },
  { stage: '04', title: 'Docker', tag: 'Containerization', icon: 'projects' },
  { stage: '05', title: 'CI/CD Pipelines', tag: 'Automation Workflows', icon: 'mentors' },
  { stage: '06', title: 'Kubernetes & AWS', tag: 'Cloud Orchestration', icon: 'certifications' },
  { stage: '07', title: 'Completion', tag: 'Capstone Review', icon: 'completion' },
  { stage: '08', title: 'Interview Prep', tag: 'DevOps Scenario Mocks', icon: 'interviewPrep' },
  { stage: '09', title: 'Hiring Drives', tag: 'Interviews', icon: 'interviews' },
]

export const careerBranches = {
  selected: { condition: 'If Selected', outcome: 'Congratulations' },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['Review interview feedback and refine system architecture case studies', 'Continue interview rounds until selected'],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles & Career Paths in DevOps & Cloud',
  subtitle: 'Explore the roles, daily responsibilities, and progression paths for modern DevOps and cloud engineers.',
}

export const careerRoles = [
  {
    id: 'devops-engineer',
    title: 'DevOps Engineer',
    text: 'Automate build pipelines, manage containerized services, and maintain cloud infrastructure.',
    icon: 'barChart',
    salary: {
      min: 5.5,
      max: 24.0,
      displayRange: '₹5.5L – ₹24.0L',
      entryRange: '₹5.5L – ₹8.0L',
      startingThreshold: '₹5.5 LPA',
      topPotential: '₹24.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Entry Level', min: 5.5, max: 8.0, displayRange: '₹5.5 – ₹8.0 LPA', focus: 'Linux administration, Docker containers, and basic CI pipelines' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Associate DevOps', min: 8.0, max: 13.0, displayRange: '₹8.0 – ₹13.0 LPA', focus: 'Kubernetes orchestration, AWS cloud deployments, and Terraform' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Mid-Level DevOps', min: 13.0, max: 18.0, displayRange: '₹13.0 – ₹18.0 LPA', focus: 'Microservices architecture, release engineering, and security scans' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Senior / Lead', min: 18.0, max: 24.0, displayRange: '₹18.0 – ₹24.0 LPA', focus: 'Enterprise platform strategy, cloud reliability, and infrastructure scale' },
    ],
    responsibilities: [
      'Maintain continuous integration and deployment pipelines',
      'Manage container clusters and automated rollouts with Kubernetes',
      'Provision and manage cloud resources using Infrastructure as Code',
    ],
  },
  {
    id: 'cloud-engineer',
    title: 'Cloud Engineer',
    text: 'Architect, configure, and maintain scalable cloud infrastructure on AWS.',
    icon: 'trendingUp',
    salary: {
      min: 5.0,
      max: 20.0,
      displayRange: '₹5.0L – ₹20.0L',
      entryRange: '₹5.0L – ₹7.5L',
      startingThreshold: '₹5.0 LPA',
      topPotential: '₹20.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Cloud Eng.', min: 5.0, max: 7.5, displayRange: '₹5.0 – ₹7.5 LPA', focus: 'Cloud compute, basic networking, and storage buckets' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Cloud Engineer', min: 7.5, max: 12.0, displayRange: '₹7.5 – ₹12.0 LPA', focus: 'VPC networking, security policies, and Terraform modules' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Cloud Eng.', min: 12.0, max: 16.0, displayRange: '₹12.0 – ₹16.0 LPA', focus: 'High-availability architectures and cost optimization' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Cloud Architect', min: 16.0, max: 20.0, displayRange: '₹16.0 – ₹20.0 LPA', focus: 'Enterprise multi-region cloud governance and security' },
    ],
    responsibilities: [
      'Configure virtual networks, security groups, and server instances',
      'Automate cloud infrastructure changes using Terraform',
      'Optimize cloud performance, backup policies, and resource efficiency',
    ],
  },
  {
    id: 'sre-engineer',
    title: 'Site Reliability Engineer (SRE)',
    text: 'Ensure high system availability, observability, and incident automation.',
    icon: 'layout',
    salary: {
      min: 6.0,
      max: 22.0,
      displayRange: '₹6.0L – ₹22.0L',
      entryRange: '₹6.0L – ₹8.5L',
      startingThreshold: '₹6.0 LPA',
      topPotential: '₹22.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior SRE', min: 6.0, max: 8.5, displayRange: '₹6.0 – ₹8.5 LPA', focus: 'Log monitoring, metric alerts, and incident triage' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'SRE Specialist', min: 8.5, max: 13.5, displayRange: '₹8.5 – ₹13.5 LPA', focus: 'Automated remediation scripts and Grafana dashboards' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior SRE', min: 13.5, max: 17.5, displayRange: '₹13.5 – ₹17.5 LPA', focus: 'SLO/SLA management, capacity planning, and resilience tests' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Principal SRE', min: 17.5, max: 22.0, displayRange: '₹17.5 – ₹22.0 LPA', focus: 'System fault tolerance and organizational reliability engineering' },
    ],
    responsibilities: [
      'Monitor production services with Prometheus and Grafana',
      'Respond to alerts, conduct post-mortems, and eliminate recurring toil',
      'Implement auto-scaling policies to maintain application uptime',
    ],
  },
]

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Learners who meet deployment and project standards receive an internship opportunity with partner organizations to work on cloud environments and CI/CD pipelines.',
  points: [
    'Work on active server configurations and build pipelines',
    'Experience team collaboration and pull request reviews',
    'Internship completion certificate upon finishing requirements',
  ],
  orgsNote: 'Our Partner Organizations',
  orgs: [
    { name: 'Uptrix', logo: '/Uptrix_logo_trans.png' },
    { name: 'LeapFront', logo: null },
    { name: 'Nexio', logo: null },
  ],
}

export const mentors = {
  title: 'Guided by Experienced Practitioners',
  subtitle: 'Learn from DevOps engineers and cloud architects who manage live infrastructure.',
}

export const certificate = {
  title: 'AlignGrad Certificate of Completion',
  when: 'Awarded upon successfully completing all curriculum modules, lab deployments, and the capstone project.',
  use: 'Showcase your credential on LinkedIn and your resume to verify your practical DevOps skills.',
}

export const cohort = {
  title: 'Next DevOps & Cloud Cohort',
  subtitle: 'Join an upcoming cohort with structured milestones and community support.',
  items: [
    { label: 'Upcoming Cohort', value: 'Dates Announced Soon', detail: 'Rolling admissions for upcoming batch' },
    { label: 'Program Mode', value: 'Online & Self-Paced', detail: 'Flexible schedules for working professionals' },
    { label: 'Seats per Batch', value: 'Limited Seats', detail: 'Ensures personalized technical guidance' },
  ],
}

export const testimonials = {
  title: 'Learner Experiences',
  subtitle: 'Hear from students who built practical skills through AlignGrad programs.',
  items: [
    { id: 1, name: 'Harish R.', role: 'Junior DevOps Engineer', rating: 5, text: 'The hands-on Docker and Kubernetes labs were excellent. I learned how real deployment pipelines operate instead of just reading theories.' },
    { id: 2, name: 'Ankita M.', role: 'System Admin to DevOps', rating: 5, text: 'Coming from a traditional sysadmin role, this course helped me transition to Terraform and CI/CD automation smoothly.' },
    { id: 3, name: 'Tanmay B.', role: 'Engineering Student', rating: 5, text: 'The AWS and GitHub Actions projects were the highlight of my resume during campus placements.' },
  ],
}

export const footerLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#roles' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]
