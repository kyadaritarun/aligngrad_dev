import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  BriefcaseBusiness,
  Users,
  ArrowRight,
  Target,
  X,
  CheckCircle2,
  Sparkles,
  Bell,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================================================
   CUSTOM 3D-STYLED ILLUSTRATIONS MATCHING REFERENCE SCREENSHOT
   ========================================================= */

function DigitalMarketingIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-blue-100/60 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="dm-cone" x1="15" y1="25" x2="70" y2="65" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60a5fa" />
            <stop offset="0.5" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="dm-rim" x1="12" y1="20" x2="30" y2="75" gradientUnits="userSpaceOnUse">
            <stop stopColor="#93c5fd" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
          <linearGradient id="dm-handle" x1="40" y1="60" x2="52" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#94a3b8" />
            <stop offset="1" stopColor="#475569" />
          </linearGradient>
          <linearGradient id="dm-insta" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#f59e0b" />
            <stop offset="0.5" stopColor="#ec4899" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        {/* Soft shadow */}
        <ellipse cx="50" cy="88" rx="30" ry="5" fill="#1e3a8a" fillOpacity="0.1" />
        {/* Handle */}
        <path d="M42 62 L38 82 A 3 3 0 0 0 45 84 L49 64 Z" fill="url(#dm-handle)" />
        {/* Cone Body */}
        <path d="M26 34 L66 44 C 68 45 70 47 68 50 L64 54 C 62 56 59 57 56 56 L26 66 Z" fill="url(#dm-cone)" />
        {/* Cone Rim */}
        <ellipse cx="26" cy="50" rx="7" ry="16" fill="url(#dm-rim)" />
        <ellipse cx="26" cy="50" rx="4" ry="11" fill="#1e40af" />
        {/* Back Cap */}
        <ellipse cx="66" cy="50" rx="5" ry="7" fill="#60a5fa" />
        
        {/* Floating Instagram badge */}
        <g transform="translate(56, 12)">
          <rect width="17" height="17" rx="5" fill="url(#dm-insta)" />
          <rect x="3.5" y="3.5" width="10" height="10" rx="3" fill="none" stroke="white" strokeWidth="1" />
          <circle cx="8.5" cy="8.5" r="2.3" fill="none" stroke="white" strokeWidth="1" />
          <circle cx="11.3" cy="5.8" r="0.7" fill="white" />
        </g>
        {/* Floating Facebook badge */}
        <g transform="translate(66, 56)">
          <circle cx="8" cy="8" r="8" fill="#1877f2" />
          <path d="M9.2 13 V 8.6 H 10.5 L 10.8 7.1 H 9.2 V 6.1 C 9.2 5.7 9.4 5.3 10 5.3 H 10.9 V 4 C 10.7 4 10.1 3.9 9.4 3.9 C 8 3.9 7 4.8 7 6.4 V 7.1 H 5.7 V 8.6 H 7 V 13 Z" fill="white" />
        </g>
        {/* Floating Bar Chart badge */}
        <g transform="translate(68, 34)">
          <rect width="13" height="13" rx="3.5" fill="#f59e0b" />
          <rect x="2.5" y="7" width="2" height="4" fill="white" rx="0.5" />
          <rect x="5.5" y="4.5" width="2" height="6.5" fill="white" rx="0.5" />
          <rect x="8.5" y="2.5" width="2" height="8.5" fill="white" rx="0.5" />
        </g>
      </svg>
    </div>
  );
}

function DataScienceIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-purple-100/60 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="ds-top" x1="18" y1="18" x2="55" y2="35" gradientUnits="userSpaceOnUse">
            <stop stopColor="#e9d5ff" />
            <stop offset="1" stopColor="#a855f7" />
          </linearGradient>
          <linearGradient id="ds-bar1" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#ec4899" />
            <stop offset="1" stopColor="#db2777" />
          </linearGradient>
          <linearGradient id="ds-bar2" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#0284c7" />
          </linearGradient>
        </defs>
        {/* Soft shadow */}
        <ellipse cx="50" cy="88" rx="34" ry="5" fill="#581c87" fillOpacity="0.12" />
        
        {/* Bottom Cylinder */}
        <path d="M18 58 C 18 53 28 49 40 49 C 52 49 62 53 62 58 V 70 C 62 75 52 79 40 79 C 28 79 18 75 18 70 Z" fill="#6d28d9" />
        <ellipse cx="40" cy="58" rx="22" ry="8" fill="#7c3aed" />

        {/* Middle Cylinder */}
        <path d="M18 41 C 18 36 28 32 40 32 C 52 32 62 36 62 41 V 53 C 62 58 52 62 40 62 C 28 62 18 58 18 53 Z" fill="#7e22ce" />
        <ellipse cx="40" cy="41" rx="22" ry="8" fill="#9333ea" />

        {/* Top Cylinder */}
        <path d="M18 24 C 18 19 28 15 40 15 C 52 15 62 19 62 24 V 36 C 62 41 52 45 40 45 C 28 45 18 41 18 36 Z" fill="#8b5cf6" />
        <ellipse cx="40" cy="24" rx="22" ry="8" fill="url(#ds-top)" />

        {/* 3D Vertical Bar Charts */}
        <g transform="translate(62, 44)">
          <rect width="8" height="32" rx="2.5" fill="url(#ds-bar1)" />
          <ellipse cx="4" cy="2" rx="4" ry="1.5" fill="#f472b6" />
        </g>
        <g transform="translate(73, 34)">
          <rect width="8" height="42" rx="2.5" fill="url(#ds-bar2)" />
          <ellipse cx="4" cy="2" rx="4" ry="1.5" fill="#7dd3fc" />
        </g>
      </svg>
    </div>
  );
}

function AIProgramsIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-blue-100/60 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="ai-chip" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60a5fa" />
            <stop offset="0.5" stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <linearGradient id="ai-pin" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#93c5fd" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        {/* Soft shadow */}
        <ellipse cx="50" cy="88" rx="30" ry="5" fill="#1e3a8a" fillOpacity="0.12" />
        
        {/* Pins - Top & Bottom */}
        <rect x="35" y="14" width="4" height="10" rx="2" fill="url(#ai-pin)" />
        <rect x="43" y="12" width="4" height="12" rx="2" fill="url(#ai-pin)" />
        <rect x="51" y="12" width="4" height="12" rx="2" fill="url(#ai-pin)" />
        <rect x="59" y="14" width="4" height="10" rx="2" fill="url(#ai-pin)" />

        <rect x="35" y="76" width="4" height="10" rx="2" fill="url(#ai-pin)" />
        <rect x="43" y="76" width="4" height="12" rx="2" fill="url(#ai-pin)" />
        <rect x="51" y="76" width="4" height="12" rx="2" fill="url(#ai-pin)" />
        <rect x="59" y="76" width="4" height="10" rx="2" fill="url(#ai-pin)" />

        {/* Pins - Left & Right */}
        <rect x="14" y="35" width="10" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="12" y="43" width="12" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="12" y="51" width="12" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="14" y="59" width="10" height="4" rx="2" fill="url(#ai-pin)" />

        <rect x="76" y="35" width="10" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="76" y="43" width="12" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="76" y="51" width="12" height="4" rx="2" fill="url(#ai-pin)" />
        <rect x="76" y="59" width="10" height="4" rx="2" fill="url(#ai-pin)" />

        {/* Chip Body */}
        <rect x="22" y="22" width="56" height="56" rx="14" fill="url(#ai-chip)" />
        {/* Inner Plate */}
        <rect x="30" y="30" width="40" height="40" rx="10" fill="#f0f7ff" />
        
        {/* AI Text */}
        <text x="50" y="56" textAnchor="middle" fill="#1d4ed8" fontSize="19" fontWeight="900" fontFamily="sans-serif">
          AI
        </text>
      </svg>
    </div>
  );
}

function FullStackIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-blue-100/50 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="fs-win" x1="18" y1="18" x2="72" y2="72" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#e0f2fe" />
          </linearGradient>
          <linearGradient id="fs-top" x1="18" y1="18" x2="72" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#0284c7" />
          </linearGradient>
          <linearGradient id="fs-cog" x1="52" y1="52" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#60a5fa" />
            <stop offset="1" stopColor="#2563eb" />
          </linearGradient>
        </defs>
        {/* Shadow */}
        <ellipse cx="48" cy="88" rx="30" ry="5" fill="#0369a1" fillOpacity="0.12" />
        
        {/* Browser Card */}
        <rect x="18" y="20" width="58" height="54" rx="12" fill="url(#fs-win)" stroke="#bae6fd" strokeWidth="1.5" />
        {/* Browser Header */}
        <path d="M19 30 C 19 24 24 21 30 21 L 64 21 C 70 21 75 24 75 30 L 75 33 L 19 33 Z" fill="url(#fs-top)" />
        {/* Window Dots */}
        <circle cx="26" cy="27" r="2" fill="#fecaca" />
        <circle cx="33" cy="27" r="2" fill="#fef08a" />
        <circle cx="40" cy="27" r="2" fill="#bbf7d0" />

        {/* Code Symbols </> */}
        <text x="47" y="58" textAnchor="middle" fill="#0284c7" fontSize="20" fontWeight="900" fontFamily="monospace">
          &lt;/&gt;
        </text>

        {/* 3D Gear */}
        <g transform="translate(54, 48)">
          <circle cx="16" cy="16" r="14" fill="url(#fs-cog)" />
          <rect x="13.5" y="0" width="5" height="4" rx="1.5" fill="#1d4ed8" />
          <rect x="13.5" y="28" width="5" height="4" rx="1.5" fill="#1d4ed8" />
          <rect x="0" y="13.5" width="4" height="5" rx="1.5" fill="#1d4ed8" />
          <rect x="28" y="13.5" width="4" height="5" rx="1.5" fill="#1d4ed8" />
          <circle cx="16" cy="16" r="5.5" fill="#eff6ff" />
        </g>
      </svg>
    </div>
  );
}

function CyberSecurityIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-emerald-100/60 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="cs-sh" x1="25" y1="15" x2="75" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#34d399" />
            <stop offset="0.5" stopColor="#10b981" />
            <stop offset="1" stopColor="#059669" />
          </linearGradient>
          <linearGradient id="cs-in" x1="30" y1="22" x2="70" y2="72" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6ee7b7" />
            <stop offset="1" stopColor="#047857" />
          </linearGradient>
        </defs>
        {/* Shadow */}
        <ellipse cx="50" cy="88" rx="28" ry="5" fill="#064e3b" fillOpacity="0.12" />
        
        {/* Outer Shield */}
        <path d="M50 15 L76 23 C 76 52 64 72 50 82 C 36 72 24 52 24 23 Z" fill="url(#cs-sh)" />
        {/* Inner Shield */}
        <path d="M50 21 L70 27 C 70 50 60 66 50 74 C 40 66 30 50 30 27 Z" fill="url(#cs-in)" />

        {/* 3D Padlock */}
        <path d="M43 45 V 39 C 43 35 46 32 50 32 C 54 32 57 35 57 39 V 45" stroke="white" strokeWidth="3.2" strokeLinecap="round" />
        <rect x="39" y="43" width="22" height="18" rx="5" fill="white" />
        <circle cx="50" cy="51" r="2.4" fill="#047857" />
        <path d="M48.8 52 L51.2 52 L51.6 57 L48.4 57 Z" fill="#047857" />
      </svg>
    </div>
  );
}

function AppDevelopmentIllustration() {
  return (
    <div className="relative h-20 w-20 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full bg-orange-100/60 blur-lg" />
      <svg viewBox="0 0 100 100" className="h-20 w-20 relative z-10" fill="none">
        <defs>
          <linearGradient id="ad-ph" x1="20" y1="15" x2="70" y2="80" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fb923c" />
            <stop offset="0.6" stopColor="#f97316" />
            <stop offset="1" stopColor="#ea580c" />
          </linearGradient>
          <linearGradient id="ad-scr" x1="30" y1="22" x2="62" y2="70" gradientUnits="userSpaceOnUse">
            <stop stopColor="#ffffff" />
            <stop offset="1" stopColor="#fff7ed" />
          </linearGradient>
          <linearGradient id="ad-cog" x1="56" y1="52" x2="88" y2="88" gradientUnits="userSpaceOnUse">
            <stop stopColor="#fde047" />
            <stop offset="1" stopColor="#eab308" />
          </linearGradient>
        </defs>
        {/* Shadow */}
        <ellipse cx="48" cy="88" rx="28" ry="5" fill="#7c2d12" fillOpacity="0.12" />
        
        {/* Phone Body */}
        <rect x="26" y="14" width="42" height="68" rx="11" fill="url(#ad-ph)" />
        {/* Phone Screen */}
        <rect x="30" y="20" width="34" height="56" rx="6" fill="url(#ad-scr)" />
        {/* Speaker Notch */}
        <rect x="42" y="16.5" width="10" height="2" rx="1" fill="#fed7aa" />

        {/* 4 Colorful Apps */}
        <rect x="35" y="27" width="9" height="9" rx="2.5" fill="#f43f5e" />
        <rect x="48" y="27" width="9" height="9" rx="2.5" fill="#3b82f6" />
        <rect x="35" y="41" width="9" height="9" rx="2.5" fill="#10b981" />
        <rect x="48" y="41" width="9" height="9" rx="2.5" fill="#a855f7" />

        {/* 3D Golden Cog */}
        <g transform="translate(56, 48)">
          <circle cx="15" cy="15" r="13" fill="url(#ad-cog)" />
          <rect x="12.5" y="0" width="5" height="3.5" rx="1.2" fill="#ca8a04" />
          <rect x="12.5" y="26.5" width="5" height="3.5" rx="1.2" fill="#ca8a04" />
          <rect x="0" y="12.5" width="3.5" height="5" rx="1.2" fill="#ca8a04" />
          <rect x="26.5" y="12.5" width="3.5" height="5" rx="1.2" fill="#ca8a04" />
          <circle cx="15" cy="15" r="5" fill="#fffbeb" />
        </g>
      </svg>
    </div>
  );
}

