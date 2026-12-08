export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online AI Python Engineering Course',
  headline: 'Build Real-World AI Applications with Python',
  supporting:
    'Learn modern Python programming, REST APIs with FastAPI, LLM integration, prompt engineering, vector databases, and full-stack AI deployment. Build functional AI apps. Designed for beginners and aspiring AI developers.',
  benefits: [
    'Build production-ready Python applications and AI agents',
    'Learn Python, FastAPI, OpenAI APIs, LangChain, and Vector DBs',
    'Beginner-friendly learning with practical career preparation',
  ],
  toolsLine: 'Python · FastAPI · OpenAI API · LangChain · Hugging Face · PostgreSQL',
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
    enrolled: '1,350+',
    placed: '780+',
  },
}

export const overview = {
  eyebrow: 'Why AI Python Engineering',
  title: 'Bridge Python Programming & Generative AI Systems',
  body: 'Python has become the universal programming language for modern artificial intelligence and machine learning engineering. Learn how to write robust object-oriented Python, build lightning-fast web APIs, connect foundation AI models, and engineer production-grade intelligent software applications.',
  workflow: [
    { num: '01', title: 'Code', text: 'Write clean, modular Python using modern syntax and data structures.', icon: 'collect' },
    { num: '02', title: 'Expose', text: 'Build robust REST APIs using FastAPI and asynchronous endpoints.', icon: 'clean' },
    { num: '03', title: 'Integrate', text: 'Connect commercial and open-source Large Language Models via APIs.', icon: 'analyze' },
    { num: '04', title: 'Retrieve', text: 'Implement vector embeddings and semantic search over custom data.', icon: 'visualize' },
    { num: '05', title: 'Deploy', text: 'Ship interactive, production-ready AI applications to the cloud.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Core Python Mastery', text: 'Object-oriented programming, data structures, type hints, and packaging.', icon: 'python' },
  { title: 'Asynchronous Programming', text: 'Async/await patterns, concurrent tasks, and efficient I/O handling.', icon: 'async' },
  { title: 'Modern APIs with FastAPI', text: 'Pydantic schemas, validation, authentication, and OpenAPI documentation.', icon: 'fastapi' },
  { title: 'Relational & Vector Data', text: 'PostgreSQL database queries, SQLAlchemy ORM, and vector embeddings.', icon: 'postgres' },
  { title: 'AI APIs & Prompt Engineering', text: 'Integrating OpenAI, Claude, and Hugging Face with structured prompts.', icon: 'openai' },
  { title: 'LangChain & RAG Workflows', text: 'Chains, document chunking, semantic retrieval, and memory buffers.', icon: 'langchain' },
  { title: 'Interactive AI Frontends', text: 'Building user-facing web prototypes with Streamlit and modern components.', icon: 'streamlit' },
  { title: 'Production AI App Capstone', text: 'Containerizing with Docker, environment security, and cloud deployment.', icon: 'docker' },
]

export const featured = {
  eyebrow: hero.category,
  title: 'AI Python Engineer Course',
  body: hero.supporting,
  points: hero.benefits,
  tools: [
    { name: 'Python', icon: 'python' },
    { name: 'FastAPI', icon: 'powerbi' },
    { name: 'OpenAI API', icon: 'mysql' },
    { name: 'LangChain', icon: 'tableau' },
    { name: 'Streamlit', icon: 'excel' },
  ],
  facts: [
    { label: 'Duration', value: '5–6 months' },
    { label: 'Learning', value: '160+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹5–9 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for beginners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Customer AI Chatbot · Document Q&A Retrieval · API Processing Engine · Streamlit Web App · Capstone Rollout',
}

export const tools = [
  { name: 'Python 3.12+', use: 'Core application logic, OOP and data structures', icon: 'python' },
  { name: 'FastAPI', use: 'High-performance asynchronous REST API framework', icon: 'powerbi' },
  { name: 'OpenAI API', use: 'Commercial LLMs, function calling and embeddings', icon: 'mysql' },
  { name: 'LangChain', use: 'Composing multi-step AI chains and RAG pipelines', icon: 'tableau' },
  { name: 'Hugging Face', use: 'Open-source models, tokenizers and transformers', icon: 'excel' },
  { name: 'ChromaDB / Pinecone', use: 'Vector database for semantic similarity search', icon: 'statistics' },
  { name: 'PostgreSQL', use: 'Relational database for users, sessions and data', icon: 'ai' },
  { name: 'Streamlit', use: 'Interactive web dashboards for AI applications', icon: 'powerbi' },
]

export const projects = [
  {
    category: 'LLM App',
    title: 'Intelligent Knowledge-Base Chatbot',
    build: 'Build a domain-specific conversational AI chatbot with custom context and memory.',
    tools: ['Python', 'FastAPI', 'OpenAI API'],
    image: '/programs/data-analytics.jpg',
    icon: 'sales',
  },
  {
    category: 'RAG Pipeline',
    title: 'Document Q&A & Semantic Search Engine',
    build: 'Extract, chunk, and embed PDF documents to answer user queries with precise citations.',
    tools: ['LangChain', 'ChromaDB', 'Python'],
    image: '/programs/ms-data-analysis.jpg',
    icon: 'dashboard',
  },
  {
    category: 'Data Backend',
    title: 'Automated Content Synthesis API',
    build: 'Create a background Python service that fetches news articles and generates structured executive briefs.',
    tools: ['FastAPI', 'PostgreSQL', 'Pydantic'],
    image: '/programs/excel-projects.jpg',
    icon: 'market',
  },
  {
    category: 'Full-Stack AI',
    title: 'Interactive AI-Powered Web Application',
    build: 'Develop a full-featured web app with user authentication, custom AI generation, and export features.',
    tools: ['Streamlit', 'Python', 'OpenAI'],
    image: '/programs/deeplearning.jpg',
    icon: 'brief',
  },
  {
    category: 'Production',
    title: 'Containerized AI Microservice on Docker',
    build: 'Package an AI API microservice into a production Docker container with automated health endpoints.',
    tools: ['Docker', 'FastAPI', 'Uvicorn'],
    image: '/programs/ml-specialization.jpg',
    icon: 'pack',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-chatbot',
    tabLabel: 'Knowledge Chatbot',
    category: 'LLM Deliverable',
    title: 'Context-Aware Enterprise Knowledge Assistant',
    description: 'A production conversational bot integrating session history, custom system instructions, structured output formatting, and fallback handling.',
    tools: ['FastAPI', 'OpenAI API', 'Python'],
    highlights: [
      'Token-optimized conversational history memory buffer',
      'Structured JSON output validation via Pydantic models',
      'Asynchronous streaming responses for low latency',
    ],
    image: '/programs/data-analytics.jpg',
  },
  {
    id: 'showcase-rag',
    tabLabel: 'Document RAG Engine',
    category: 'Semantic Search Deliverable',
    title: 'Multi-Source Document Retrieval Pipeline',
    description: 'An advanced Retrieval-Augmented Generation pipeline using recursive text splitters, OpenAI embeddings, and Chroma vector index with source citations.',
    tools: ['LangChain', 'ChromaDB', 'Streamlit'],
    highlights: [
      'Document parsing, cleaning, and smart overlap chunking',
      'Cosine similarity retrieval with metadata filtering',
      'Grounded source verification to eliminate hallucinations',
    ],
    image: '/programs/ms-data-analysis.jpg',
  },
  {
    id: 'showcase-fastapi',
    tabLabel: 'Full AI Microservice',
    category: 'API Deliverable',
    title: 'FastAPI Production AI Service Suite',
    description: 'A secure, high-throughput asynchronous REST API for AI inference with rate limiting, background job queues, and automated Swagger documentation.',
    tools: ['FastAPI', 'PostgreSQL', 'Docker'],
    highlights: [
      'Asynchronous endpoints handling concurrent client requests',
      'API key authentication and request validation',
      'Detailed API documentation with interactive testing console',
    ],
    image: '/programs/ml-specialization.jpg',
  },
]

export const careerJourney = [
  { stage: '01', title: 'Enrollment', tag: 'Cohort Registration', icon: 'enrollment' },
  { stage: '02', title: 'Induction', tag: 'Python Environment', icon: 'induction' },
  { stage: '03', title: 'Advanced Python', tag: 'OOP & Async', icon: 'start' },
  { stage: '04', title: 'FastAPI & Data', tag: 'APIs & Databases', icon: 'projects' },
  { stage: '05', title: 'LLMs & Prompting', tag: 'AI Integration', icon: 'mentors' },
  { stage: '06', title: 'RAG & Vector DBs', tag: 'Semantic Search', icon: 'certifications' },
  { stage: '07', title: 'Completion', tag: 'Portfolio Signoff', icon: 'completion' },
  { stage: '08', title: 'Interview Prep', tag: 'Python Coding Rounds', icon: 'interviewPrep' },
  { stage: '09', title: 'Hiring Drives', tag: 'Interviews', icon: 'interviews' },
]

export const careerBranches = {
  selected: { condition: 'If Selected', outcome: 'Congratulations' },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['Review interview feedback and refine Python coding case studies', 'Continue interview rounds until selected'],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles & Career Paths in AI Python Engineering',
  subtitle: 'Explore the roles, daily responsibilities, and progression paths for Python AI application developers.',
}

export const careerRoles = [
  {
    id: 'ai-python-developer',
    title: 'AI Python Developer',
    text: 'Build backend APIs, integrate LLM services, and write automation scripts.',
    icon: 'barChart',
    salary: {
      min: 5.0,
      max: 22.0,
      displayRange: '₹5.0L – ₹22.0L',
      entryRange: '₹5.0L – ₹7.5L',
      startingThreshold: '₹5.0 LPA',
      topPotential: '₹22.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Developer', min: 5.0, max: 7.5, displayRange: '₹5.0 – ₹7.5 LPA', focus: 'Python scripting, REST endpoints, and basic API integrations' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'AI Developer', min: 7.5, max: 12.0, displayRange: '₹7.5 – ₹12.0 LPA', focus: 'FastAPI services, vector databases, and RAG pipelines' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior AI Engineer', min: 12.0, max: 17.0, displayRange: '₹12.0 – ₹17.0 LPA', focus: 'System architecture, token cost optimization, and deployment' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Lead AI Engineer', min: 17.0, max: 22.0, displayRange: '₹17.0 – ₹22.0 LPA', focus: 'Technical strategy, multi-agent frameworks, and team mentorship' },
    ],
    responsibilities: [
      'Develop asynchronous Python backend services with FastAPI',
      'Integrate LLM endpoints and optimize prompt engineering templates',
      'Build and maintain vector retrieval pipelines with source citations',
    ],
  },
  {
    id: 'python-backend-engineer',
    title: 'Python Backend Engineer',
    text: 'Design robust server-side APIs, database schemas, and microservices.',
    icon: 'trendingUp',
    salary: {
      min: 4.8,
      max: 19.5,
      displayRange: '₹4.8L – ₹19.5L',
      entryRange: '₹4.8L – ₹7.2L',
      startingThreshold: '₹4.8 LPA',
      topPotential: '₹19.5 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Backend Dev', min: 4.8, max: 7.2, displayRange: '₹4.8 – ₹7.2 LPA', focus: 'CRUD APIs, SQL queries, and unit tests' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Backend Engineer', min: 7.2, max: 11.5, displayRange: '₹7.2 – ₹11.5 LPA', focus: 'Asynchronous workers, database indexing, and Docker' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Backend Dev', min: 11.5, max: 15.5, displayRange: '₹11.5 – ₹15.5 LPA', focus: 'High-availability microservices and API gateways' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Principal Engineer', min: 15.5, max: 19.5, displayRange: '₹15.5 – ₹19.5 LPA', focus: 'Platform architecture and enterprise systems design' },
    ],
    responsibilities: [
      'Write clean, maintainable, object-oriented Python code',
      'Design relational schemas and manage database migrations',
      'Optimize API response times and handle background job queues',
    ],
  },
  {
    id: 'ai-solutions-associate',
    title: 'AI Solutions Associate',
    text: 'Implement generative AI prototypes and workflow automations for business teams.',
    icon: 'layout',
    salary: {
      min: 4.5,
      max: 17.0,
      displayRange: '₹4.5L – ₹17.0L',
      entryRange: '₹4.5L – ₹6.8L',
      startingThreshold: '₹4.5 LPA',
      topPotential: '₹17.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Associate', min: 4.5, max: 6.8, displayRange: '₹4.5 – ₹6.8 LPA', focus: 'AI tool scripting and prototype development' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Solutions Specialist', min: 6.8, max: 10.5, displayRange: '₹6.8 – ₹10.5 LPA', focus: 'Client integration, prompt engineering, and app testing' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Solutions Lead', min: 10.5, max: 14.0, displayRange: '₹10.5 – ₹14.0 LPA', focus: 'Custom AI solution architecture and client strategy' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Director of AI Solutions', min: 14.0, max: 17.0, displayRange: '₹14.0 – ₹17.0 LPA', focus: 'Enterprise AI adoption roadmaps and executive consulting' },
    ],
    responsibilities: [
      'Rapidly build interactive AI prototypes using Streamlit and Python',
      'Connect internal business data to AI models using RAG pipelines',
      'Document technical integration steps for non-technical stakeholders',
    ],
  },
]

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Learners who meet project standards receive an internship opportunity with partner organizations to build real Python and AI application features.',
  points: [
    'Work on active backend services and AI application codebases',
    'Experience real-world code reviews and API architecture',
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
  subtitle: 'Learn from software engineers and AI developers who build live applications.',
}

export const certificate = {
  title: 'AlignGrad Certificate of Completion',
  when: 'Awarded upon successfully completing the curriculum modules, hands-on coding exercises, and the final AI capstone project.',
  use: 'Showcase your credential on LinkedIn and GitHub to demonstrate practical AI engineering capability.',
}

export const cohort = {
  title: 'Next AI Python Engineering Cohort',
  subtitle: 'Join an upcoming cohort with structured milestones and community support.',
  items: [
    { label: 'Upcoming Cohort', value: 'Dates Announced Soon', detail: 'Rolling admissions for upcoming batch' },
    { label: 'Program Mode', value: 'Online & Self-Paced', detail: 'Flexible schedules for working professionals' },
    { label: 'Seats per Batch', value: 'Limited Seats', detail: 'Ensures dedicated mentor code feedback' },
  ],
}

export const testimonials = {
  title: 'Learner Experiences',
  subtitle: 'Hear from students who built practical skills through AlignGrad programs.',
  items: [
    { id: 1, name: 'Rohit C.', role: 'AI Python Developer', rating: 5, text: 'Learning FastAPI and building the Document Q&A engine gave me the exact skills tech companies were interviewing for.' },
    { id: 2, name: 'Divya M.', role: 'Computer Science Graduate', rating: 5, text: 'The course taught me how to connect LLMs to real databases rather than just using a simple prompt in a browser. Very practical.' },
    { id: 3, name: 'Sanjay P.', role: 'Python Developer', rating: 5, text: 'Great progression from intermediate Python to production-ready AI services with clean project code.' },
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
