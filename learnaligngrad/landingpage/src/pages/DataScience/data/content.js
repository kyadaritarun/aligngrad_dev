export const navLinks = [
  { label: 'Overview', href: '#overview' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'Projects', href: '#projects' },
  { label: 'Career', href: '#career' },
  { label: 'Options', href: '#pricing' },
  { label: 'FAQ', href: '#faq' },
]

export const hero = {
  category: 'Online Data Science Course',
  headline: 'Your Practical Start to Data Science',
  supporting:
    'Learn Data Science fundamentals with Python, Statistics, Exploratory Data Analysis, Machine Learning, and Model Deployment. Build practical projects. Designed for beginners, students and career switchers.',
  benefits: [
    'Hands-on machine learning projects and real-world datasets',
    'Learn Python, Pandas, NumPy, Scikit-learn and SQL',
    'Beginner-friendly learning with practical career preparation',
    'Develop job-relevant skills for Data Science roles.',
  ],
  toolsLine: 'Python · Pandas · NumPy · Scikit-learn · SQL · Jupyter',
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
    enrolled: '1,200+',
    placed: '720+',
  },
}

export const overview = {
  eyebrow: 'Why Data Science',
  title: 'Solve Complex Problems with Data & Predictive Models',
  body: 'Data Science enables organizations to discover hidden patterns, forecast future outcomes, and automate decision-making. Learn how to formulate business questions, explore data, engineer features, and train machine learning models that produce reliable predictions.',
  workflow: [
    { num: '01', title: 'Frame', text: 'Understand the business challenge and define key target metrics.', icon: 'collect' },
    { num: '02', title: 'Explore', text: 'Clean data, check distributions, and discover key correlations.', icon: 'clean' },
    { num: '03', title: 'Engineer', text: 'Transform raw data into meaningful predictive features.', icon: 'analyze' },
    { num: '04', title: 'Model', text: 'Train and evaluate supervised and unsupervised algorithms.', icon: 'visualize' },
    { num: '05', title: 'Deploy', text: 'Translate model predictions into usable business recommendations.', icon: 'decide' },
  ],
}

export const learnPath = [
  { title: 'Python for Data Science', text: 'Write clean, reusable Python code for data processing and analysis.', icon: 'python' },
  { title: 'Applied Statistics', text: 'Understand distributions, probability, and hypothesis testing.', icon: 'stats' },
  { title: 'Data Wrangling with Pandas', text: 'Clean, merge, filter, and reshape complex tabular datasets.', icon: 'pandas' },
  { title: 'Exploratory Data Analysis', text: 'Identify outliers, trends, and patterns using visual plots.', icon: 'eda' },
  { title: 'Supervised Learning', text: 'Build regression and classification models using Scikit-learn.', icon: 'scikit' },
  { title: 'Unsupervised Learning', text: 'Group customer segments and uncover hidden data structures.', icon: 'unsupervised' },
  { title: 'Model Evaluation & Tuning', text: 'Measure accuracy, avoid overfitting, and optimize parameters.', icon: 'evaluation' },
  { title: 'Machine Learning Capstone', text: 'Package and document an end-to-end data science project.', icon: 'capstone' },
]

export const featured = {
  eyebrow: hero.category,
  title: 'Data Science Course',
  body: hero.supporting,
  points: hero.benefits,
  tools: [
    { name: 'Python', icon: 'python' },
    { name: 'Pandas', icon: 'pandas' },
    { name: 'Scikit-learn', icon: 'scikit' },
    { name: 'SQL', icon: 'mysql' },
    { name: 'Jupyter', icon: 'jupyter' },
  ],
  facts: [
    { label: 'Duration', value: '5–6 months' },
    { label: 'Learning', value: '160+ hours' },
    { label: 'Certificate', value: 'On completion' },
    { label: 'Average Salary', value: '₹5–8 LPA' },
  ],
  salaryNote: 'Indicative entry-level average for beginners. Not a guaranteed salary or placement outcome.',
  projectLine: 'Customer churn · House price model · Demand forecasting · Recommender system · ML deployment',
}

