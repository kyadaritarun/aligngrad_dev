export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online Data Analytics Course',
  supporting:
    'Learn from scratch how data is actually used to solve business problems - from understanding messy data to finding insights and presenting them clearly.',
  benefits: [
    'Designed for Beginners, Students and Career switchers',
    'Hands on projects on real world datasets',
    'Learn Excel, SQL, Python, PowerBI and Tableau',
    'Build the skills you need to start exploring entry-level analytics roles',
  ],
  toolsLine: 'Excel · SQL · Python · Power BI · Tableau',
  facts: [
    { label: 'Level', value: 'Beginner friendly' },
    { label: 'Format', value: 'Online' },
    {
      label: 'Projects',
      value: 'Hands-on Projects',
      sub: 'Build real-world data projects',
    },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Certificate', value: 'On completion' },
  ],
  stats: {
    enrolled: '1,500+',
    placed: '850+',
  },
}

export const overview = {
  eyebrow: 'Why Data Analytics',
  title: 'Turn Data Into Better Decisions',
  body: 'Data Analytics helps you turn raw data into meaningful insights. Learn how to collect, clean, analyze and visualize data to understand what is happening, identify patterns and support better business decisions.',
  workflow: [
    { num: '01', title: 'Collect', text: 'Bring together data from relevant sources.', icon: 'collect' },
    { num: '02', title: 'Clean', text: 'Prepare and organize data for accurate analysis.', icon: 'clean' },
    { num: '03', title: 'Analyze', text: 'Find patterns, trends and useful insights in the data.', icon: 'analyze' },
    { num: '04', title: 'Visualize', text: 'Present insights clearly using charts, dashboards and reports.', icon: 'visualize' },
    { num: '05', title: 'Decide', text: 'Use insights to support smarter, data-driven decisions.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Data Foundations', text: 'How questions become metrics, and how analysts support decisions.', icon: 'foundations' },
  { title: 'Excel for Data Analytics', text: 'Clean, analyze and present data in spreadsheets.', icon: 'excel' },
  { title: 'SQL & Databases', text: 'Get the data you need from tables and databases.', icon: 'sql' },
  { title: 'Python for Analytics', text: 'Work with datasets and repeat analysis steps.', icon: 'python' },
  { title: 'Statistics', text: 'Interpret results without overclaiming what the numbers show.', icon: 'stats' },
  { title: 'Power BI', text: 'Turn analysis into dashboards that people can use.', icon: 'powerbi' },
  { title: 'Tableau & Visualization', text: 'Choose charts that make the pattern obvious.', icon: 'viz' },
  { title: 'Generative AI + Capstone', text: 'Learn AI-assisted workflows and build projects that demonstrate your skills.', icon: 'capstone' },
]

export const featured = {
  eyebrow: 'Online Data Analytics Course',
  title: 'Data Analytics Course',
  body: 'Learn Data Analytics fundamentals with Excel, SQL, Python, Power BI and Tableau. Build practical projects. Designed for beginners, students and career switchers.',
  points: [
    'Hands-on projects and real-world datasets',
    'Learn Excel, SQL, Python, Power BI and Tableau',
    'Beginner-friendly learning with practical career preparation',
  ],
  tools: [
    { name: 'Excel', icon: 'excel' },
    { name: 'SQL', icon: 'mysql' },
    { name: 'Python', icon: 'python' },
    { name: 'Power BI', icon: 'powerbi' },
    { name: 'Tableau', icon: 'tableau' },
  ],
  facts: [
    { label: 'Duration', value: '4–5 months' },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹4–6 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for beginners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Sales analysis · Sales dashboard · Market analysis · Business analysis · Visualization',
}

export const tools = [
  { name: 'Excel', use: 'Cleaning, calculation and spreadsheet analysis', icon: 'excel' },
  { name: 'SQL / MySQL', use: 'Querying tables and databases', icon: 'mysql' },
  { name: 'Python', use: 'Analysis and repeatable workflows', icon: 'python' },
  { name: 'Power BI', use: 'Interactive dashboards and reporting', icon: 'powerbi' },
  { name: 'Tableau', use: 'Visual analysis and presentation', icon: 'tableau' },
  { name: 'Statistics', use: 'Interpreting variation and results', icon: 'statistics' },
  { name: 'Generative AI', use: 'Assisting analysis, with review', icon: 'ai' },
  { name: 'Numerous', use: 'AI spreadsheet automation for formulas and categorization', icon: 'numerous' },
  { name: 'Julius AI', use: 'Conversational data analysis and automated chart generation', icon: 'julius' },
  { name: 'Quadratic', use: 'Code-powered spreadsheet integrating Python and SQL', icon: 'quadratic' },
  { name: 'Claude (Anthropic)', use: 'Deep reasoning for dataset synthesis and code review', icon: 'claude' },
  { name: 'ChatGPT (OpenAI)', use: 'Advanced data analysis and automated Python scripting', icon: 'chatgpt' },
  { name: 'ThoughtSpot', use: 'Search and AI-driven business intelligence liveboards', icon: 'thoughtspot' },
]

export const projects = [
  {
    category: 'Sales Analysis',
    title: 'Sales Performance Review',
    build: 'Clean sales records, compare regions or products, and write a structured performance summary.',
    tools: ['Excel', 'SQL'],
    image: '/projects/sales-analysis.svg',
    icon: 'sales',
  },
  {
    category: 'Sales Dashboard',
    title: 'Interactive Sales Dashboard',
    build: 'Turn the same sales review into an interactive dashboard a manager can filter and explore.',
    tools: ['Power BI'],
    image: '/projects/sales-dashboard.svg',
    icon: 'dashboard',
  },
  {
    category: 'Market Analysis',
    title: 'Market & Campaign Review',
    build: 'Compare channels and segments to explain which pattern is worth a closer look.',
    tools: ['SQL', 'Tableau'],
    image: '/projects/market-analysis.svg',
    icon: 'market',
  },
  {
    category: 'Business Analysis',
    title: 'Business Question Brief',
    build: 'Frame a business question, choose useful measures, and recommend a data-backed next step.',
    tools: ['Excel', 'Power BI'],
    image: '/projects/business-analysis.svg',
    icon: 'business',
  },
  {
    category: 'Visualization & Reporting',
    title: 'Reporting Pack',
    build: 'Choose charts that make the pattern obvious and present the analytical result clearly.',
    tools: ['Power BI', 'Tableau'],
    image: '/projects/visualization-reporting.svg',
    icon: 'viz',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-sales-dashboard',
    tabLabel: 'Sales Dashboard',
    category: 'Sales Dashboard Deliverable',
    title: 'Interactive Sales & Revenue Performance Dashboard',
    description: 'A multi-view operational dashboard tracking regional revenue streams, product category distributions, and monthly growth trends. Built with interactive slicers, cross-filtering, and automated metric rollups.',
    tools: ['Power BI', 'SQL', 'Excel'],
    highlights: [
      'Multi-table data aggregation and relational star-schema modeling',
      'Dynamic KPI cards, slicers, and regional filter controls',
      'Executive layout optimized for stakeholder business review',
    ],
    image: '/programs/data-analytics.jpg',
  },
  {
    id: 'showcase-market-analysis',
    tabLabel: 'Market & SQL Analysis',
    category: 'Market Analysis Deliverable',
    title: 'SQL Multi-Source Customer & Channel Review',
    description: 'Advanced SQL queries across multi-table transactional schemas to analyze cohort retention, purchase frequency, and acquisition channel efficiency. Query outputs are integrated with Tableau for visual exploratory analysis.',
    tools: ['SQL / MySQL', 'Tableau', 'Excel'],
    highlights: [
      'Complex SQL joins, aggregations, and window functions',
      'Channel conversion and engagement trend discovery',
      'Visualizing multi-metric query outputs for team discussion',
    ],
    image: '/programs/ms-data-analysis.jpg',
  },
  {
    id: 'showcase-reporting-pack',
    tabLabel: 'Reporting & Strategy Brief',
    category: 'Visualization & Reporting Deliverable',
    title: 'Executive Visual Reporting & Business Brief Pack',
    description: 'A cohesive visual reporting suite that translates raw dataset patterns into clean comparative charts, variance views, and structured decision memos for executive leadership.',
    tools: ['Tableau', 'Power BI', 'Excel'],
    highlights: [
      'Selecting chart formats that make variance and performance obvious',
      'Standardized visual hierarchy for executive decision packs',
      'Translating data findings into actionable business recommendations',
    ],
    image: '/programs/excel-projects.jpg',
  },
]

export const careerJourney = [
  {
    stage: '01',
    title: 'Enrollment',
    tag: 'Cohort Registration',
    icon: 'enrollment',
  },
  {
    stage: '02',
    title: 'Induction',
    tag: 'Tool Orientation',
    icon: 'induction',
  },
  {
    stage: '03',
    title: 'Program Starts',
    tag: 'Classes Begin',
    icon: 'start',
  },
  {
    stage: '04',
    title: 'Projects',
    tag: 'Applied Dashboards',
    icon: 'projects',
  },
  {
    stage: '05',
    title: 'Meet Guest Mentors',
    tag: 'Industry AMA',
    icon: 'mentors',
  },
  {
    stage: '06',
    title: 'Attend Certifications',
    tag: 'Partner Credentials',
    icon: 'certifications',
  },
  {
    stage: '07',
    title: 'Course Completion',
    tag: 'Graduation Signoff',
    icon: 'completion',
  },
  {
    stage: '08',
    title: 'Interview Preparation',
    tag: 'Resume & Mocks',
    icon: 'interviewPrep',
  },
  {
    stage: '09',
    title: 'Attend Interviews',
    tag: 'Hiring Drives',
    icon: 'interviews',
  },
]

export const careerBranches = {
  selected: {
    condition: 'If Selected',
    outcome: 'Congratulations',
  },
  notSelected: {
    condition: 'If Not Selected',
    steps: [
      'Take feedback from companies and prepare for future interviews',
      'Keep attending interviews until selected',
    ],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerRoles = [
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    text: 'Clean data, find patterns and explain what changed.',
    icon: 'barChart',
    salary: {
      min: 4.0,
      max: 18.0,
      displayRange: '₹4.0L – ₹18.0L',
      entryRange: '₹4.0L – ₹5.5L',
      startingThreshold: '₹4.0 LPA',
      topPotential: '₹18.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Entry Level',
        min: 4.0,
        max: 5.5,
        displayRange: '₹4.0 – ₹5.5 LPA',
        focus: 'Foundations & Data Cleaning',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'Associate Analyst',
        min: 5.5,
        max: 8.5,
        displayRange: '₹5.5 – ₹8.5 LPA',
        focus: 'BI Dashboards & SQL Reporting',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Mid-Level Analyst',
        min: 8.5,
        max: 12.5,
        displayRange: '₹8.5 – ₹12.5 LPA',
        focus: 'Advanced Analysis & Strategy',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'Senior / Lead Analyst',
        min: 12.5,
        max: 18.0,
        displayRange: '₹12.5 – ₹18.0 LPA',
        focus: 'Lead Insights & Architecture',
      },
    ],
    skills: ['SQL', 'Excel', 'Power BI', 'Python'],
    progression: ['Junior Analyst', 'Data Analyst', 'Senior Data Analyst'],
  },
  {
    id: 'business-analyst',
    title: 'Business Analyst',
    text: 'Turn a business question into measures and a clear recommendation.',
    icon: 'trendingUp',
    salary: {
      min: 4.5,
      max: 21.0,
      displayRange: '₹4.5L – ₹21.0L',
      entryRange: '₹4.5L – ₹6.0L',
      startingThreshold: '₹4.5 LPA',
      topPotential: '₹21.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Entry Level',
        min: 4.5,
        max: 6.0,
        displayRange: '₹4.5 – ₹6.0 LPA',
        focus: 'Business Metrics & Requirements',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'Associate BA',
        min: 6.0,
        max: 9.5,
        displayRange: '₹6.0 – ₹9.5 LPA',
        focus: 'KPI Frameworks & Stakeholder Dashboards',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Mid-Level BA',
        min: 9.5,
        max: 14.5,
        displayRange: '₹9.5 – ₹14.5 LPA',
        focus: 'Process Optimization & Business Modeling',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'Senior / Principal BA',
        min: 14.5,
        max: 21.0,
        displayRange: '₹14.5 – ₹21.0 LPA',
        focus: 'Strategic Consulting & Transformation',
      },
    ],
    skills: ['Business Metrics', 'SQL', 'Power BI', 'Briefs'],
    progression: ['Associate Analyst', 'Business Analyst', 'Senior Business Analyst'],
  },
  {
    id: 'reporting-analyst',
    title: 'Reporting Analyst',
    text: 'Build reports and dashboards people can use regularly.',
    icon: 'layout',
    salary: {
      min: 3.8,
      max: 15.5,
      displayRange: '₹3.8L – ₹15.5L',
      entryRange: '₹3.8L – ₹5.0L',
      startingThreshold: '₹3.8 LPA',
      topPotential: '₹15.5 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Entry Level',
        min: 3.8,
        max: 5.0,
        displayRange: '₹3.8 – ₹5.0 LPA',
        focus: 'Scheduled Reports & Slicers',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'BI / Reporting Specialist',
        min: 5.0,
        max: 7.5,
        displayRange: '₹5.0 – ₹7.5 LPA',
        focus: 'Automated Pipelines & Data Models',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Senior Reporting Analyst',
        min: 7.5,
        max: 11.0,
        displayRange: '₹7.5 – ₹11.0 LPA',
        focus: 'Enterprise BI Governance & Modeling',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'BI Architect / Lead',
        min: 11.0,
        max: 15.5,
        displayRange: '₹11.0 – ₹15.5 LPA',
        focus: 'Data Warehousing & BI Architecture',
      },
    ],
    skills: ['Power BI', 'Tableau', 'Excel', 'SQL'],
    progression: ['Reporting Analyst', 'BI Developer', 'BI Architect'],
  },
  {
    id: 'operations-analyst',
    title: 'Operations Analyst',
    text: 'Track process or operations data and highlight what needs attention.',
    icon: 'sliders',
    salary: {
      min: 4.0,
      max: 16.5,
      displayRange: '₹4.0L – ₹16.5L',
      entryRange: '₹4.0L – ₹5.2L',
      startingThreshold: '₹4.0 LPA',
      topPotential: '₹16.5 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Entry Level',
        min: 4.0,
        max: 5.2,
        displayRange: '₹4.0 – ₹5.2 LPA',
        focus: 'SLA Tracking & Daily Process Metrics',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'Operations Specialist',
        min: 5.2,
        max: 8.0,
        displayRange: '₹5.2 – ₹8.0 LPA',
        focus: 'Bottleneck Analysis & Operational BI',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Senior Operations Analyst',
        min: 8.0,
        max: 12.0,
        displayRange: '₹8.0 – ₹12.0 LPA',
        focus: 'Workflow Optimization & Capacity Planning',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'Operations Analytics Lead',
        min: 12.0,
        max: 16.5,
        displayRange: '₹12.0 – ₹16.5 LPA',
        focus: 'Global Supply & Operations Strategy',
      },
    ],
    skills: ['Process Metrics', 'Excel', 'SQL', 'SLA Tracking'],
    progression: ['Operations Analyst', 'Process Lead', 'Operations Manager'],
  },
  {
    id: 'marketing-analyst',
    title: 'Marketing Analyst',
    text: 'Compare campaigns or channels and summarize the result.',
    icon: 'target',
    salary: {
      min: 3.8,
      max: 17.0,
      displayRange: '₹3.8L – ₹17.0L',
      entryRange: '₹3.8L – ₹5.2L',
      startingThreshold: '₹3.8 LPA',
      topPotential: '₹17.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Entry Level',
        min: 3.8,
        max: 5.2,
        displayRange: '₹3.8 – ₹5.2 LPA',
        focus: 'Campaign Tracking & Channel Conversion',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'Growth / Marketing Analyst',
        min: 5.2,
        max: 8.0,
        displayRange: '₹5.2 – ₹8.0 LPA',
        focus: 'Cohort Retention & Attribution Modeling',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Senior Marketing Analyst',
        min: 8.0,
        max: 12.5,
        displayRange: '₹8.0 – ₹12.5 LPA',
        focus: 'LTV/CAC Optimization & Experimentation',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'Lead Growth Strategist',
        min: 12.5,
        max: 17.0,
        displayRange: '₹12.5 – ₹17.0 LPA',
        focus: 'Multi-Channel Strategy & Marketing Science',
      },
    ],
    skills: ['Campaign Analytics', 'Tableau', 'SQL', 'Funnels'],
    progression: ['Campaign Analyst', 'Marketing Analyst', 'Growth Strategist'],
  },
  {
    id: 'junior-data-analyst',
    title: 'Junior Data Analyst',
    text: 'A starting role for graduates and career switchers building a first portfolio.',
    icon: 'graduationCap',
    salary: {
      min: 3.5,
      max: 15.0,
      displayRange: '₹3.5L – ₹15.0L',
      entryRange: '₹3.5L – ₹4.8L',
      startingThreshold: '₹3.5 LPA',
      topPotential: '₹15.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      {
        range: '0–1 Years Experience',
        shortRange: '0–1 Yrs',
        stage: 'Graduate / Trainee',
        min: 3.5,
        max: 4.8,
        displayRange: '₹3.5 – ₹4.8 LPA',
        focus: 'Data Hygiene, Excel & SQL Queries',
      },
      {
        range: '1–3 Years Experience',
        shortRange: '1–3 Yrs',
        stage: 'Junior Analyst',
        min: 4.8,
        max: 7.0,
        displayRange: '₹4.8 – ₹7.0 LPA',
        focus: 'Automated Reports & Dashboard Design',
      },
      {
        range: '3–5 Years Experience',
        shortRange: '3–5 Yrs',
        stage: 'Core Data Analyst',
        min: 7.0,
        max: 10.5,
        displayRange: '₹7.0 – ₹10.5 LPA',
        focus: 'Exploratory Analytics & Business Insights',
      },
      {
        range: '5–8 Years Experience',
        shortRange: '5–8 Yrs',
        stage: 'Senior Analytics Specialist',
        min: 10.5,
        max: 15.0,
        displayRange: '₹10.5 – ₹15.0 LPA',
        focus: 'Complex Data Pipelines & Mentorship',
      },
    ],
    skills: ['Data Cleaning', 'Spreadsheets', 'SQL Basics', 'Reporting'],
    progression: ['Data Trainee', 'Junior Analyst', 'Analyst'],
  },
]

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles, Salaries & Career Trends',
  subtitle:
    'Explore career opportunities, popular roles, salary ranges, and how your career can grow with experience.',
  disclaimer:
    'Salary figures are indicative market benchmarks and do not represent guaranteed compensation.',
}

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Gain hands-on industry exposure through curated internship opportunities. Apply your data analytics skills to real-world business challenges, collaborate with teams, and build practical experience that accelerates your career.',
  points: [
    'Hands-on industry exposure applying analytics to real-world datasets and business problems',
    'Build practical work experience to strengthen your professional portfolio and resume',
    'Earn a verified Internship Completion Certificate showcasing your practical project achievements',
  ],
  orgsNote: 'Our Partner Organizations',
  orgs: [
    { name: 'LeapFront' },
    { name: 'Uptrix', logo: '/Uptrix_logo_trans.png' },
    { name: 'GSSPEC' },
    { name: 'VrindaSoft' },
    { name: 'TechAspiron' },
  ],
}

