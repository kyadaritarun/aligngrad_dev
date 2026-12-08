export const curriculum = [
  {
    id: '01',
    title: 'Linux Fundamentals & Shell Scripting',
    summary: 'Master the operating system foundation of modern servers and cloud environments.',
    topics: [
      'Linux architecture, terminal navigation, and file permissions',
      'Process management, system services, and background jobs',
      'Writing Bash automation scripts for daily tasks',
      'SSH key authentication and remote server administration',
    ],
  },
  {
    id: '02',
    title: 'Git Version Control & Team Workflows',
    summary: 'Manage code versions, branching models, and collaborative pull requests.',
    topics: [
      'Git basics: commits, branching, merging, and rebasing',
      'Resolving merge conflicts and git hooks automation',
      'Trunk-based development and GitFlow strategies',
      'Collaborative code reviews on GitHub and GitLab',
    ],
  },
  {
    id: '03',
    title: 'Docker & Containerization',
    summary: 'Package applications into lightweight, portable, and reproducible containers.',
    topics: [
      'Container fundamentals vs. virtual machines',
      'Writing efficient Dockerfiles and multi-stage builds',
      'Container networking, storage volumes, and ports',
      'Managing multi-service applications with Docker Compose',
    ],
  },
  {
    id: '04',
    title: 'Continuous Integration with GitHub Actions',
    summary: 'Automate code verification, unit tests, and security scans on push.',
    topics: [
      'CI fundamentals and build trigger configurations',
      'Creating GitHub Actions workflow files in YAML',
      'Running automated tests and code linters in runners',
      'Building Docker images and pushing to container registries',
    ],
  },
  {
    id: '05',
    title: 'Cloud Fundamentals with Amazon Web Services',
    summary: 'Deploy and configure essential scalable cloud infrastructure on AWS.',
    topics: [
      'AWS global infrastructure, regions, and availability zones',
      'EC2 virtual servers and S3 object storage buckets',
      'VPC networking, subnets, route tables, and Internet Gateways',
      'IAM users, groups, roles, and least-privilege security policies',
    ],
  },
  {
    id: '06',
    title: 'Kubernetes Container Orchestration',
    summary: 'Deploy, scale, and manage container clusters across production environments.',
    topics: [
      'Kubernetes architecture: control plane, kubelet, and nodes',
      'Pods, Deployments, ReplicaSets, and rolling updates',
      'Services, Ingress controllers, and DNS networking',
      'ConfigMaps, Secrets, and Horizontal Pod Autoscaling (HPA)',
    ],
  },
  {
    id: '07',
    title: 'Infrastructure as Code with Terraform',
    summary: 'Provision cloud environments reliably through declarative code scripts.',
    topics: [
      'Terraform syntax, providers, resources, and variables',
      'State management, remote backends, and state locking',
      'Building modular, reusable infrastructure templates',
      'Automating infrastructure destruction and recreation safely',
    ],
  },
  {
    id: '08',
    title: 'Observability, Monitoring & Capstone Rollout',
    summary: 'Monitor production system health, configure alerts, and deploy final capstone.',
    topics: [
      'Metrics collection with Prometheus and Node Exporter',
      'Building operational dashboards in Grafana',
      'Log collection, aggregation, and alert thresholds',
      'Final capstone: Automated zero-downtime deployment pipeline',
    ],
  },
]