export const tools = [
  { name: 'Python', use: 'Core programming and numerical computation', icon: 'python' },
  { name: 'Pandas', use: 'Data manipulation and tabular analysis', icon: 'pandas' },
  { name: 'NumPy', use: 'Fast vector operations and array processing', icon: 'numpy' },
  { name: 'Scikit-learn', use: 'Machine learning algorithms and evaluation', icon: 'scikit' },
  { name: 'SQL / MySQL', use: 'Extracting and joining database records', icon: 'mysql' },
  { name: 'Jupyter Notebooks', use: 'Interactive exploration and reproducible code', icon: 'jupyter' },
  { name: 'Matplotlib & Seaborn', use: 'Statistical charting and exploratory visual plots', icon: 'matplotlib' },
  { name: 'Streamlit', use: 'Building interactive machine learning web demos', icon: 'streamlit' },
]

export const projectsMeta = {
  eyebrow: 'STUDENT PROJECTS',
  title: 'Student Projects Showcase',
  subtitle:
    'Work on practical projects based on real-world business scenarios and showcase your skills with confidence.',
}

export const projects = [
  {
    category: 'Classification',
    title: 'Customer Churn Prediction Model',
    build: 'Train classification models to identify subscription customers at risk of leaving.',
    tools: ['Python', 'Scikit-learn', 'Pandas'],
    image: '/programs/data-analytics.jpg',
    icon: 'sales',
  },
  {
    category: 'Regression',
    title: 'Real Estate Price Valuation Model',
    build: 'Build a multi-variable regression model predicting property values based on features.',
    tools: ['Python', 'Pandas', 'Matplotlib'],
    image: '/programs/ms-data-analysis.jpg',
    icon: 'dashboard',
  },
  {
    category: 'Time Series',
    title: 'Retail Sales Demand Forecasting',
    build: 'Forecast next-quarter product inventory demand using past seasonal purchase cycles.',
    tools: ['Python', 'Statsmodels', 'SQL'],
    image: '/programs/excel-projects.jpg',
    icon: 'market',
  },
  {
    category: 'Unsupervised',
    title: 'Customer Segmentation & Clustering',
    build: 'Group customers into distinct purchasing personas using K-Means clustering.',
    tools: ['Scikit-learn', 'Seaborn', 'Pandas'],
    image: '/programs/deeplearning.jpg',
    icon: 'brief',
  },
  {
    category: 'Deployment',
    title: 'Interactive Machine Learning App',
    build: 'Package a trained predictive model into an accessible web dashboard with Streamlit.',
    tools: ['Streamlit', 'Python', 'Scikit-learn'],
    image: '/programs/ml-specialization.jpg',
    icon: 'pack',
  },
]

export const showcaseProjects = [
  {
    id: 'showcase-churn',
    tabLabel: 'Churn Prediction Model',
    category: 'Machine Learning Deliverable',
    title: 'End-to-End Customer Churn Prediction Pipeline',
    description: 'A complete classification workflow including missing value imputation, feature scaling, model training, cross-validation, and confusion matrix analysis to predict user retention.',
    tools: ['Python', 'Scikit-learn', 'Pandas'],
    highlights: [
      'Data preparation and categorical encoding pipelines',
      'Model comparison across Logistic Regression and Random Forest',
      'Precision, recall, and ROC-AUC performance evaluation',
    ],
    image: '/programs/data-analytics.jpg',
  },
  {
    id: 'showcase-valuation',
    tabLabel: 'House Price Valuation',
    category: 'Regression Deliverable',
    title: 'Predictive Property Price Valuation Suite',
    description: 'A regression model analyzing multi-source housing features to estimate market valuations with residual analysis and feature importance ranking.',
    tools: ['Python', 'Pandas', 'Matplotlib'],
    highlights: [
      'Multi-variable regression with regularization (Ridge/Lasso)',
      'Feature correlation heatmaps and outlier treatment',
      'Clear documentation of assumptions and error bounds',
    ],
    image: '/programs/ms-data-analysis.jpg',
  },
  {
    id: 'showcase-app',
    tabLabel: 'Deployed ML Web App',
    category: 'Application Deliverable',
    title: 'Streamlit Interactive Model Deployment',
    description: 'An interactive web app allowing stakeholders to input custom parameters and receive real-time predictive outputs with visual feature weights.',
    tools: ['Streamlit', 'Python', 'Scikit-learn'],
    highlights: [
      'Interactive form inputs for real-time model scoring',
      'Visual confidence intervals and prediction probability',
      'Clean interface suitable for non-technical team members',
    ],
    image: '/programs/ml-specialization.jpg',
  },
]

