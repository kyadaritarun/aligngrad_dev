import React, { useState } from "react";
import {
  BookOpen,
  Users,
  Download,
  ArrowRight,
  Zap,
  Settings2,
  ClipboardCheck,
  GraduationCap,
  X,
  CheckCircle2,
  Sparkles,
  ExternalLink,
  Code2,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================================================
   AUTHENTIC ICONS MATCHING REFERENCE SCREENSHOT
   ========================================================= */

function DSAIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563eb] text-white font-mono font-bold text-sm shadow-[0_4px_12px_rgba(37,99,235,0.25)]">
      &lt;/&gt;
    </div>
  );
}

function PythonIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-50/90 shadow-[0_4px_12px_rgba(245,158,11,0.15)]">
      <svg viewBox="0 0 32 32" className="h-6 w-6">
        <path
          d="M15.88 2c-4.22 0-3.95 1.83-3.95 1.83l.01 1.9h4.04v.57H8.76S6 6.03 6 10.3c0 4.26 2.41 4.1 2.41 4.1h1.44v-2.02s-.08-2.41 2.37-2.41h4.08s2.29.04 2.29-2.25V4.33S18.96 2 15.88 2zm-2.22 1.2c.43 0 .78.35.78.78s-.35.78-.78.78a.78.78 0 0 1-.78-.78c0-.43.35-.78.78-.78z"
          fill="#306998"
        />
        <path
          d="M16.12 30c4.22 0 3.95-1.83 3.95-1.83l-.01-1.9h-4.04v-.57h7.22S26 25.97 26 21.7c0-4.26-2.41-4.1-2.41-4.1h-1.44v2.02s.08 2.41-2.37 2.41h-4.08s-2.29-.04-2.29 2.25v3.39s-.37 2.33 2.71 2.33zm2.22-1.2a.78.78 0 0 1-.78-.78c0-.43.35-.78.78-.78s.78.35.78.78c0 .43-.35.78-.78.78z"
          fill="#ffd438"
        />
      </svg>
    </div>
  );
}

function JavaIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-rose-50/90 shadow-[0_4px_12px_rgba(244,63,94,0.15)]">
      <svg viewBox="0 0 32 32" className="h-6 w-6">
        <path
          d="M11 6c2-1 3-3 2-5 3 2 3 4 1 6-1 1-1 2 0 3-2-1-3-2-3-4z"
          fill="#ea2d2e"
        />
        <path
          d="M16 5c2-1 3-3 2-5 3 2 3 4 1 6-1 1-1 2 0 3-2-1-3-2-3-4z"
          fill="#007396"
        />
        <path
          d="M8 15c0 5 4 8 8 8s8-3 8-8H8zm16 1c1 0 3 0 3-2s-1-2-3-2v4z"
          fill="#007396"
        />
        <path
          d="M6 25c3 2 17 2 20 0-2-1-18-1-20 0z"
          fill="#ea2d2e"
        />
      </svg>
    </div>
  );
}

function JSIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#f7df1e] text-black font-black text-sm shadow-[0_4px_12px_rgba(247,223,30,0.3)]">
      JS
    </div>
  );
}

function CompilerIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#8b5cf6] text-white shadow-[0_4px_12px_rgba(139,92,246,0.3)]">
      <Settings2 size={20} />
    </div>
  );
}

function QuizIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#06b6d4] text-white shadow-[0_4px_12px_rgba(6,182,212,0.3)]">
      <ClipboardCheck size={20} />
    </div>
  );
}

function MasterclassIcon() {
  return (
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#fecdd3] text-slate-900 shadow-[0_4px_12px_rgba(254,205,211,0.4)]">
      <GraduationCap size={20} className="text-slate-800" />
    </div>
  );
}

/* =========================================================
   RESOURCE CARDS CONFIG
   ========================================================= */

