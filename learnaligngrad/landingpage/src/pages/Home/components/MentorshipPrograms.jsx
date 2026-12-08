import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users,
  Code2,
  Sparkles,
  Star,
  Play,
  ArrowRight,
  Download,
  CalendarDays,
  BriefcaseBusiness,
  BarChart3,
  Megaphone,
  Database,
  Cloud,
  Bot,
  X,
  CheckCircle2,
  BookOpen,
  Video,
} from "lucide-react";

function Instagram({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Linkedin({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function Youtube({ size = 18, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <polygon points="10 15 15 12 10 9 10 15" fill="currentColor" stroke="none" />
    </svg>
  );
}

const categories = [
  {
    name: "Data Analytics",
    icon: BarChart3,
  },
  {
    name: "Data Science",
    icon: Database,
  },
  {
    name: "DevOps",
    icon: Cloud,
  },
  {
    name: "AI Python Engineer",
    icon: Code2,
  },
  {
    name: "Agentic AI",
    icon: Bot,
  },
  {
    name: "Digital Marketing",
    icon: Megaphone,
  },
];

const programsData = {
  "Data Analytics": {
    heroTitle: "Master",
    heroHighlight: "Data Analytics",
    heroSuffix: "with AI",
    heroSubtitle: "Turn raw data into business intelligence. Master SQL, Power BI, Python & Tableau.",
    mentorImage: "/mentors/m1.jpg",
    mentorAlt: "Data Analytics Mentor",
    metric1Val: "↑ 280%",
    metric1Label: "Salary Hike",
    metric2Val: "480K",
    metric2Label: "Learners Enrolled",
    rating: "4.9",
    reviews: "3.2K reviews",
    badge: "Most Popular",
    courseTitle: "AI-Powered Data Analytics Program",
    courseDesc: "Upskill with hands-on dashboarding, real business case studies, and advanced analytics. Learn live from top mentors, work on 18+ live projects, and get certified.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "Power BI & SQL Mastery", icon: "✨" },
      { text: "Real Business Datasets", icon: "📖" },
      { text: "Live 1-on-1 Mentorship", icon: "👥" },
    ],
    tools: [
      { name: "Power BI", color: "text-[#d97706]" },
      { name: "SQL", color: "text-[#0284c7]" },
      { name: "Python", color: "text-[#2563eb]" },
      { name: "Tableau", color: "text-[#ea580c]" },
      { name: "Excel", color: "text-[#16a34a]" },
    ],
    duration: "16 Weeks",
    projects: "18+",
    salary: "₹ 7.8 LPA",
    path: "/data-analytics",
  },
  "Data Science": {
    heroTitle: "Master",
    heroHighlight: "Data Science",
    heroSuffix: "with AI",
    heroSubtitle: "Build predictive models, neural networks & scalable ML pipelines for modern tech.",
    mentorImage: "/mentors/m2.jpg",
    mentorAlt: "Data Science Mentor",
    metric1Val: "↑ 320%",
    metric1Label: "Career Growth",
    metric2Val: "620K",
    metric2Label: "Learners Enrolled",
    rating: "4.9",
    reviews: "4.1K reviews",
    badge: "Trending",
    courseTitle: "Advanced Data Science & Machine Learning",
    courseDesc: "Master end-to-end Machine Learning, predictive analytics, Deep Learning, and model deployment. Learn live from practitioners and build production portfolios.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "Deep Learning & NLP", icon: "✨" },
      { text: "Industry Capstone Builds", icon: "📖" },
      { text: "1-on-1 Code Reviews", icon: "👥" },
    ],
    tools: [
      { name: "Python", color: "text-[#2563eb]" },
      { name: "PyTorch", color: "text-[#dc2626]" },
      { name: "Scikit-Learn", color: "text-[#d97706]" },
      { name: "Pandas", color: "text-[#4338ca]" },
      { name: "Docker", color: "text-[#0284c7]" },
    ],
    duration: "24 Weeks",
    projects: "24+",
    salary: "₹ 11.2 LPA",
    path: "/data-science",
  },
  "DevOps": {
    heroTitle: "Master",
    heroHighlight: "DevOps & Cloud",
    heroSuffix: "with AI",
    heroSubtitle: "Automate CI/CD pipelines, Kubernetes clusters & scalable cloud infrastructure.",
    mentorImage: "/mentors/m3.jpg",
    mentorAlt: "DevOps Mentor",
    metric1Val: "↑ 290%",
    metric1Label: "Efficiency Boost",
    metric2Val: "390K",
    metric2Label: "Learners Enrolled",
    rating: "4.8",
    reviews: "2.7K reviews",
    badge: "In Demand",
    courseTitle: "Cloud Architecture & Enterprise DevOps",
    courseDesc: "Build reliable cloud native systems on AWS, automate end-to-end CI/CD pipelines, orchestrate Kubernetes clusters, and master Infrastructure as Code.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "Production Cloud Sandboxes", icon: "✨" },
      { text: "Zero-Downtime CI/CD", icon: "📖" },
      { text: "Live Architect Mentors", icon: "👥" },
    ],
    tools: [
      { name: "Docker", color: "text-[#0284c7]" },
      { name: "Kubernetes", color: "text-[#2563eb]" },
      { name: "AWS", color: "text-[#d97706]" },
      { name: "Terraform", color: "text-[#7c3aed]" },
      { name: "GitHub Actions", color: "text-[#1d4ed8]" },
    ],
    duration: "20 Weeks",
    projects: "20+",
    salary: "₹ 10.5 LPA",
    path: "/devops",
  },
  "AI Python Engineer": {
    heroTitle: "Master",
    heroHighlight: "Python AI",
    heroSuffix: "Engineering",
    heroSubtitle: "Build LLM applications, FastAPI services, and production AI backends.",
    mentorImage: "/mentors/m4.jpg",
    mentorAlt: "AI Python Engineer Mentor",
    metric1Val: "↑ 350%",
    metric1Label: "Career Growth",
    metric2Val: "710K",
    metric2Label: "Learners Enrolled",
    rating: "4.9",
    reviews: "5.4K reviews",
    badge: "Top Rated",
    courseTitle: "Production AI & Python Engineering",
    courseDesc: "From Python fundamentals to building enterprise LLM pipelines, vector databases, and scalable REST/GraphQL APIs with modern async architectures.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "LangChain & Vector DBs", icon: "✨" },
      { text: "Enterprise API Builds", icon: "📖" },
      { text: "Senior Engineer Reviews", icon: "👥" },
    ],
    tools: [
      { name: "Python", color: "text-[#2563eb]" },
      { name: "FastAPI", color: "text-[#0d9488]" },
      { name: "LangChain", color: "text-[#0f766e]" },
      { name: "Pinecone", color: "text-[#0f172a]" },
      { name: "PostgreSQL", color: "text-[#0369a1]" },
    ],
    duration: "22 Weeks",
    projects: "22+",
    salary: "₹ 12.4 LPA",
    path: "/ai-python-engineer",
  },
  "Agentic AI": {
    heroTitle: "Master",
    heroHighlight: "Agentic AI",
    heroSuffix: "Systems",
    heroSubtitle: "Build multi-agent swarms, MCP servers, and autonomous reasoning workflows.",
    mentorImage: "/mentors/m5.jpg",
    mentorAlt: "Agentic AI Mentor",
    metric1Val: "↑ 400%",
    metric1Label: "Future Proofing",
    metric2Val: "850K",
    metric2Label: "Learners Enrolled",
    rating: "4.9",
    reviews: "6.1K reviews",
    badge: "Next-Gen Tech",
    courseTitle: "Agentic AI Systems & Autonomous Workflows",
    courseDesc: "Pioneer the agentic revolution. Architect autonomous multi-agent swarms, custom tools, and self-correcting reasoning agents with CrewAI, LangGraph, and Claude.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "Multi-Agent Coordination", icon: "✨" },
      { text: "MCP Tooling & APIs", icon: "📖" },
      { text: "AI Research Mentors", icon: "👥" },
    ],
    tools: [
      { name: "CrewAI", color: "text-[#e11d48]" },
      { name: "LangGraph", color: "text-[#0f766e]" },
      { name: "Claude", color: "text-[#d97706]" },
      { name: "OpenAI", color: "text-[#059669]" },
      { name: "Python", color: "text-[#2563eb]" },
    ],
    duration: "18 Weeks",
    projects: "25+",
    salary: "₹ 14.5 LPA",
    path: "/agentic-ai",
  },
  "Digital Marketing": {
    heroTitle: "Master",
    heroHighlight: "Digital Marketing",
    heroSuffix: "with AI",
    heroSubtitle: "Learn. Implement. Grow. From strategy to real-world results with AI automations.",
    mentorImage: "/mentors/m6.jpg",
    mentorAlt: "Digital Marketing Mentor",
    metric1Val: "↑ 300%",
    metric1Label: "Reach Growth",
    metric2Val: "555K",
    metric2Label: "Total Views",
    rating: "4.8",
    reviews: "2.3K reviews",
    badge: "Most Popular",
    courseTitle: "AI-Powered Digital Marketing Course",
    courseDesc: "Upskill and build a rewarding career with India's best digital marketing course. Learn live from top mentors, work on 21+ projects, and build a job-ready portfolio.",
    features: [
      { text: "100% Placement Assistance", icon: "🎓" },
      { text: "AI-Powered Curriculum", icon: "✨" },
      { text: "Real World Case Studies", icon: "📖" },
      { text: "Live Mentorship Sessions", icon: "👥" },
    ],
    tools: [
      { name: "Google Ads", color: "text-[#4285f4]" },
      { name: "Meta", color: "text-[#1877f2]" },
      { name: "HubSpot", color: "text-orange-500" },
      { name: "SEMRUSH", color: "text-orange-600" },
      { name: "Canva", color: "text-purple-500" },
    ],
    duration: "20 Weeks",
    projects: "21+",
    salary: "₹ 8.9 LPA",
    path: "/digital-marketing",
  },
};