export const careerJourney = [
  { stage: '01', title: 'Enrollment', tag: 'Cohort Registration', icon: 'enrollment' },
  { stage: '02', title: 'Induction', tag: 'Python Orientation', icon: 'induction' },
  { stage: '03', title: 'Foundations', tag: 'Math & Stats', icon: 'start' },
  { stage: '04', title: 'Data Wrangling', tag: 'Pandas & SQL', icon: 'projects' },
  { stage: '05', title: 'Machine Learning', tag: 'Model Training', icon: 'mentors' },
  { stage: '06', title: 'Projects', tag: 'Applied Capstones', icon: 'certifications' },
  { stage: '07', title: 'Completion', tag: 'Portfolio Signoff', icon: 'completion' },
  { stage: '08', title: 'Interview Prep', tag: 'ML Case Studies', icon: 'interviewPrep' },
  { stage: '09', title: 'Hiring Drives', tag: 'Interviews', icon: 'interviews' },
]

export const careerBranches = {
  selected: { condition: 'If Selected', outcome: 'Congratulations' },
  notSelected: {
    condition: 'If Not Selected',
    steps: ['Review interview feedback and refine ML case studies', 'Continue interview rounds until selected'],
    loopText: 'Loops back to Attend Interviews until selected',
  },
}

export const careerOutcomesMeta = {
  eyebrow: 'Career outcomes',
  title: 'Roles & Career Paths in Data Science',
  subtitle: 'Explore the roles, daily responsibilities, and progression paths for practical Data Science practitioners.',
}