export const mentors = {
  title: 'Mentors',
  subtitle: 'Mentor profiles will be published here. We do not list names or experience until they are confirmed.',
}

export const cohort = {
  title: 'Upcoming Data Analytics Cohort',
  subtitle: 'Confirmed dates are shared with enrolled learners. Placeholders are shown until the next batch is announced.',
  items: [
    { label: 'Next cohort', value: 'Starting date to be announced', detail: 'The next live batch date will appear here once it is confirmed.' },
    { label: 'Program induction', value: 'Schedule to be shared', detail: 'Orientation details are shared before the cohort begins.' },
    { label: 'Regular classes', value: 'Timings to be confirmed', detail: 'Live session timings are published with the cohort schedule.' },
  ],
}

export const testimonials = {
  title: 'Learner stories',
  subtitle: 'Video testimonials from Data Analytics learners will appear here when they are available.',
  writtenTitle: 'What Our Learners Say',
  writtenSubtitle: 'Verified feedback from Data Analytics cohort learners.',
  items: [
    {
      id: 'testimonial-1',
      name: 'Student Name',
      role: 'Career Switcher',
      rating: 5,
      text: 'Student testimonial will be added here once cohort reviews are published. Reviews will highlight course experience, hands-on datasets, and mentor guidance.',
    },
    {
      id: 'testimonial-2',
      name: 'Student Name',
      role: 'Working Professional',
      rating: 5,
      text: 'Student testimonial will be added here once cohort reviews are published. Reviews will highlight practical project work, skill development, and career readiness.',
    },
    {
      id: 'testimonial-3',
      name: 'Student Name',
      role: 'College Graduate',
      rating: 5,
      text: 'Student testimonial will be added here once cohort reviews are published. Reviews will highlight learning flexibility, structured curriculum, and portfolio support.',
    },
  ],
}

