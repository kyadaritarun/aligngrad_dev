export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online Agentic AI Course',
  headline: 'Build Autonomous AI Agents & Multi-Agent Workflows',
  supporting:
    'Learn to build reasoning AI agents capable of planning, dynamic tool execution, memory retention, and multi-agent coordination. Build functional autonomous systems. Designed for developers and AI engineers.',
  benefits: [
    'Build autonomous agents with tool calling and persistent memory',
    'Master LangGraph, CrewAI, OpenAI/Anthropic APIs, and RAG',
    'Beginner-friendly learning with practical career preparation',
  ],
  toolsLine: 'LangGraph · CrewAI · OpenAI API · Anthropic · ChromaDB · Python · LlamaIndex',
  facts: [
    { label: 'Level', value: 'Intermediate friendly' },
    { label: 'Format', value: 'Online' },
    { label: 'Pace', value: 'Self-paced' },
    { label: 'Duration', value: '4–5 months' },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Projects', value: 'Practical project work' },
    { label: 'Certificate', value: 'On completion' },
  ],
  stats: {
    enrolled: '950+',
    placed: '540+',
  },
}

export const overview = {
  eyebrow: 'Why Agentic AI',
  title: 'Move Beyond Chatbots to Autonomous Goal-Driven Systems',
  body: 'Agentic AI shifts artificial intelligence from passive conversational prompts to proactive autonomous systems that can break goals into steps, query external tools, verify factual accuracy, and execute multi-step workflows with minimal human oversight.',
  workflow: [
    { num: '01', title: 'Plan', text: 'Decompose complex user goals into logical sub-tasks and milestones.', icon: 'collect' },
    { num: '02', title: 'Execute', text: 'Invoke APIs, databases, web search, and calculation tools dynamically.', icon: 'clean' },
    { num: '03', title: 'Remember', text: 'Maintain short-term execution state and long-term semantic memory.', icon: 'analyze' },
    { num: '04', title: 'Collaborate', text: 'Coordinate multi-agent teams with specialized roles and handoffs.', icon: 'visualize' },
    { num: '05', title: 'Guardrail', text: 'Apply human-in-the-loop validation, safety constraints, and logging.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Foundations of Agentic Systems', text: 'ReAct loops, cognitive architectures, tool calling, and structured outputs.', icon: 'agentic' },
  { title: 'Tool Calling & API Execution', text: 'Function calling schemas, error recovery, and external service connectors.', icon: 'tools' },
  { title: 'Memory & State Management', text: 'Conversation buffers, summary memory, and vector-backed knowledge stores.', icon: 'memory' },
  { title: 'Cyclic Workflows with LangGraph', text: 'Stateful graphs, conditional edges, cycle loops, and checkpointing.', icon: 'langgraph' },
  { title: 'Multi-Agent Squads with CrewAI', text: 'Role-based agent crews, task delegation, and inter-agent communication.', icon: 'crewai' },
  { title: 'Advanced Agentic RAG', text: 'Self-corrective retrieval, query rewriting, and source verification.', icon: 'rag' },
  { title: 'Human-in-the-Loop & Safety', text: 'Approval gates, safety guardrails, token budgeting, and observability.', icon: 'safety' },
  { title: 'Autonomous Agent Capstone', text: 'Build and deploy an autonomous business workflow agent system.', icon: 'capstone' },
]

export const featured = {
  eyebrow: hero.category,
  title: 'Agentic AI Systems Course',
  body: hero.supporting,
  points: hero.benefits,
  tools: [
    { name: 'LangGraph', icon: 'powerbi' },
    { name: 'CrewAI', icon: 'mysql' },
    { name: 'Python', icon: 'python' },
    { name: 'OpenAI API', icon: 'tableau' },
    { name: 'ChromaDB', icon: 'excel' },
  ],
  facts: [
    { label: 'Duration', value: '4–5 months' },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹6–12 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for practitioners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Market Research Agent · Multi-Agent Support Squad · Code Reviewer Agent · Financial Synthesis · Full Capstone',
}

export const tools = [
  { name: 'LangGraph', use: 'Building stateful, cyclic multi-agent graph workflows', icon: 'powerbi' },
  { name: 'CrewAI', use: 'Orchestrating autonomous role-based agent collaborations', icon: 'mysql' },
  { name: 'Python', use: 'Core logic, asynchronous execution, and data pipelines', icon: 'python' },
  { name: 'OpenAI / Claude API', use: 'State-of-the-art foundation models and reasoning engines', icon: 'tableau' },
  { name: 'ChromaDB / Pinecone', use: 'Vector memory and long-term semantic knowledge stores', icon: 'excel' },
  { name: 'LlamaIndex', use: 'Advanced data indexing and agent retrieval connectors', icon: 'statistics' },
  { name: 'Tavily / Serper API', use: 'Real-time web search tools for autonomous research', icon: 'ai' },
  { name: 'Streamlit', use: 'Interactive visual interfaces for monitoring agent execution', icon: 'powerbi' },
]

export const projects = [
  {
    category: 'Autonomous Research',
    title: 'Autonomous Market Research & Synthesis Agent',
    build: 'Build an agent that searches the web, verifies data from multiple sources, and compiles executive briefs.',
    tools: ['LangGraph', 'Tavily API', 'OpenAI'],
    image: '/programs/trending-agentic.jpg',
    icon: 'sales',
  },
  {
    category: 'Multi-Agent',
    title: 'Collaborative Customer Support Squad',
    build: 'Create a team of specialized agents (Triage, Technical Specialist, and Escalation) cooperating via CrewAI.',
    tools: ['CrewAI', 'Python', 'FastAPI'],
    image: '/programs/trending-claude.jpg',
    icon: 'dashboard',
  },
  {
    category: 'Code Automation',
    title: 'Autonomous Code Review & Refactoring Agent',
    build: 'Develop an agent that reads repository files, runs syntax checks, identifies security bugs, and drafts fixes.',
    tools: ['LangGraph', 'Python', 'Git'],
    image: '/programs/claude-code.jpg',
    icon: 'market',
  },
  {
    category: 'Financial Intelligence',
    title: 'Financial Document Analysis & Verification Agent',
    build: 'An agent workflow extracting tables and revenue metrics from annual reports with human-in-the-loop signoff.',
    tools: ['LlamaIndex', 'ChromaDB', 'Streamlit'],
    image: '/programs/deeplearning.jpg',
    icon: 'brief',
  },
  {
    category: 'Capstone',
    title: 'End-to-End Autonomous Enterprise Operations Agent',
    build: 'Deploy a full agentic pipeline with persistent database checkpoints, tool security, and telemetry.',
    tools: ['LangGraph', 'Docker', 'PostgreSQL'],
    image: '/programs/ibm-genai.jpg',
    icon: 'pack',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-research',
    tabLabel: 'Market Research Agent',
    category: 'Autonomous Agent Deliverable',
    title: 'Self-Directing Web Intelligence Agent Workflow',
    description: 'An agent utilizing iterative query expansion, web search tool execution, source deduplication, and markdown synthesis to create detailed market briefings.',
    tools: ['LangGraph', 'Tavily', 'Python'],
    highlights: [
      'Autonomous sub-goal decomposition and progress tracking',
      'Fact-checking step comparing multiple distinct sources',
      'Automatic bibliography and source citation compilation',
    ],
    image: '/programs/trending-agentic.jpg',
  },
  {
    id: 'showcase-squad',
    tabLabel: 'Multi-Agent Support Crew',
    category: 'Multi-Agent Deliverable',
    title: 'Hierarchical Multi-Agent Customer Support System',
    description: 'A CrewAI multi-agent organization with a manager agent delegating tasks to triage, technical diagnosis, and billing sub-agents with clear escalation policies.',
    tools: ['CrewAI', 'Python', 'FastAPI'],
    highlights: [
      'Role-based prompt personas with specific tool access rights',
      'Structured message passing and state synchronization',
      'Human-in-the-loop interruption gate for financial actions',
    ],
    image: '/programs/trending-claude.jpg',
  },
  {
    id: 'showcase-graph',
    tabLabel: 'Stateful LangGraph Agent',
    category: 'Stateful Graph Deliverable',
    title: 'Fault-Tolerant Enterprise Graph Workflow',
    description: 'A cyclic graph architecture with state persistence, automatic error recovery, loop detection, and human approval checkpoints.',
    tools: ['LangGraph', 'PostgreSQL', 'Streamlit'],
    highlights: [
      'Persistent checkpoints allowing session resume across reboots',
      'Conditional routing based on model confidence scores',
      'Real-time visualization of active execution graph nodes',
    ],
    image: '/programs/claude-code.jpg',
  },
]

export const careerJourney = [
  { stage: '01', title: 'Enrollment', tag: 'Cohort Registration', icon: 'enrollment' },
  { stage: '02', title: 'Induction', tag: 'LLM Foundations', icon: 'induction' },
  { stage: '03', title: 'Tool Calling', tag: 'Function Execution', icon: 'start' },
  { stage: '04', title: 'LangGraph', tag: 'Stateful Workflows', icon: 'projects' },
  { stage: '05', title: 'CrewAI', tag: 'Multi-Agent Squads', icon: 'mentors' },
  { stage: '06', title: 'Agentic RAG', tag: 'Semantic Memory', icon: 'certifications' },
  { stage: '07', title: 'Completion', tag: 'Capstone Review', icon: 'completion' },
  { stage: '08', title: 'Interview Prep', tag: 'System Design Mocks', icon: 'interviewPrep' },
  { stage: '09', title: 'Hiring Drives', tag: 'Interviews', icon: 'interviews' },
]

export const careerBranches = {
  selected: { condition: 'If Selected', outcome: 'Congratulations' },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['Review interview feedback and refine agent architecture case studies', 'Continue interview rounds until selected'],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles & Career Paths in Agentic AI',
  subtitle: 'Explore the roles, daily responsibilities, and progression paths for autonomous AI systems engineers.',
}

export const careerRoles = [
  {
    id: 'agentic-ai-developer',
    title: 'Agentic AI Developer',
    text: 'Design autonomous multi-step reasoning workflows, tool integrations, and agent graphs.',
    icon: 'barChart',
    salary: {
      min: 6.0,
      max: 26.0,
      displayRange: '₹6.0L – ₹26.0L',
      entryRange: '₹6.0L – ₹9.0L',
      startingThreshold: '₹6.0 LPA',
      topPotential: '₹26.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Associate Agent Dev', min: 6.0, max: 9.0, displayRange: '₹6.0 – ₹9.0 LPA', focus: 'Prompt engineering, single-agent tool calling, and RAG pipelines' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Agentic AI Engineer', min: 9.0, max: 15.0, displayRange: '₹9.0 – ₹15.0 LPA', focus: 'LangGraph stateful workflows, CrewAI multi-agent systems, and memory' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Agent Architect', min: 15.0, max: 20.0, displayRange: '₹15.0 – ₹20.0 LPA', focus: 'Enterprise guardrails, evaluation benchmarks, and latency tuning' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Lead AI Systems Architect', min: 20.0, max: 26.0, displayRange: '₹20.0 – ₹26.0 LPA', focus: 'Autonomous systems strategy, governance, and organizational AI rollout' },
    ],
    responsibilities: [
      'Architect stateful agent execution graphs with LangGraph and CrewAI',
      'Build secure tool interfaces and API connectors with validation',
      'Implement evaluation harnesses to measure agent reasoning accuracy',
    ],
  },
  {
    id: 'ai-automation-engineer',
    title: 'AI Automation Engineer',
    text: 'Automate complex enterprise business workflows using intelligent agent teams.',
    icon: 'trendingUp',
    salary: {
      min: 5.5,
      max: 21.0,
      displayRange: '₹5.5L – ₹21.0L',
      entryRange: '₹5.5L – ₹8.0L',
      startingThreshold: '₹5.5 LPA',
      topPotential: '₹21.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Engineer', min: 5.5, max: 8.0, displayRange: '₹5.5 – ₹8.0 LPA', focus: 'Workflow mapping, API triggers, and structured data handling' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Automation Specialist', min: 8.0, max: 13.0, displayRange: '₹8.0 – ₹13.0 LPA', focus: 'Agent handoffs, document extraction, and error handling' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Automation Eng.', min: 13.0, max: 17.0, displayRange: '₹13.0 – ₹17.0 LPA', focus: 'Cross-platform agent pipelines and enterprise integrations' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Lead Automation Architect', min: 17.0, max: 21.0, displayRange: '₹17.0 – ₹21.0 LPA', focus: 'Autonomous operational roadmaps and end-to-end reliability' },
    ],
    responsibilities: [
      'Convert manual business processes into autonomous agent tasks',
      'Integrate CRM, database, and messaging platforms with AI tools',
      'Monitor agent task completion rates and enforce human oversight gates',
    ],
  },
  {
    id: 'llm-app-architect',
    title: 'LLM Application Architect',
    text: 'Design secure, cost-effective, scalable foundation model systems.',
    icon: 'layout',
    salary: {
      min: 6.5,
      max: 28.0,
      displayRange: '₹6.5L – ₹28.0L',
      entryRange: '₹6.5L – ₹10.0L',
      startingThreshold: '₹6.5 LPA',
      topPotential: '₹28.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Associate Architect', min: 6.5, max: 10.0, displayRange: '₹6.5 – ₹10.0 LPA', focus: 'Model selection, prompt optimization, and token budgets' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Application Architect', min: 10.0, max: 16.5, displayRange: '₹10.0 – ₹16.5 LPA', focus: 'Vector memory architecture, hybrid search, and caching' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior Architect', min: 16.5, max: 22.0, displayRange: '₹16.5 – ₹22.0 LPA', focus: 'Fine-tuning, multi-model routing, and enterprise compliance' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Principal AI Architect', min: 22.0, max: 28.0, displayRange: '₹22.0 – ₹28.0 LPA', focus: 'Executive AI strategy, security architectures, and frontier systems' },
    ],
    responsibilities: [
      'Design token-efficient architectures for long-running agent workflows',
      'Establish safety guardrails and output verification protocols',
      'Select optimal models based on latency, cost, and reasoning benchmarks',
    ],
  },
]

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Learners who demonstrate strong agent architectures receive an internship opportunity with partner organizations to develop live autonomous agent workflows.',
  points: [
    'Work on active agent codebases and automated business pipelines',
    'Experience team collaboration and AI architecture reviews',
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
  subtitle: 'Learn from AI engineers who build and deploy autonomous agent systems.',
}

export const certificate = {
  title: 'AlignGrad Certificate of Completion',
  when: 'Awarded upon successfully completing all curriculum modules, lab assignments, and the autonomous agent capstone.',
  use: 'Showcase your credential on LinkedIn and GitHub to demonstrate verified Agentic AI capability.',
}

export const cohort = {
  title: 'Next Agentic AI Cohort',
  subtitle: 'Join an upcoming cohort with structured milestones and community support.',
  items: [
    { label: 'Upcoming Cohort', value: 'Dates Announced Soon', detail: 'Rolling admissions for upcoming batch' },
    { label: 'Program Mode', value: 'Online & Self-Paced', detail: 'Flexible schedules for working developers' },
    { label: 'Seats per Batch', value: 'Limited Seats', detail: 'Ensures dedicated technical feedback' },
  ],
}

export const testimonials = {
  title: 'Learner Experiences',
  subtitle: 'Hear from students who built practical skills through AlignGrad programs.',
  items: [
    { id: 1, name: 'Anand T.', role: 'Agentic AI Developer', rating: 5, text: 'LangGraph was confusing until I took this course. The practical projects broke down cyclic states and checkpoints so clearly.' },
    { id: 2, name: 'Shreya N.', role: 'Software Engineer', rating: 5, text: 'Building the multi-agent customer support squad showed me how to make LLMs actually do work instead of just answering questions.' },
    { id: 3, name: 'Prashant K.', role: 'AI Enthusiast', rating: 5, text: 'The focus on human-in-the-loop validation and error recovery is something other courses completely ignore. Outstanding quality.' },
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