export const careerRoles = [
  {
    id: 'data-scientist',
    title: 'Data Scientist',
    text: 'Formulate hypotheses, build predictive models, and guide product decisions with data.',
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
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Entry Level', min: 5.0, max: 7.5, displayRange: '₹5.0 – ₹7.5 LPA', focus: 'Data exploration, feature preparation, and baseline models' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Associate Scientist', min: 7.5, max: 12.0, displayRange: '₹7.5 – ₹12.0 LPA', focus: 'Model tuning, statistical validation, and deployment pipelines' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Mid-Level Scientist', min: 12.0, max: 16.5, displayRange: '₹12.0 – ₹16.5 LPA', focus: 'Complex model architecture, business integration, and mentoring' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Senior / Lead', min: 16.5, max: 22.0, displayRange: '₹16.5 – ₹22.0 LPA', focus: 'Data strategy, advanced ML systems, and cross-functional leadership' },
    ],
    responsibilities: [
      'Translate open-ended business questions into structured data science tasks',
      'Clean, analyze, and build predictive machine learning models',
      'Communicate statistical insights clearly to non-technical stakeholders',
    ],
  },
  {
    id: 'ml-associate',
    title: 'Machine Learning Associate',
    text: 'Implement, evaluate, and fine-tune algorithms on production datasets.',
    icon: 'trendingUp',
    salary: {
      min: 4.8,
      max: 19.0,
      displayRange: '₹4.8L – ₹19.0L',
      entryRange: '₹4.8L – ₹7.0L',
      startingThreshold: '₹4.8 LPA',
      topPotential: '₹19.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Junior Associate', min: 4.8, max: 7.0, displayRange: '₹4.8 – ₹7.0 LPA', focus: 'Model experimentation and data pipeline validation' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'ML Engineer', min: 7.0, max: 11.5, displayRange: '₹7.0 – ₹11.5 LPA', focus: 'Feature engineering and model deployment' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Senior ML Engineer', min: 11.5, max: 15.0, displayRange: '₹11.5 – ₹15.0 LPA', focus: 'Model monitoring, scaling, and pipeline automation' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Lead ML Engineer', min: 15.0, max: 19.0, displayRange: '₹15.0 – ₹19.0 LPA', focus: 'Enterprise architecture and ML infrastructure' },
    ],
    responsibilities: [
      'Prepare and validate training and test datasets',
      'Evaluate model performance metrics and prevent data leakage',
      'Package models for production inference and monitoring',
    ],
  },
  {
    id: 'data-science-analyst',
    title: 'Data Science Analyst',
    text: 'Bridge business analytics and predictive statistical models.',
    icon: 'layout',
    salary: {
      min: 4.5,
      max: 16.0,
      displayRange: '₹4.5L – ₹16.0L',
      entryRange: '₹4.5L – ₹6.5L',
      startingThreshold: '₹4.5 LPA',
      topPotential: '₹16.0 LPA',
      experienceLevel: '0–8 Years Progression',
    },
    experienceTiers: [
      { range: '0–1 Years Experience', shortRange: '0–1 Yrs', stage: 'Analyst', min: 4.5, max: 6.5, displayRange: '₹4.5 – ₹6.5 LPA', focus: 'Exploratory data analysis and trend summaries' },
      { range: '1–3 Years Experience', shortRange: '1–3 Yrs', stage: 'Senior Analyst', min: 6.5, max: 10.0, displayRange: '₹6.5 – ₹10.0 LPA', focus: 'Predictive modeling and stakeholder reporting' },
      { range: '3–5 Years Experience', shortRange: '3–5 Yrs', stage: 'Lead Analyst', min: 10.0, max: 13.5, displayRange: '₹10.0 – ₹13.5 LPA', focus: 'Translating model outputs into business strategy' },
      { range: '5–8+ Years Experience', shortRange: '5–8+ Yrs', stage: 'Principal Analyst', min: 13.5, max: 16.0, displayRange: '₹13.5 – ₹16.0 LPA', focus: 'Cross-functional data roadmaps and decision frameworks' },
    ],
    responsibilities: [
      'Extract data from SQL warehouses for exploratory modeling',
      'Build statistical summaries to support operational decisions',
      'Create reports connecting data findings with business value',
    ],
  },
]

export const internship = {
  title: 'Our Internship Opportunities',
  body: 'Learners who meet project standards receive an internship opportunity with partner organizations to apply Data Science skills to real datasets.',
  points: [
    'Work with real datasets and model pipelines',
    'Experience team collaboration and code reviews',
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
  subtitle: 'Learn from data science professionals who build and deploy models in industry.',
}

export const certificate = {
  title: 'AlignGrad Certificate of Completion',
  when: 'Awarded upon successfully completing the curriculum modules, hands-on assignments, and capstone project.',
  use: 'Add your credential to LinkedIn and your resume to verify your practical Data Science skills.',
}

export const cohort = {
  title: 'Next Data Science Cohort',
  subtitle: 'Join an upcoming cohort with structured milestones and community support.',
  items: [
    { label: 'Upcoming Cohort', value: 'Dates Announced Soon', detail: 'Rolling admissions for upcoming batch' },
    { label: 'Program Mode', value: 'Online & Self-Paced', detail: 'Flexible schedules for students and professionals' },
    { label: 'Seats per Batch', value: 'Limited Seats', detail: 'Ensures dedicated mentor feedback' },
  ],
}

export const testimonials = {
  title: 'Learner Experiences',
  subtitle: 'Hear from students who built practical skills through AlignGrad programs.',
  items: [
    { id: 1, name: 'Siddharth K.', role: 'Data Science Learner', rating: 5, text: 'The step-by-step progression from Python basics to machine learning models helped me build confidence. The project portfolio was key for my job applications.' },
    { id: 2, name: 'Megha P.', role: 'Career Switcher', rating: 5, text: 'Clear explanations without overwhelming math jargon. The hands-on practice with Pandas and Scikit-learn made complex concepts simple to grasp.' },
    { id: 3, name: 'Aditya V.', role: 'Student', rating: 5, text: 'Building the customer churn and real estate projects gave me real work I could demonstrate in interviews.' },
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