export const certificate = {
  title: 'Certificate of completion',
  when: 'Complete the program and receive an AlignGrad Certificate. Add it to your resume and LinkedIn alongside the projects that you have built to showcase your learning and practical skills.',
}

export const hiringCompanies = {
  eyebrow: 'HIRING LANDSCAPE',
  title: 'Companies That Hire Data Analytics Professionals',
  subtitle:
    'Leading enterprises, consultancies, and technology firms actively hiring for Data Analytics, Business Intelligence, and Reporting roles.',
  companies: [
    { name: 'Accenture', logo: '/companies/accenture.svg' },
    { name: 'Amazon', logo: '/companies/amazon.svg' },
    { name: 'Microsoft', logo: '/companies/microsoft.svg' },
    { name: 'Deloitte', logo: '/companies/deloitte.svg' },
    { name: 'EY', logo: '/companies/ey.svg' },
    { name: 'KPMG', logo: '/companies/kpmg.svg' },
    { name: 'TCS', logo: '/companies/tcs.svg' },
    { name: 'Infosys', logo: '/companies/infosys.svg' },
    { name: 'Capgemini', logo: '/companies/capgemini.svg' },
    { name: 'JPMorgan Chase', logo: '/companies/jpmorgan.svg' },
  ],
}

export const footerLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Internship', href: '#internship' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: 'mailto:hello@aligngrad.com' },
]