function SocialIcon({ children }) {
  return (
    <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-white shadow-sm">
      {children}
    </div>
  );
}

export default function MentorshipPrograms({ onExplore }) {
  const [activeCategory, setActiveCategory] = useState("Data Analytics");
  const [isIntroOpen, setIsIntroOpen] = useState(false);
  const [isDownloadOpen, setIsDownloadOpen] = useState(false);
  const [downloadForm, setDownloadForm] = useState({ name: "", email: "", phone: "" });
  const [downloadSubmitted, setDownloadSubmitted] = useState(false);
  const current = programsData[activeCategory] || programsData["Data Analytics"];

  const handleDownloadSubmit = (e) => {
    e.preventDefault();
    setDownloadSubmitted(true);
    setTimeout(() => {
      // Simulate download trigger
      const link = document.createElement("a");
      link.href = "#";
      link.setAttribute("download", `${activeCategory}_Curriculum_AlignGrad.pdf`);
    }, 1200);
  };

  return (
    <section id="courses" className="relative overflow-hidden bg-[#f8faff] px-4 py-10 sm:px-6 sm:py-12 lg:px-8">

      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[350px] w-[350px] rounded-full bg-blue-100/50 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-[350px] w-[350px] rounded-full bg-purple-100/60 blur-3xl" />

      {/* Decorative dots */}
      <div className="absolute left-0 top-[380px] grid grid-cols-6 gap-2 opacity-30">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="h-1.5 w-1.5 rounded-full bg-blue-300"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px]">

        {/* ================= TOP HEADER ================= */}

        <div className="relative text-center">

          {/* Learner badge */}
          <div className="absolute left-0 top-0 hidden rotate-[-6deg] items-center gap-2.5 rounded-full bg-white px-3.5 py-2 shadow-[0_8px_25px_rgba(50,90,180,0.08)] lg:flex">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-blue-600">
              <Users size={16} />
            </div>

            <div className="text-left">
              <p className="text-sm font-bold text-ink">
                1.5 Lakh+
              </p>
              <p className="text-[11px] font-medium text-[#5c6578]">
                Learners Mentored
              </p>
            </div>
          </div>

          {/* Top pill */}
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100/80 bg-white px-3.5 py-1.5 shadow-xs">
            <Sparkles size={13} className="text-[#2563eb]" />

            <span className="text-xs font-semibold text-[#2563eb]">
              Learn
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-xs font-medium text-[#5c6578]">
              Build
            </span>

            <span className="text-slate-300">•</span>

            <span className="text-xs font-semibold text-ink">
              Get Hired
            </span>
          </div>

          {/* Heading */}
          <h2 className="mt-4 text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
            Mentorship{" "}
            <span className="text-[#2563eb]">
              Programs
            </span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-xs text-[#5c6578] sm:text-sm leading-relaxed">
            Choose your program, get certified, and grab new career
            opportunities.
          </p>

        </div>

        {/* ================= CATEGORY TABS ================= */}

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {categories.map((category) => {
            const Icon = category.icon;
            const active = activeCategory === category.name;

            return (
              <button
                key={category.name}
                onClick={() => setActiveCategory(category.name)}
                className={`
                  flex items-center gap-1.5 rounded-lg border px-3 py-1.5 sm:px-3.5 sm:py-2
                  text-xs sm:text-sm font-semibold transition-all duration-200
                  ${
                    active
                      ? "border-[#2563eb] bg-[#2563eb] text-white shadow-md shadow-blue-500/20"
                      : "border-slate-200 bg-white text-slate-700 hover:border-blue-300 hover:text-[#2563eb]"
                  }
                `}
              >
                <Icon size={15} />
                {category.name}
              </button>
            );
          })}
        </div>

        {/* ================= MAIN COURSE CARD ================= */}

        <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white p-3.5 shadow-[0_15px_50px_rgba(30,60,130,0.08)] sm:p-4 lg:p-5">

          <div className="grid items-stretch gap-5 lg:grid-cols-[1.02fr_1fr]">

            {/* ================= LEFT VISUAL ================= */}

            <div className="relative flex flex-col justify-between overflow-hidden rounded-xl bg-gradient-to-br from-[#eeeaff] via-[#e9edff] to-[#dce9ff] p-5 sm:p-6 lg:p-7 border border-blue-100/50">

              {/* Background ambient accents */}
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-200/40 blur-2xl" />
              <div className="pointer-events-none absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-indigo-200/30 blur-2xl" />

              {/* Top row: Popular badge + Decorative sparkle */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1 shadow-xs border border-white/80">
                  <span className="text-xs">🔥</span>
                  <span className="text-[11px] font-bold text-red-600">
                    {current.badge}
                  </span>
                </div>

                <div className="text-2xl font-bold text-blue-400/50 select-none">
                  ✦
                </div>
              </div>

              {/* Main text & content */}
              <div className="relative z-10 my-auto py-3 sm:py-4">
                <h3 className="text-2xl font-black leading-[1.15] tracking-[-0.03em] text-[#152263] sm:text-3xl lg:text-[32px]">
                  {current.heroTitle}{" "}
                  <span className="text-[#2258ff]">
                    {current.heroHighlight}
                  </span>
                  <br />
                  <span className="text-[#3946d8]">
                    {current.heroSuffix}
                  </span>
                </h3>

                <p className="mt-3 max-w-md text-xs sm:text-sm font-medium leading-relaxed text-slate-700">
                  {current.heroSubtitle}
                </p>

                {/* Metric cards */}
                <div className="mt-5 sm:mt-6 grid grid-cols-2 gap-3 sm:gap-3.5">
                  <div className="flex items-center gap-3 rounded-xl bg-white/90 p-3 sm:p-3.5 shadow-xs border border-white/80 backdrop-blur-xs">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <BarChart3 size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 sm:text-base leading-tight">
                        {current.metric1Val}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5">
                        {current.metric1Label}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl bg-white/90 p-3 sm:p-3.5 shadow-xs border border-white/80 backdrop-blur-xs">
                    <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-pink-50 text-pink-500">
                      <span className="text-base leading-none">♥</span>
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900 sm:text-base leading-tight">
                        {current.metric2Val}
                      </p>
                      <p className="text-[10px] sm:text-[11px] font-medium text-slate-500 mt-0.5">
                        {current.metric2Label}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom bar: Watch Intro & Social Icons */}
              <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-blue-200/50">
                <button
                  type="button"
                  onClick={() => setIsIntroOpen(true)}
                  className="flex items-center gap-2.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-xs hover:shadow-md transition-all hover:bg-slate-50 cursor-pointer border border-white/80"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#2563eb] text-white">
                    <Play size={10} fill="white" />
                  </span>
                  Watch Intro
                </button>

                <div className="flex items-center gap-1.5">
                  <SocialIcon>
                    <span className="text-xs font-bold text-blue-600 sm:text-sm">G</span>
                  </SocialIcon>

                  <SocialIcon>
                    <span className="text-xs font-bold text-blue-600 sm:text-sm">f</span>
                  </SocialIcon>

                  <SocialIcon>
                    <Instagram size={15} className="text-pink-500" />
                  </SocialIcon>

                  <SocialIcon>
                    <Linkedin size={15} className="text-blue-700" />
                  </SocialIcon>

                  <SocialIcon>
                    <Youtube size={15} className="text-red-500" />
                  </SocialIcon>

                  <SocialIcon>
                    <span className="text-xs font-bold text-slate-700">✦</span>
                  </SocialIcon>
                </div>
              </div>

            </div>

            {/* ================= RIGHT INFORMATION ================= */}

            <div className="flex flex-col px-1 py-1 lg:px-3">

              {/* AI Badge + Rating */}
              <div className="flex items-start justify-between gap-3">

                <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1">
                  <Sparkles
                    size={13}
                    className="text-blue-600"
                  />

                  <span className="text-[11px] font-bold text-blue-600">
                    AI Powered
                  </span>
                </div>

                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star
                      size={15}
                      className="fill-orange-400 text-orange-400"
                    />

                    <span className="text-base font-black text-slate-800">
                      {current.rating}
                    </span>

                    <span className="text-[11px] text-slate-500">
                      ({current.reviews})
                    </span>
                  </div>

                  <p className="mt-0.5 text-[11px] text-slate-500">
                    Trusted by 10,000+ learners
                  </p>
                </div>
              </div>

              {/* Course title */}
              <h3 className="mt-3.5 text-xl font-black tracking-tight text-[#111b40] sm:text-2xl">
                {current.courseTitle}
              </h3>

              <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-500 sm:text-sm">
                {current.courseDesc}
              </p>

              {/* Feature pills */}

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {current.features.map((feat, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-1.5 rounded-full bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600"
                  >
                    <span>{feat.icon}</span>
                    {feat.text}
                  </div>
                ))}
              </div>

              {/* Tools */}
              <div className="mt-4">
                <p className="mb-2 text-[11px] font-semibold text-slate-500">
                  Covered Tools & Platforms
                </p>

                <div className="flex flex-wrap items-center gap-3.5 text-xs sm:text-sm">
                  {current.tools.map((t, idx) => (
                    <span key={idx} className={`font-bold ${t.color}`}>
                      {t.name}
                    </span>
                  ))}

                  <span className="rounded-full bg-slate-100 px-3 py-1 text-[11px] font-bold text-slate-600">
                    + More
                  </span>
                </div>
              </div>

              {/* Stats */}
              <div className="mt-5 grid grid-cols-3 overflow-hidden rounded-xl border border-slate-200 bg-white">

                <div className="flex items-center gap-2.5 border-r border-slate-200 p-2.5 sm:p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-green-50">
                    <CalendarDays
                      size={16}
                      className="text-green-500"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">
                      Duration
                    </p>

                    <p className="text-xs font-bold text-slate-800 sm:text-sm">
                      {current.duration}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 border-r border-slate-200 p-2.5 sm:p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-50">
                    <Users
                      size={16}
                      className="text-blue-500"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">
                      Live Projects
                    </p>

                    <p className="text-xs font-bold text-slate-800 sm:text-sm">
                      {current.projects}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-2.5 sm:p-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                    <BriefcaseBusiness
                      size={16}
                      className="text-orange-500"
                    />
                  </div>

                  <div>
                    <p className="text-[11px] text-slate-400">
                      Average salary
                    </p>

                    <p className="text-xs font-bold text-slate-800 sm:text-sm">
                      {current.salary}
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom CTA */}
              <div className="mt-4 flex flex-col gap-2.5 pt-2 sm:flex-row">

                <button
                  type="button"
                  onClick={() => {
                    setDownloadSubmitted(false);
                    setIsDownloadOpen(true);
                  }}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563eb] px-4 py-2.5 text-xs font-semibold tracking-tight text-white shadow-md shadow-blue-500/20 transition hover:bg-[#1d4ed8] sm:text-sm cursor-pointer"
                >
                  <Download size={15} />
                  Download Curriculum
                </button>

                <Link
                  to={current.path}
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold tracking-tight text-slate-800 transition hover:border-blue-300 hover:bg-blue-50 hover:text-[#2563eb] sm:text-sm"
                >
                  Learn More
                  <ArrowRight size={15} />
                </Link>

              </div>

            </div>
          </div>

        </div>
      </div>

      {/* ================= COURSE INTRO / VIDEO PREVIEW MODAL ================= */}
      <AnimatePresence>
        {isIntroOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsIntroOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-2xl rounded-2xl bg-white text-slate-900 shadow-2xl p-6 sm:p-7 border border-slate-100 max-h-[90vh] overflow-y-auto"
            >
              <button
                type="button"
                onClick={() => setIsIntroOpen(false)}
                className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb] mb-2.5">
                <Video size={13} />
                <span>Program Walkthrough &amp; Syllabus Overview</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
                {current.courseTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#5c6578] leading-relaxed">
                {current.heroSubtitle}
              </p>

              {/* Video Player Mockup Container */}
              <div className="relative mt-4 overflow-hidden rounded-xl bg-slate-950 aspect-video flex items-center justify-center border border-slate-800 shadow-inner group">
                <img
                  src={current.mentorImage}
                  alt={current.mentorAlt}
                  className="absolute inset-0 h-full w-full object-cover opacity-40 blur-xs"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                <div className="relative z-10 flex flex-col items-center text-center px-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#2563eb] text-white shadow-xl shadow-blue-600/50 hover:scale-105 transition-transform cursor-pointer">
                    <Play size={22} fill="white" className="ml-1" />
                  </div>
                  <p className="mt-3 text-sm font-semibold text-white">
                    Preview Cohort Curriculum &amp; Projects
                  </p>
                  <p className="text-[11px] text-white/70">
                    Duration: {current.duration} • {current.projects} Real Business Projects
                  </p>
                </div>

                {/* Progress bar mock */}
                <div className="absolute bottom-3 left-4 right-4 flex items-center gap-3 text-[10px] text-white/80 z-10">
                  <span>02:15</span>
                  <div className="flex-1 h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div className="h-full w-1/3 bg-[#2563eb] rounded-full" />
                  </div>
                  <span>08:40</span>
                </div>
              </div>

              {/* Course Highlights & Tools */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">What you will master</p>
                  <div className="flex flex-wrap gap-1.5">
                    {current.tools.map((t, i) => (
                      <span key={i} className="rounded-md border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-slate-800 shadow-2xs">
                        {t.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-slate-200/80 bg-slate-50/70 p-3.5">
                  <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Program Inclusions</p>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {current.features.slice(0, 3).map((f, i) => (
                      <li key={i} className="flex items-center gap-1.5">
                        <CheckCircle2 size={13} className="text-[#2563eb]" />
                        <span>{f.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3 pt-2 border-t border-slate-100">
                <Link
                  to={current.path}
                  onClick={() => setIsIntroOpen(false)}
                  className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] py-2.5 text-sm font-semibold tracking-tight text-white shadow-md transition-colors"
                >
                  <span>Explore Full Course Details</span>
                  <ArrowRight size={15} />
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    setIsIntroOpen(false);
                    setDownloadSubmitted(false);
                    setIsDownloadOpen(true);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-4 py-2.5 text-sm font-semibold tracking-tight text-slate-700 transition-colors cursor-pointer"
                >
                  <Download size={14} />
                  <span>Get Syllabus PDF</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ================= DOWNLOAD CURRICULUM MODAL ================= */}
      <AnimatePresence>
        {isDownloadOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDownloadOpen(false)}
              className="absolute inset-0 bg-black/65 backdrop-blur-xs"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative z-10 w-full max-w-md rounded-2xl bg-white text-slate-900 shadow-2xl p-6 sm:p-7 border border-slate-100"
            >
              <button
                type="button"
                onClick={() => setIsDownloadOpen(false)}
                className="absolute top-4 right-4 rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>

              {downloadSubmitted ? (
                <div className="py-7 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-3.5">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900">Curriculum Ready!</h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#5c6578] leading-relaxed">
                    Your {activeCategory} detailed curriculum and week-by-week syllabus has been dispatched to{" "}
                    <span className="font-semibold text-slate-800">{downloadForm.email || "your email"}</span>.
                  </p>
                  <div className="mt-6 flex flex-col gap-2">
                    <a
                      href={`/${activeCategory.toLowerCase().replace(/\s+/g, '-')}`}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] py-2.5 text-sm font-semibold tracking-tight text-white shadow-md transition-colors"
                    >
                      <span>View Course Page Now</span>
                      <ArrowRight size={15} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsDownloadOpen(false)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-800 py-1.5 transition-colors"
                    >
                      Close Window
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#2563eb] mb-2">
                    <BookOpen size={13} />
                    <span>Official Syllabus &amp; Program Guide</span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 tracking-tight">
                    Download {activeCategory} Curriculum
                  </h3>
                  <p className="text-xs text-[#5c6578] mt-1 leading-relaxed">
                    Receive the complete week-by-week curriculum, tools breakdown, real projects list, and career tracks.
                  </p>

                  <form onSubmit={handleDownloadSubmit} className="mt-5 space-y-3.5">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Aditi Rao"
                        value={downloadForm.name}
                        onChange={(e) => setDownloadForm({ ...downloadForm, name: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="aditi@example.com"
                        value={downloadForm.email}
                        onChange={(e) => setDownloadForm({ ...downloadForm, email: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={downloadForm.phone}
                        onChange={(e) => setDownloadForm({ ...downloadForm, phone: e.target.value })}
                        className="w-full rounded-lg border border-slate-200 px-3.5 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
                      />
                    </div>
                    <button
                      type="submit"
                      className="mt-2 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] py-2.5 text-sm font-semibold tracking-tight text-white shadow-md transition-colors cursor-pointer"
                    >
                      <Download size={15} />
                      <span>Download Curriculum PDF</span>
                    </button>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}