const resources = [
  {
    id: "dsa",
    title: "DSA Tutorial",
    description: "Build problem-solving skills",
    IconComponent: DSAIcon,
    color: "#3b82f6",
    arrowBg: "bg-blue-50 text-blue-600",
    hoverBorder: "hover:border-blue-200",
    tag: "Handbook & Cheat Sheet",
    features: [
      "450+ curated DSA problems by topic",
      "Visual step-by-step algorithm explainers",
      "Time & space complexity cheat sheet",
      "Top product company interview patterns",
    ],
    fileInfo: "Interactive Guide + PDF Cheat Sheet",
    actionLabel: "Download DSA Handbook & Cheat Sheet",
  },
  {
    id: "python",
    title: "Python Tutorial",
    description: "Learn from basics to advanced",
    IconComponent: PythonIcon,
    color: "#f59e0b",
    arrowBg: "bg-amber-50 text-amber-600",
    hoverBorder: "hover:border-amber-200",
    tag: "Complete Developer Kit",
    features: [
      "Core syntax to Object-Oriented Programming",
      "Pandas, NumPy & real dataset manipulation",
      "35+ hands-on Jupyter practice notebooks",
      "Real-world data automation scripts",
    ],
    fileInfo: "Jupyter Notebooks + Starter Toolkit",
    actionLabel: "Download Python Master Kit (.ZIP)",
  },
  {
    id: "java",
    title: "Java Tutorial",
    description: "Master core concepts",
    IconComponent: JavaIcon,
    color: "#f43f5e",
    arrowBg: "bg-rose-50 text-rose-600",
    hoverBorder: "hover:border-rose-200",
    tag: "Enterprise Architecture Kit",
    features: [
      "JVM internals, memory model & garbage collection",
      "Collections framework & generics deep-dive",
      "Multithreading, concurrency & locks",
      "Production-grade design patterns",
    ],
    fileInfo: "Interactive Guide + Code Examples",
    actionLabel: "Download Java Enterprise Guide",
  },
  {
    id: "javascript",
    title: "JavaScript Tutorial",
    description: "Build interactive web apps",
    IconComponent: JSIcon,
    color: "#06b6d4",
    arrowBg: "bg-blue-50 text-blue-600",
    hoverBorder: "hover:border-cyan-200",
    tag: "Modern Frontend Guide",
    features: [
      "Modern ES6+ syntax & functional patterns",
      "Async/Await, Promises & Event Loop explained",
      "DOM manipulation & browser Web APIs",
      "50 practical frontend interview challenges",
    ],
    fileInfo: "Interactive Playground + Cheat Sheets",
    actionLabel: "Download JavaScript Interview Guide",
  },
  {
    id: "compilers",
    title: "Online Compilers",
    description: "Code, run and practice instantly",
    IconComponent: CompilerIcon,
    color: "#a855f7",
    arrowBg: "bg-purple-50 text-purple-600",
    hoverBorder: "hover:border-purple-200",
    tag: "Cloud Execution Sandbox",
    features: [
      "Instant browser-based code execution (zero setup)",
      "Supports Python, Java, C++, JavaScript & SQL",
      "Live error diagnostics and syntax highlighting",
      "Save, share, and fork code snippets instantly",
    ],
    fileInfo: "AlignGrad Cloud In-Browser Sandbox",
    actionLabel: "Launch AlignGrad Cloud Sandbox",
  },
  {
    id: "quizzes",
    title: "Quizzes",
    description: "Test your knowledge",
    IconComponent: QuizIcon,
    color: "#14b8a6",
    arrowBg: "bg-teal-50 text-teal-600",
    hoverBorder: "hover:border-teal-200",
    tag: "Interactive Assessment Engine",
    features: [
      "Domain-specific timed diagnostic tests",
      "Detailed question breakdown & answer keys",
      "Instant score report & personalized study plan",
      "Verified skill badge on completion",
    ],
    fileInfo: "AlignGrad Diagnostic Assessment Suite",
    actionLabel: "Start Diagnostic Quiz Now",
  },
  {
    id: "masterclass",
    title: "Masterclass",
    description: "Learn from industry experts",
    IconComponent: MasterclassIcon,
    color: "#fb7185",
    arrowBg: "bg-rose-50 text-rose-600",
    hoverBorder: "hover:border-rose-200",
    isMasterclass: true,
  },
];

/* Pre-calculated curve coordinates for desktop hub -> cards */
const curveData = [
  { startX: 154, startY: 155, endX: 278, endY: 29, color: "#3b82f6" },
  { startX: 180, startY: 175, endX: 278, endY: 99, color: "#f59e0b" },
  { startX: 198, startY: 203, endX: 278, endY: 169, color: "#f43f5e" },
  { startX: 205, startY: 239, endX: 278, endY: 239, color: "#06b6d4" },
  { startX: 198, startY: 275, endX: 278, endY: 309, color: "#a855f7" },
  { startX: 180, startY: 303, endX: 278, endY: 379, color: "#14b8a6" },
  { startX: 154, startY: 323, endX: 278, endY: 449, color: "#fb7185" },
];

