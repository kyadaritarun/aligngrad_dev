export const courses = [
  {
    id: 'data-analytics',
    name: 'Data Analytics',
    path: '/data-analytics',
    status: 'open',
    tagline: 'Excel, SQL, Power BI, and data storytelling.',
    description:
      'Learn to clean, analyze, and communicate business data through practical, project-based training.',
    tags: ['Excel', 'SQL', 'Power BI'],
    icon: 'BarChart3',
  },
  {
    id: 'data-science',
    name: 'Data Science',
    path: '/data-science',
    status: 'upcoming',
    tagline: 'Python, statistics, and applied machine learning.',
    description:
      'Build a foundation in data science workflows—from analysis to models you can explain.',
    tags: ['Python', 'Statistics', 'ML'],
    icon: 'Brain',
  },
  {
    id: 'devops',
    name: 'DevOps',
    path: '/devops',
    status: 'upcoming',
    tagline: 'Cloud, CI/CD, and reliable delivery.',
    description:
      'Learn the practices and tools used to ship software faster, safer, and more consistently.',
    tags: ['CI/CD', 'Cloud', 'Automation'],
    icon: 'CloudCog',
  },
  {
    id: 'ai-python-engineer',
    name: 'AI Python Engineer',
    path: '/ai-python-engineer',
    status: 'upcoming',
    tagline: 'Python engineering for real AI applications.',
    description:
      'Develop practical Python and AI engineering skills to build, integrate, and ship intelligent systems.',
    tags: ['Python', 'AI', 'Engineering'],
    icon: 'Code2',
  },
  {
    id: 'agentic-ai',
    name: 'Agentic AI',
    path: '/agentic-ai',
    status: 'upcoming',
    tagline: 'Design and orchestrate useful AI agents.',
    description:
      'Learn how agentic systems plan, use tools, and automate work with clear human oversight.',
    tags: ['Agents', 'LLMs', 'Automation'],
    icon: 'Bot',
  },
  {
    id: 'digital-marketing',
    name: 'Digital Marketing',
    path: '/digital-marketing',
    status: 'upcoming',
    tagline: 'Campaigns, analytics, and growth fundamentals.',
    description:
      'Build practical marketing skills across channels, measurement, and decision-making that drives results.',
    tags: ['Campaigns', 'Analytics', 'Growth'],
    icon: 'Megaphone',
  },
]

export const getCourse = (id) => courses.find((course) => course.id === id)
