// Initial course & 3-plan catalog matching learnaligngrad/landingpage/src/pages/*/data/pricing.js.
// Seeded once when tables are empty; admin edits in PostgreSQL remain authoritative afterwards.
const CATALOG_SEED = [
  {
    slug: 'data-analytics',
    name: 'Data Analytics',
    status: 'open',
    tagline: 'Excel, SQL, Power BI, and data storytelling.',
    sortOrder: 1,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full Data Analytics course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'Excel, SQL, Python, Power BI and Tableau',
          'Statistics, storytelling and Generative AI support',
          'Core practical projects',
          'Course resources',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The same Data Analytics course, with live interactive mentor-led sessions.',
        features: [
          'Full course access',
          'Excel, SQL, Python, Power BI and Tableau',
          'Statistics, storytelling and Generative AI support',
          'Core practical projects',
          'Course resources',
          'Certificate of completion',
          'Live interactive sessions'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'Excel, SQL, Python, Power BI and Tableau',
          'Statistics, storytelling and Generative AI support',
          'Core practical projects',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  },
  {
    slug: 'data-science',
    name: 'Data Science',
    status: 'upcoming',
    tagline: 'Python, statistics, and applied machine learning.',
    sortOrder: 2,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full Data Science course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'Python, Pandas, NumPy, Scikit-learn, SQL',
          'Machine learning algorithms & capstone project',
          'Core practical projects & assignments',
          'Course resources & code notebooks',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The complete Data Science course, with live interactive mentor-led sessions.',
        features: [
          'Full course access',
          'Python, Pandas, NumPy, Scikit-learn, SQL',
          'Machine learning algorithms & capstone project',
          'Core practical projects & assignments',
          'Course resources & code notebooks',
          'Certificate of completion',
          'Live interactive mentor sessions'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'Python, Pandas, NumPy, Scikit-learn, SQL',
          'Machine learning algorithms & capstone project',
          'Core practical projects & assignments',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  },
  {
    slug: 'devops',
    name: 'DevOps',
    status: 'upcoming',
    tagline: 'Cloud, CI/CD, and reliable delivery.',
    sortOrder: 3,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full DevOps course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'Linux, Docker, Kubernetes, CI/CD, AWS, Terraform',
          'Production labs & capstone rollout project',
          'Core practical projects & configurations',
          'Course scripts & architecture templates',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The complete DevOps course, with live interactive mentor-led cloud labs.',
        features: [
          'Full course access',
          'Linux, Docker, Kubernetes, CI/CD, AWS, Terraform',
          'Production labs & capstone rollout project',
          'Core practical projects & configurations',
          'Course scripts & architecture templates',
          'Certificate of completion',
          'Live interactive mentor sessions'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'Linux, Docker, Kubernetes, CI/CD, AWS, Terraform',
          'Production labs & capstone rollout project',
          'Core practical projects & configurations',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  },
  {
    slug: 'ai-python-engineer',
    name: 'AI Python Engineer',
    status: 'upcoming',
    tagline: 'Python engineering for real AI applications.',
    sortOrder: 4,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full AI Python Engineer course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'Python, FastAPI, OpenAI API, LangChain, Vector DBs',
          'Full-stack AI apps & capstone projects',
          'Core practical projects & code repositories',
          'Course resources & architectural templates',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The complete AI Python course, with live interactive mentor-led coding sessions.',
        features: [
          'Full course access',
          'Python, FastAPI, OpenAI API, LangChain, Vector DBs',
          'Full-stack AI apps & capstone projects',
          'Core practical projects & code repositories',
          'Course resources & architectural templates',
          'Certificate of completion',
          'Live interactive mentor coding sessions'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'Python, FastAPI, OpenAI API, LangChain, Vector DBs',
          'Full-stack AI apps & capstone projects',
          'Core practical projects & code repositories',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  },
  {
    slug: 'agentic-ai',
    name: 'Agentic AI',
    status: 'upcoming',
    tagline: 'Design and orchestrate useful AI agents.',
    sortOrder: 5,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full Agentic AI course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'LangGraph, CrewAI, OpenAI/Anthropic APIs, RAG',
          'Autonomous agent systems & capstone project',
          'Core practical projects & architecture code',
          'Course templates & agentic design patterns',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The complete Agentic AI course, with live interactive mentor-led system labs.',
        features: [
          'Full course access',
          'LangGraph, CrewAI, OpenAI/Anthropic APIs, RAG',
          'Autonomous agent systems & capstone project',
          'Core practical projects & architecture code',
          'Course templates & agentic design patterns',
          'Certificate of completion',
          'Live interactive mentor lab sessions'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'LangGraph, CrewAI, OpenAI/Anthropic APIs, RAG',
          'Autonomous agent systems & capstone project',
          'Core practical projects & architecture code',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  },
  {
    slug: 'digital-marketing',
    name: 'Digital Marketing',
    status: 'upcoming',
    tagline: 'Campaigns, analytics, and growth fundamentals.',
    sortOrder: 6,
    plans: [
      {
        planKey: 'elearning',
        name: 'E-Learning',
        priceInr: 9999,
        currency: '₹',
        ctaLabel: 'Enroll Now in E-Learning',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'The full Digital Marketing course, tools, projects and certificate — at your own pace.',
        features: [
          'Full course access',
          'Google Ads, GA4, Meta Ads, SEO, Canva, Mailchimp',
          'Live campaign audits & capstone project',
          'Core practical projects & ad swipe files',
          'Course templates & growth playbooks',
          'Certificate of completion',
          'Self-paced online learning'
        ]
      },
      {
        planKey: 'live',
        name: 'Live Sessions',
        priceInr: 19999,
        currency: '₹',
        ctaLabel: 'Enquire in Live Sessions',
        featured: true,
        badge: 'Most Preferred',
        checkoutMode: 'RAZORPAY',
        description: 'The complete Digital Marketing course, with live interactive mentor-led campaign labs.',
        features: [
          'Full course access',
          'Google Ads, GA4, Meta Ads, SEO, Canva, Mailchimp',
          'Live campaign audits & capstone project',
          'Core practical projects & ad swipe files',
          'Course templates & growth playbooks',
          'Certificate of completion',
          'Live interactive mentor campaign labs'
        ]
      },
      {
        planKey: 'campus',
        name: 'Campus Immersion Program',
        priceInr: 49999,
        currency: '₹',
        ctaLabel: 'Enquire in Campus Immersion',
        featured: false,
        badge: null,
        checkoutMode: 'RAZORPAY',
        description: 'In-person classroom learning on campus with dedicated placement support.',
        features: [
          'Full course access',
          'Google Ads, GA4, Meta Ads, SEO, Canva, Mailchimp',
          'Live campaign audits & capstone project',
          'Core practical projects & ad swipe files',
          'In-person classroom learning on campus',
          'Dedicated placement support & interviews',
          'Certificate of completion'
        ]
      }
    ]
  }
];

module.exports = { CATALOG_SEED };
