export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online Digital Marketing Course',
  headline: 'Drive Real Growth with Modern Digital Marketing',
  supporting:
    'Learn practical digital marketing skills covering SEO, Google Ads, Meta advertising, content marketing, email automation, and web analytics. Build live campaign strategies. Designed for beginners, career switchers, and entrepreneurs.',
  benefits: [
    'Hands-on live ad campaigns and real-world marketing projects',
    'Master Google Ads, GA4, Meta Ads Manager, SEO, and Canva',
    'Beginner-friendly learning with practical career preparation',
  ],
  toolsLine: 'Google Ads · Google Analytics 4 · Meta Ads · Search Console · Canva · Mailchimp',
  facts: [
    { label: 'Level', value: 'Beginner friendly' },
    { label: 'Format', value: 'Online' },
    { label: 'Pace', value: 'Self-paced' },
    { label: 'Duration', value: '4–5 months' },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Projects', value: 'Practical project work' },
    { label: 'Certificate', value: 'On completion' },
  ],
  stats: {
    enrolled: '1,400+',
    placed: '820+',
  },
}

export const overview = {
  eyebrow: 'Why Digital Marketing',
  title: 'Acquire Customers, Build Brands & Maximize ROI',
  body: 'Digital Marketing connects businesses with target audiences across search engines, social platforms, and digital channels. Learn how to conduct market research, launch profitable paid advertising campaigns, rank organically on Google, and analyze conversion metrics to continuously improve return on investment.',
  workflow: [
    { num: '01', title: 'Research', text: 'Identify target audience personas, search intent, and competitors.', icon: 'collect' },
    { num: '02', title: 'Optimize', text: 'Structure website content and metadata for top search engine rankings.', icon: 'clean' },
    { num: '03', title: 'Acquire', text: 'Launch targeted Google and Meta paid ad campaigns with budget control.', icon: 'analyze' },
    { num: '04', title: 'Engage', text: 'Nurture leads and build brand trust through email and social content.', icon: 'visualize' },
    { num: '05', title: 'Measure', text: 'Track conversions and ROI using Google Analytics 4 to scale growth.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Marketing Fundamentals & Personas', text: 'Understanding customer journeys, value propositions, and positioning.', icon: 'marketing' },
  { title: 'Search Engine Optimization (SEO)', text: 'Keyword research, on-page optimization, technical SEO, and link building.', icon: 'seo' },
  { title: 'Search Engine Marketing (Google Ads)', text: 'Search campaigns, keyword bidding, quality score, and ad copywriting.', icon: 'ads' },
  { title: 'Social Media & Meta Advertising', text: 'Audience targeting, creative testing, lead ads, and retargeting funnels.', icon: 'meta' },
  { title: 'Content Strategy & Copywriting', text: 'Crafting high-converting headlines, blog content, and landing page copy.', icon: 'content' },
  { title: 'Email Marketing & Lead Nurturing', text: 'List segmentation, automated drip sequences, and newsletter strategy.', icon: 'email' },
  { title: 'Web Analytics with GA4', text: 'Event tracking, conversion goals, user pathing, and attribution models.', icon: 'ga4' },
  { title: 'Integrated Growth Capstone', text: 'Plan and execute a comprehensive multi-channel digital growth campaign.', icon: 'growth' },
]

export const featured = {
  eyebrow: hero.category,
  title: 'Digital Marketing & Growth Course',
  body: hero.supporting,
  points: hero.benefits,
  tools: [
    { name: 'Google Ads', icon: 'powerbi' },
    { name: 'Google Analytics 4', icon: 'tableau' },
    { name: 'Meta Ads', icon: 'mysql' },
    { name: 'Canva', icon: 'excel' },
    { name: 'Mailchimp', icon: 'python' },
  ],
  facts: [
    { label: 'Duration', value: '4–5 months' },
    { label: 'Learning', value: '140+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹4–7 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for beginners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Complete SEO Audit · Google Search Ads · Meta Funnel · Content Strategy · GA4 Dashboard',
}

export const tools = [
  { name: 'Google Ads', use: 'Paid search, display networks and keyword bidding', icon: 'powerbi' },
  { name: 'Google Analytics 4', use: 'Web traffic tracking, conversion events and user attribution', icon: 'tableau' },
  { name: 'Meta Ads Manager', use: 'Facebook and Instagram audience targeting and creative testing', icon: 'mysql' },
  { name: 'Google Search Console', use: 'Monitoring search indexing, click-through rates and keywords', icon: 'statistics' },
  { name: 'Canva Pro', use: 'Designing marketing creatives, banner ads and social visuals', icon: 'excel' },
  { name: 'Mailchimp / Brevo', use: 'Email marketing automation, drip flows and newsletters', icon: 'python' },
  { name: 'Semrush / Ubersuggest', use: 'Keyword discovery, competitor research and backlinks audit', icon: 'ai' },
  { name: 'Looker Studio', use: 'Building executive client reporting dashboards and visual KPIs', icon: 'powerbi' },
]

export const projects = [
  {
    category: 'Search Optimization',
    title: 'Complete Website SEO Audit & Ranking Strategy',
    build: 'Perform keyword research, optimize on-page metadata, fix technical crawl errors, and plan a content calendar.',
    tools: ['Search Console', 'Semrush', 'Google Sheets'],
    image: '/programs/digital-marketing.jpg',
    icon: 'sales',
  },
  {
    category: 'Paid Search',
    title: 'High-Converting Google Search Ad Campaign',
    build: 'Structure an end-to-end Google Ads campaign with negative keywords, ad extensions, and conversion tracking.',
    tools: ['Google Ads', 'GA4', 'Tag Manager'],
    image: '/programs/dm-hero.jpg',
    icon: 'dashboard',
  },
  {
    category: 'Paid Social',
    title: 'Meta Ads Multi-Stage Lead Generation Funnel',
    build: 'Build top-of-funnel awareness, middle-of-funnel consideration, and retargeting ads with custom lookalikes.',
    tools: ['Meta Ads Manager', 'Canva', 'Pixel'],
    image: '/programs/data-analytics.jpg',
    icon: 'market',
  },
  {
    category: 'Content Marketing',
    title: 'Brand Content & Copywriting Strategy Playbook',
    build: 'Write persuasive landing page copy, value-driven blog posts, and multi-step automated email welcome series.',
    tools: ['Mailchimp', 'Canva', 'Notion'],
    image: '/programs/excel-projects.jpg',
    icon: 'brief',
  },
  {
    category: 'Analytics',
    title: 'Executive Marketing ROI & Analytics Dashboard',
    build: 'Integrate Google Ads, Meta Ads, and web data into an automated Looker Studio visual dashboard.',
    tools: ['Google Analytics 4', 'Looker Studio', 'Google Sheets'],
    image: '/programs/ms-data-analysis.jpg',
    icon: 'pack',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-seo',
    tabLabel: 'SEO Audit Deliverable',
    category: 'Search Deliverable',
    title: 'Comprehensive Technical & Content SEO Strategy',
    description: 'An actionable organic growth deliverable identifying high-intent commercial keywords, technical crawl bottlenecks, content gap opportunities, and on-page optimization templates.',
    tools: ['Search Console', 'Semrush', 'Screaming Frog'],
    highlights: [
      'Keyword mapping by buyer search intent and difficulty',
      'Core Web Vitals and technical meta-tag recommendations',
      'Structured 6-month organic content roadmap',
    ],
    image: '/programs/digital-marketing.jpg',
  },
  {
    id: 'showcase-ads',
    tabLabel: 'Google Ads Campaign',
    category: 'PPC Deliverable',
    title: 'High-ROI Search Campaign Architecture',
    description: 'A structured Google Search campaign blueprint with tightly themed ad groups, responsive search ads, negative keyword lists, and value-based bidding rules.',
    tools: ['Google Ads', 'Tag Manager', 'GA4'],
    highlights: [
      'Single-theme ad group structure for maximum quality score',
      'A/B tested responsive search ad copy with dynamic keywords',
      'End-to-end conversion tracking for leads and purchases',
    ],
    image: '/programs/dm-hero.jpg',
  },
  {
    id: 'showcase-dashboard',
    tabLabel: 'Marketing Dashboard',
    category: 'Analytics Deliverable',
    title: 'Automated Multi-Channel Performance Dashboard',
    description: 'An executive Looker Studio dashboard consolidating Google Ads, Meta Ads, and GA4 data to provide real-time visibility into customer acquisition cost and return on ad spend.',
    tools: ['Looker Studio', 'GA4', 'Google Ads'],
    highlights: [
      'Cost-per-acquisition (CPA) and ROAS trend comparisons',
      'Attribution model breakdown across channels',
      'Client-ready executive summary layout with date filters',
    ],
    image: '/programs/ms-data-analysis.jpg',
  },
]

export const careerJourney = [
  { stage: '01', title: 'Enrollment', tag: 'Cohort Registration', icon: 'enrollment' },
  { stage: '02', title: 'Induction', tag: 'Tool Orientation', icon: 'induction' },
  { stage: '03', title: 'SEO Mastery', tag: 'Organic Rankings', icon: 'start' },
  { stage: '04', title: 'Google Ads', tag: 'Paid Search', icon: 'projects' },
  { stage: '05', title: 'Meta & Social', tag: 'Creative Ads', icon: 'mentors' },
  { stage: '06', title: 'Email & GA4', tag: 'Analytics & ROI', icon: 'certifications' },
  { stage: '07', title: 'Completion', tag: 'Portfolio Signoff', icon: 'completion' },
  { stage: '08', title: 'Interview Prep', tag: 'Campaign Pitch Mocks', icon: 'interviewPrep' },
  { stage: '09', title: 'Hiring Drives', tag: 'Interviews', icon: 'interviews' },
]

export const careerBranches = {
  selected: { condition: 'If Selected', outcome: 'Congratulations' },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['Review interview feedback and refine campaign portfolio decks', 'Continue interview rounds until selected'],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles & Career Paths in Digital Marketing',
  subtitle: 'Explore the roles, daily responsibilities, and progression paths for modern digital and growth marketers.',
}

export const careerRoles = [
  {
    id: 'digital-marketing-exec',
    title: 'Digital Marketing Executive',
    text: 'Manage multi-channel campaigns across search, social, email, and content.',
    icon: 'barChart',
    salary: {
      min: 4.0,
      max: 18.0,
      displayRange: '₹4.0L – ₹18.0L',
      entryRange: '₹4.0L – ₹6.0L',
      startingThreshold: '₹4.0 LPA',
      topPotential: '₹18.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Executive', min: 4.0, max: 6.0, displayRange: '₹4.0 – ₹6.0 LPA', focus: 'Campaign setup, creative scheduling, and daily reporting' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Senior Executive', min: 6.0, max: 9.5, displayRange: '₹6.0 – ₹9.5 LPA', focus: 'Budget allocation, A/B testing, and cross-channel campaigns' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Marketing Manager', min: 9.5, max: 14.0, displayRange: '₹9.5 – ₹14.0 LPA', focus: 'Acquisition strategy, team leadership, and ROI accountability' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Head of Marketing', min: 14.0, max: 18.0, displayRange: '₹14.0 – ₹18.0 LPA', focus: 'Brand growth roadmaps, budget leadership, and market expansion' },
    ],
    responsibilities: [
      'Plan and execute organic and paid marketing campaigns',
      'Monitor campaign metrics, CTR, conversion rates, and ROI',
      'Collaborate with designers and content creators on ad assets',
    ],
  },
  {
    id: 'performance-marketer',
    title: 'Performance Marketing Specialist',
    text: 'Scale paid acquisition on Google and Meta with a focus on CAC and ROAS.',
    icon: 'trendingUp',
    salary: {
      min: 4.5,
      max: 20.0,
      displayRange: '₹4.5L – ₹20.0L',
      entryRange: '₹4.5L – ₹7.0L',
      startingThreshold: '₹4.5 LPA',
      topPotential: '₹20.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Media Buyer', min: 4.5, max: 7.0, displayRange: '₹4.5 – ₹7.0 LPA', focus: 'Campaign building, bid adjustments, and creative variations' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Performance Specialist', min: 7.0, max: 11.5, displayRange: '₹7.0 – ₹11.5 LPA', focus: 'Funnel optimization, custom audiences, and conversion tracking' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Lead Media Buyer', min: 11.5, max: 16.0, displayRange: '₹11.5 – ₹16.0 LPA', focus: 'High-budget campaign scaling, incrementality, and creative strategy' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Director of Growth', min: 16.0, max: 20.0, displayRange: '₹16.0 – ₹20.0 LPA', focus: 'Paid acquisition strategy, omnichannel attribution, and growth leadership' },
    ],
    responsibilities: [
      'Manage advertising budgets across Google Ads and Meta Ads',
      'Optimize landing pages and ad creative to lower cost-per-lead',
      'Analyze attribution data and report return on ad spend to leadership',
    ],
  },
  {
    id: 'seo-specialist',
    title: 'SEO Specialist',
    text: 'Drive organic search traffic, keyword rankings, and technical site health.',
    icon: 'layout',
    salary: {
      min: 3.8,
      max: 16.0,
      displayRange: '₹3.8L – ₹16.0L',
      entryRange: '₹3.8L – ₹5.5L',
      startingThreshold: '₹3.8 LPA',
      topPotential: '₹16.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'SEO Associate', min: 3.8, max: 5.5, displayRange: '₹3.8 – ₹5.5 LPA', focus: 'On-page title/meta updates, keyword research, and blog optimization' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'SEO Specialist', min: 5.5, max: 9.0, displayRange: '₹5.5 – ₹9.0 LPA', focus: 'Technical site audits, backlink strategy, and search console analysis' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'SEO Manager', min: 9.0, max: 13.0, displayRange: '₹9.0 – ₹13.0 LPA', focus: 'Comprehensive organic growth strategy and content team management' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Lead SEO Strategist', min: 13.0, max: 16.0, displayRange: '₹13.0 – ₹16.0 LPA', focus: 'Enterprise international SEO, site migration, and brand organic authority' },
    ],
    responsibilities: [
      'Conduct keyword research and content gap analysis',
      'Audit website technical health, crawlability, and indexing',
      'Track search ranking positions, organic click-through rates, and traffic',
    ],
  },
]

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Learners who meet campaign standards receive an internship opportunity with partner organizations to plan and optimize real marketing assets.',
  points: [
    'Work on active SEO roadmaps, social campaigns, and ad accounts',
    'Experience real-world campaign budget management and analytics reporting',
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
  subtitle: 'Learn from digital marketing professionals and performance agency leads.',
}

export const certificate = {
  title: 'AlignGrad Certificate of Completion',
  when: 'Awarded upon successfully completing the curriculum modules, campaign deliverables, and capstone project.',
  use: 'Showcase your credential on LinkedIn and in your portfolio to verify your practical digital marketing capability.',
}

export const cohort = {
  title: 'Next Digital Marketing Cohort',
  subtitle: 'Join an upcoming cohort with structured milestones and community support.',
  items: [
    { label: 'Upcoming Cohort', value: 'Dates Announced Soon', detail: 'Rolling admissions for upcoming batch' },
    { label: 'Program Mode', value: 'Online & Self-Paced', detail: 'Flexible schedules for students and marketers' },
    { label: 'Seats per Batch', value: 'Limited Seats', detail: 'Ensures dedicated campaign review feedback' },
  ],
}

export const testimonials = {
  title: 'Learner Experiences',
  subtitle: 'Hear from students who built practical skills through AlignGrad programs.',
  items: [
    { id: 1, name: 'Pooja S.', role: 'Digital Marketing Executive', rating: 5, text: 'Setting up real Google Ads campaigns and tracking with GA4 gave me the exact confidence I needed to manage client accounts.' },
    { id: 2, name: 'Vikram D.', role: 'Career Switcher', rating: 5, text: 'The step-by-step breakdown of SEO audits and Meta ads was super clear. No confusing jargon, just actionable strategies.' },
    { id: 3, name: 'Ananya B.', role: 'Business Owner', rating: 5, text: 'I applied the content strategy and email automation directly to my own business and saw immediate improvements in conversions.' },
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