/* =========================================================
   DOMAIN CARD COMPONENT
   ========================================================= */

function DomainCard({ domain, onUpcoming }) {
  const Illustration = domain.illustration;

  return (
    <div className="group relative flex flex-col justify-between rounded-[22px] border border-slate-100/90 bg-white p-5 shadow-[0_8px_30px_rgba(40,75,150,0.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_18px_40px_rgba(40,75,150,0.12)]">
      
      {/* Top row: 3D Illustration on left, Learner Badge on right */}
      <div className="flex items-start justify-between">
        <Illustration />

        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-100 bg-slate-50/90 px-2.5 py-1 text-[11px] shadow-xs">
          <span>{domain.badgeIcon}</span>
          <span className="font-extrabold text-slate-800">{domain.learners}</span>
          <span className="text-[10px] text-slate-400">
            {domain.isUpcoming ? "Waitlist" : "Learners"}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="mt-2.5">
        <div className="flex items-center gap-2">
          <h3 className="text-[17px] sm:text-[18px] font-bold tracking-tight text-ink leading-snug">
            {domain.title}
          </h3>
          {domain.isUpcoming && (
            <span className="rounded-full bg-blue-50 px-2 py-0.5 text-[9.5px] font-bold text-[#2563eb] border border-blue-100/80">
              Upcoming
            </span>
          )}
        </div>

        <p className="mt-1.5 text-xs text-[#5c6578] leading-relaxed line-clamp-2">
          {domain.description}
        </p>
      </div>

      {/* Bottom link & action button */}
      <div className="mt-4 pt-2.5 flex items-center justify-between border-t border-slate-50">
        {domain.isUpcoming ? (
          <>
            <button
              type="button"
              onClick={() => onUpcoming(domain)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] transition-all group-hover:gap-1.5 hover:text-[#1d4ed8] cursor-pointer"
            >
              <span>Get Early Access</span>
              <ArrowRight size={13} />
            </button>

            <button
              type="button"
              onClick={() => onUpcoming(domain)}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[#2563eb] transition-all duration-200 group-hover:bg-[#2563eb] group-hover:text-white shadow-xs cursor-pointer"
            >
              <ArrowRight size={14} />
            </button>
          </>
        ) : (
          <>
            <Link
              to={domain.path}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563eb] transition-all group-hover:gap-1.5 hover:text-[#1d4ed8]"
            >
              <span>See Programs</span>
              <ArrowRight size={13} />
            </Link>

            <Link
              to={domain.path}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50 text-[#2563eb] transition-all duration-200 group-hover:bg-[#2563eb] group-hover:text-white shadow-xs"
            >
              <ArrowRight size={14} />
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

/* =========================================================
   MAIN CAREER DOMAINS COMPONENT
   ========================================================= */

const domains = [
  {
    title: "Digital Marketing",
    description: "Learn strategy, content, ads & analytics from industry experts.",
    learners: "10K+",
    badgeIcon: "🔥",
    illustration: DigitalMarketingIllustration,
    path: "/digital-marketing",
  },
  {
    title: "Data Science & Analytics",
    description: "Turn data into decisions and shape the future.",
    learners: "8K+",
    badgeIcon: "📊",
    illustration: DataScienceIllustration,
    path: "/data-science",
  },
  {
    title: "AI Programs",
    description: "Master AI tools, build real-world solutions, and stay ahead.",
    learners: "12K+",
    badgeIcon: "🚀",
    illustration: AIProgramsIllustration,
    path: "/agentic-ai",
  },
  {
    title: "Full Stack with AI Engineering",
    description: "Build end-to-end applications with modern technologies.",
    learners: "9K+",
    badgeIcon: "💻",
    illustration: FullStackIllustration,
    path: "/ai-python-engineer",
  },
  {
    title: "Cyber Security",
    description: "Learn to protect, defend and build a safer digital world.",
    learners: "6K+",
    badgeIcon: "🛡️",
    illustration: CyberSecurityIllustration,
    isUpcoming: true,
    features: [
      "Ethical Hacking & Network Defense",
      "SOC Analyst Workflows & SIEM Tools",
      "Cloud Security & Hardening",
      "CEH & CompTIA Security+ Aligned",
    ],
  },
  {
    title: "App Development",
    description: "Create innovative mobile apps for the real world.",
    learners: "7K+",
    badgeIcon: "📱",
    illustration: AppDevelopmentIllustration,
    isUpcoming: true,
    features: [
      "Cross-Platform with Flutter & React Native",
      "iOS & Android Architecture & State Management",
      "Backend & Cloud API Integration",
      "Production App Store & Play Store Publishing",
    ],
  },
];

export default function CareerDomains({ onExplore }) {
  const [selectedUpcoming, setSelectedUpcoming] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleUpcoming = (domain) => {
    setSelectedUpcoming(domain);
    setFormData({ name: "", email: "", phone: "" });
    setSubmitted(false);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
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
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#ffffff] via-[#f5f8ff] to-[#eef5ff] px-4 py-14 sm:px-6 sm:py-16 lg:px-8">

      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-32 top-10 h-[400px] w-[400px] rounded-full bg-purple-200/25 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-20 h-[420px] w-[420px] rounded-full bg-blue-200/35 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[280px] w-[480px] rounded-full bg-cyan-100/25 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-[1220px]">

        {/* =========================================================
            EXACT ASYMMETRIC GRID:
            Row 1: Header (2 cols) | Digital Marketing (1 col) | Data Science (1 col)
            Row 2: AI Programs (1 col) | Full Stack (1 col) | Cyber Security (1 col) | App Dev (1 col)
            ========================================================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">

          {/* ====== HEADER BLOCK (SPANS 2 COLUMNS ON DESKTOP) ====== */}
          <div className="lg:col-span-2 flex flex-col justify-between p-1 sm:p-3 relative">
            
            <div>
              {/* Pill Badge */}
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-100/80 bg-blue-50 px-3.5 py-1.5 shadow-xs">
                <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#2563eb]">
                  <Target size={13} />
                </div>
                <span className="text-xs font-semibold text-[#2563eb] tracking-tight">
                  Find Your Perfect Path
                </span>
              </div>

              {/* Heading */}
              <h2 className="text-[32px] sm:text-[40px] lg:text-[44px] font-bold leading-[1.08] tracking-tight text-ink">
                Explore Top
                <br />
                <span className="text-[#2563eb]">
                  Career Domains
                </span>
              </h2>

              {/* Description */}
              <p className="mt-3.5 max-w-[480px] text-xs sm:text-sm leading-relaxed text-[#5c6578]">
                Discover career paths that truly resonate with your passion &amp; explore mentorship programs that align perfectly with you.
              </p>
            </div>

            {/* 3 Benefit Pills in a row */}
            <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 pt-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563eb]">
                  <GraduationCap size={18} />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-800">Industry-led</p>
                  <p className="text-[11px] text-[#5c6578] font-medium">Curriculum</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563eb]">
                  <BriefcaseBusiness size={17} />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-800">Real-world</p>
                  <p className="text-[11px] text-[#5c6578] font-medium">Projects</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[#2563eb]">
                  <Users size={18} />
                </div>
                <div className="leading-tight">
                  <p className="text-xs font-bold text-slate-800">1.5 Lakh+</p>
                  <p className="text-[11px] text-[#5c6578] font-medium">Learners Guided</p>
                </div>
              </div>
            </div>


          </div>

          {/* ====== ROW 1, COL 3: DIGITAL MARKETING ====== */}
          <DomainCard domain={domains[0]} onUpcoming={handleUpcoming} />

          {/* ====== ROW 1, COL 4: DATA SCIENCE & ANALYTICS ====== */}
          <DomainCard domain={domains[1]} onUpcoming={handleUpcoming} />

          {/* ====== ROW 2, COL 1: AI PROGRAMS ====== */}
          <DomainCard domain={domains[2]} onUpcoming={handleUpcoming} />

          {/* ====== ROW 2, COL 2: FULL STACK WITH AI ENGINEERING ====== */}
          <DomainCard domain={domains[3]} onUpcoming={handleUpcoming} />

          {/* ====== ROW 2, COL 3: CYBER SECURITY ====== */}
          <DomainCard domain={domains[4]} onUpcoming={handleUpcoming} />

          {/* ====== ROW 2, COL 4: APP DEVELOPMENT ====== */}
          <DomainCard domain={domains[5]} onUpcoming={handleUpcoming} />

        </div>

        {/* ====== BOTTOM CTA & DECORATIVE ELEMENTS ====== */}
        <div className="mt-10 flex items-center justify-center relative">

          {/* Center Pill Button */}
          <button
            type="button"
            onClick={onExplore}
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-tight text-white shadow-[0_10px_30px_rgba(37,99,235,0.28)] transition-all hover:shadow-[0_15px_35px_rgba(37,99,235,0.38)] hover:-translate-y-0.5 cursor-pointer"
          >
            <Target size={15} />
            <span>Your Dream Career Is Just a Click Away</span>
            <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
          </button>

          {/* Bottom-right 5x6 Dot Pattern */}
          <div className="absolute -bottom-2 right-2 hidden sm:grid grid-cols-6 gap-2.5 opacity-35">
            {Array.from({ length: 30 }).map((_, i) => (
              <span key={i} className="h-1.5 w-1.5 rounded-full bg-blue-400" />
            ))}
          </div>

        </div>

      </div>

      {/* Early Access / Upcoming Track Modal */}
      <AnimatePresence>
        {isModalOpen && selectedUpcoming && (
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
              {/* Header */}
              <div className="relative bg-gradient-to-r from-[#2563eb] to-[#1d4ed8] px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs text-xl">
                      {selectedUpcoming.badgeIcon}
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        Upcoming Career Track
                      </span>
                      <h3 className="text-lg font-bold leading-tight mt-0.5">
                        {selectedUpcoming.title}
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
                      Enrollment for this specialized cohort opens soon. Join the priority waitlist to unlock early-bird fee discounts and immediate access to the syllabus overview.
                    </p>

                    {/* Features overview */}
                    <div className="mt-4 rounded-2xl bg-blue-50/50 border border-blue-100/70 p-4 space-y-2">
                      <p className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                        Curriculum Highlights:
                      </p>
                      {selectedUpcoming.features?.map((feat, i) => (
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
                          placeholder="e.g. Ananya Roy"
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Email Address
                          </label>
                          <input
                            type="email"
                            required
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="ananya@example.com"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+91 98765 43210"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loading}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3 text-xs sm:text-sm font-semibold tracking-tight shadow-md shadow-blue-500/25 transition-all cursor-pointer hover:-translate-y-0.5 active:scale-98 disabled:opacity-70"
                      >
                        {loading ? (
                          <span>Adding to Waitlist...</span>
                        ) : (
                          <>
                            <Bell className="h-4 w-4" />
                            <span>Join Priority Waitlist & Get Syllabus</span>
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-center text-[#5c6578]">
                        ✨ Early-bird priority • 30% scholarship allocation when live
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
                        You are on the Priority List! 🚀
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#5c6578]">
                        Thank you, <strong className="text-slate-900">{formData.name}</strong>! We have registered <strong className="text-slate-900">{formData.email}</strong> for early access to the upcoming <strong className="text-slate-900">{selectedUpcoming.title}</strong> cohort.
                      </p>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3 text-xs sm:text-sm font-semibold tracking-tight shadow-md shadow-blue-500/25 transition-all cursor-pointer hover:-translate-y-0.5"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Done</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          closeModal();
                          onExplore();
                        }}
                        className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Browse Currently Active Programs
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