export default function FreeResources({ onExplore }) {
  const [selectedResource, setSelectedResource] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleCardClick = (item) => {
    if (item.isMasterclass) {
      const el = document.querySelector("#free-masterclasses");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    setSelectedResource(item);
    setFormData({ name: "", email: "" });
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const handleExploreNow = () => {
    setSelectedResource(resources[0]);
    setFormData({ name: "", email: "" });
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 400);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <section
      id="free-resources"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4ff] py-16 sm:py-20 lg:py-24"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-[400px] w-[400px] rounded-full bg-blue-200/40 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-[460px] w-[460px] rounded-full bg-purple-200/35 blur-[110px]" />
      <div className="pointer-events-none absolute left-1/3 top-1/2 h-[320px] w-[320px] -translate-y-1/2 rounded-full bg-cyan-100/30 blur-[90px]" />

      {/* Decorative dot matrix on right edge */}
      <div className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 hidden grid-cols-6 gap-3 opacity-25 xl:grid">
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} className="h-1 w-1 rounded-full bg-blue-500" />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-[1240px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:gap-8">

          {/* =========================================================
              LEFT COLUMN: HERO TEXT, CTA, STATS, DOODLE
              ========================================================= */}
          <div className="relative z-10">
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100/80 bg-blue-50 px-4 py-2 shadow-xs">
              <BookOpen size={16} className="text-[#2563eb]" />
              <span className="text-xs sm:text-sm font-semibold text-[#2563eb] tracking-tight">
                Free Learning Resources
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="mt-5 text-[34px] sm:text-[44px] lg:text-[50px] font-bold leading-[1.08] tracking-tight text-ink">
              Upskill with our
              <br />
              <span className="text-[#2563eb]">
                Free Resources
              </span>
            </h2>

            {/* Description */}
            <p className="mt-5 max-w-[490px] text-sm sm:text-base leading-relaxed text-[#5c6578]">
              Engage and excel with our diverse collection of free learning
              resources, from quizzes to e-books and interactive challenges -
              designed to lift your career at zero cost!
            </p>

            {/* Explore Now Button */}
            <div className="mt-7">
              <button
                type="button"
                onClick={handleExploreNow}
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] px-7 py-3.5 text-sm sm:text-[15px] font-semibold tracking-tight text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-600/30 cursor-pointer"
              >
                <span>Explore Now</span>
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Stats Row */}
            <div className="mt-10 flex flex-wrap items-center gap-6 sm:gap-9">
              {/* 500+ Free Resources */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb]">
                  <BookOpen size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold leading-tight text-ink">
                    500+
                  </p>
                  <p className="text-xs font-medium text-[#5c6578]">
                    Free Resources
                  </p>
                </div>
              </div>

              {/* 50K+ Active Learners */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb]">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold leading-tight text-ink">
                    50K+
                  </p>
                  <p className="text-xs font-medium text-[#5c6578]">
                    Active Learners
                  </p>
                </div>
              </div>

              {/* 100% Free Forever */}
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#2563eb]">
                  <Download size={20} />
                </div>
                <div>
                  <p className="text-lg font-bold leading-tight text-ink">
                    100%
                  </p>
                  <p className="text-xs font-medium text-[#5c6578]">
                    Free Forever
                  </p>
                </div>
              </div>
            </div>


          </div>

          {/* =========================================================
              RIGHT COLUMN: CENTRAL ORB, CURVED CONNECTOR LINES, 7 CARDS
              ========================================================= */}
          <div className="relative">

            {/* DESKTOP VIEW: HUB + EXACT CURVE CONNECTORS + 7 CARDS */}
            <div className="hidden lg:block relative h-[500px] w-full">

              {/* Central Glowing Orb / Hub */}
              <div className="absolute left-0 top-[239px] -translate-y-1/2 z-20">
                {/* Outer Glass Halo Ring */}
                <div className="relative flex h-[210px] w-[210px] items-center justify-center rounded-full border border-white/90 bg-white/70 shadow-[0_20px_60px_rgba(37,99,235,0.12)] backdrop-blur-xl">

                  {/* Middle Blue Ring with Gradient */}
                  <div className="flex h-[156px] w-[156px] items-center justify-center rounded-full border-[7px] border-blue-100/90 bg-gradient-to-br from-[#3b82f6] via-[#2458ff] to-[#4f46e5] shadow-[0_16px_45px_rgba(37,88,255,0.4)]">
                    
                    {/* Glowing Open Book with 3 Radiating Light Rays */}
                    <div className="flex flex-col items-center justify-center">
                      <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
                        {/* 3 Radiating Rays */}
                        <line x1="28" y1="9" x2="28" y2="14" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                        <line x1="19" y1="12" x2="22" y2="16" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                        <line x1="37" y1="12" x2="34" y2="16" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                        
                        {/* Open Book Wings */}
                        <path
                          d="M28 25 C 23.5 21.5, 15.5 21.5, 12 23.5 V 41.5 C 15.5 39.5, 23.5 39.5, 28 43 C 32.5 39.5, 40.5 39.5, 44 41.5 V 23.5 C 40.5 21.5, 32.5 21.5, 28 25 Z"
                          fill="white"
                        />
                        {/* Center Spine */}
                        <line x1="28" y1="25" x2="28" y2="43" stroke="#2458ff" strokeWidth="1.8" strokeLinecap="round" />
                      </svg>
                    </div>
                  </div>

                  {/* 100% Free Pill Badge at Bottom-Left */}
                  <div className="absolute -bottom-1 -left-4 z-30 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.08)] backdrop-blur-md">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-50 text-emerald-500">
                      <Zap size={14} className="fill-emerald-500 text-emerald-500" />
                    </div>
                    <div className="leading-tight">
                      <p className="text-xs font-black text-slate-800">100%</p>
                      <p className="text-[10px] font-semibold text-slate-400">Free</p>
                    </div>
                  </div>

                </div>
              </div>

              {/* Smooth Curved SVG Connectors with Terminal Dot Nodes */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full z-10"
                viewBox="0 0 640 500"
                fill="none"
              >
                {curveData.map((c, idx) => (
                  <g key={idx}>
                    {/* Continuous solid smooth curve */}
                    <path
                      d={`M ${c.startX} ${c.startY} C ${c.startX + 42} ${c.startY}, ${c.endX - 42} ${c.endY}, ${c.endX} ${c.endY}`}
                      stroke={c.color}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    {/* Dot node right at card edge */}
                    <circle cx={c.endX} cy={c.endY} r="4.5" fill={c.color} />
                  </g>
                ))}
              </svg>

              {/* 7 Resource Cards in Perfect Vertical Stack */}
              <div className="absolute right-0 top-0 w-[345px] flex flex-col gap-[12px] z-20">
                {resources.map((item) => {
                  const Icon = item.IconComponent;
                  return (
                    <div
                      key={item.title}
                      onClick={() => handleCardClick(item)}
                      className={`
                        group flex h-[58px] items-center rounded-full border border-slate-100/90
                        bg-white/95 px-3.5 shadow-[0_8px_25px_rgba(30,50,110,0.06)]
                        backdrop-blur-md transition-all duration-200 cursor-pointer
                        hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(30,50,110,0.12)]
                        ${item.hoverBorder}
                      `}
                    >
                      {/* Left Icon Badge */}
                      <Icon />

                      {/* Text */}
                      <div className="ml-3 min-w-0 flex-1">
                        <h3 className="truncate text-[13.5px] font-bold text-ink leading-tight">
                          {item.title}
                        </h3>
                        <p className="truncate text-[11px] font-medium text-slate-400 mt-0.5">
                          {item.description}
                        </p>
                      </div>

                      {/* Right Round Arrow Circle */}
                      <div
                        className={`ml-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${item.arrowBg} transition-all group-hover:scale-105`}
                      >
                        <ArrowRight size={13} strokeWidth={2.5} />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

            {/* MOBILE / TABLET ADAPTIVE VIEW (< 1024px) */}
            <div className="lg:hidden flex flex-col items-center gap-6 mt-4">
              
              {/* Compact Central Orb */}
              <div className="relative flex h-[160px] w-[160px] items-center justify-center rounded-full border border-white/90 bg-white/70 shadow-[0_16px_40px_rgba(37,99,235,0.12)] backdrop-blur-xl">
                <div className="flex h-[120px] w-[120px] items-center justify-center rounded-full border-[5px] border-blue-100/90 bg-gradient-to-br from-[#3b82f6] via-[#2458ff] to-[#4f46e5] shadow-[0_12px_35px_rgba(37,88,255,0.35)]">
                  <svg width="44" height="44" viewBox="0 0 56 56" fill="none">
                    <line x1="28" y1="9" x2="28" y2="14" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="19" y1="12" x2="22" y2="16" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="37" y1="12" x2="34" y2="16" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
                    <path
                      d="M28 25 C 23.5 21.5, 15.5 21.5, 12 23.5 V 41.5 C 15.5 39.5, 23.5 39.5, 28 43 C 32.5 39.5, 40.5 39.5, 44 41.5 V 23.5 C 40.5 21.5, 32.5 21.5, 28 25 Z"
                      fill="white"
                    />
                    <line x1="28" y1="25" x2="28" y2="43" stroke="#2458ff" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </div>
                <div className="absolute -bottom-1 -left-2 z-30 flex items-center gap-2 rounded-2xl border border-white bg-white/95 px-3 py-1 shadow-md">
                  <Zap size={13} className="fill-emerald-500 text-emerald-500" />
                  <span className="text-xs font-black text-slate-800">100% Free</span>
                </div>
              </div>

              {/* Cards List on Mobile */}
              <div className="w-full max-w-[420px] flex flex-col gap-3">
                {resources.map((item) => {
                  const Icon = item.IconComponent;
                  return (
                    <div
                      key={item.title}
                      onClick={() => handleCardClick(item)}
                      className={`
                        group flex h-[62px] items-center rounded-full border border-slate-100/90
                        bg-white px-4 shadow-[0_6px_20px_rgba(30,50,110,0.06)]
                        transition-all duration-200 cursor-pointer
                        hover:border-blue-200 hover:shadow-md
                      `}
                    >
                      <Icon />
                      <div className="ml-3.5 min-w-0 flex-1">
                        <h3 className="truncate text-sm font-bold text-ink">
                          {item.title}
                        </h3>
                        <p className="truncate text-xs font-medium text-slate-400">
                          {item.description}
                        </p>
                      </div>
                      <div
                        className={`ml-2 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${item.arrowBg}`}
                      >
                        <ArrowRight size={14} strokeWidth={2.5} />
                      </div>
                    </div>
                  );
                })}
              </div>

            </div>

          </div>

        </div>
      </div>

      {/* Free Resource Access Modal */}
      <AnimatePresence>
        {isModalOpen && selectedResource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeModal}
              className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-blue-100 bg-white shadow-2xl z-10"
            >
              {/* Header Banner */}
              <div className="relative bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
                      <BookOpen className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-white">
                        {selectedResource.tag || "Free Resource"}
                      </span>
                      <h3 className="text-lg font-bold leading-tight mt-0.5">
                        {selectedResource.title}
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                {!submitted ? (
                  <>
                    <p className="text-xs sm:text-sm text-[#5c6578] leading-relaxed">
                      Instant zero-cost access. Learn core concepts, practice with realistic exercises, and accelerate your career.
                    </p>

                    {/* Features list */}
                    <div className="mt-4 rounded-2xl bg-blue-50/50 border border-blue-100/70 p-4 space-y-2">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        What is Included:
                      </p>
                      {selectedResource.features?.map((feat, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs text-slate-700">
                          <CheckCircle2 className="h-4 w-4 text-[#2563eb] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Form */}
                    <form onSubmit={handleSubmit} className="mt-5 space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Rahul Sharma"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="e.g. rahul@example.com"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3 text-xs sm:text-sm font-semibold tracking-tight shadow-md shadow-blue-500/25 transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98 disabled:opacity-70"
                      >
                        {loading ? (
                          <span>Unlocking Resource...</span>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            <span>Unlock Free Access Now</span>
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-center text-[#5c6578]">
                        🔒 100% Free Forever • Instant Digital Access • No Credit Card Required
                      </p>
                    </form>
                  </>
                ) : (
                  <div className="py-4 text-center space-y-4">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-slate-900">
                        Resource Unlocked Successfully!
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#5c6578]">
                        Congratulations <strong className="text-slate-900">{formData.name}</strong>! Access link and resources for <strong className="text-slate-900">{selectedResource.title}</strong> have been sent to <strong className="text-slate-900">{formData.email}</strong>.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-left flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold text-emerald-900">
                          {selectedResource.title}
                        </p>
                        <p className="text-[11px] text-emerald-700">
                          {selectedResource.fileInfo}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 text-white px-2.5 py-1 text-[10px] font-bold">
                        <CheckCircle2 className="h-3 w-3" /> Ready
                      </span>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          closeModal()
                        }}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3 text-xs sm:text-sm font-semibold tracking-tight shadow-md shadow-blue-500/25 transition-all cursor-pointer hover:-translate-y-0.5"
                      >
                        <Download className="h-4 w-4" />
                        <span>{selectedResource.actionLabel || "Open & Download Resource"}</span>
                      </button>

                      <button
                        type="button"
                        onClick={closeModal}
                        className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Explore More Resources
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}