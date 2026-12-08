import React, { useState } from "react";
import {
  Play,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Award,
  CalendarDays,
  Clock3,
  Video,
  BadgeCheck,
  ShieldCheck,
  X,
  CheckCircle2,
  Sparkles,
  Calendar,
  Bell,
  Phone,
  Mail,
  User,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

/* =========================================================
   COMPACT 3D-STYLED ILLUSTRATIONS MATCHING REFERENCE SCREENSHOT
   ========================================================= */

function EthicalHackerBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Ambient green glow */}
      <div className="absolute left-1/4 top-4 h-32 w-32 rounded-full bg-emerald-500/20 blur-2xl" />

      {/* Cyber Shield with Padlock */}
      <svg
        viewBox="0 0 200 200"
        className="absolute left-3 top-1 h-32 w-32 opacity-80"
        fill="none"
      >
        <defs>
          <filter id="glow-green" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <path
          d="M100 20 L160 45 C 160 120, 100 170, 100 170 C 100 170, 40 120, 40 45 Z"
          stroke="#10b981"
          strokeWidth="3.5"
          filter="url(#glow-green)"
          fill="#064e3b"
          fillOpacity="0.25"
        />
        <path
          d="M86 95 V 82 A 14 14 0 0 1 114 82 V 95"
          stroke="#a7f3d0"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <rect x="78" y="95" width="44" height="34" rx="8" fill="#10b981" />
        <circle cx="100" cy="110" r="4" fill="#022c22" />
        <path d="M98 112 L102 112 L102 120 L98 120 Z" fill="#022c22" />
      </svg>
    </div>
  );
}

function AISpecialistBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Ambient violet glow */}
      <div className="absolute left-1/4 top-4 h-32 w-32 rounded-full bg-purple-500/25 blur-2xl" />

      {/* 3D Glowing AI Cube */}
      <svg
        viewBox="0 0 200 200"
        className="absolute left-3 top-1 h-32 w-32 opacity-85"
        fill="none"
      >
        <defs>
          <linearGradient id="ai-cube-front" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#3b82f6" />
            <stop offset="1" stopColor="#1d4ed8" />
          </linearGradient>
          <filter id="glow-purple" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <ellipse cx="100" cy="165" rx="55" ry="14" fill="#1e1b4b" opacity="0.6" />
        <rect
          x="55"
          y="70"
          width="90"
          height="85"
          rx="20"
          fill="url(#ai-cube-front)"
          filter="url(#glow-purple)"
          stroke="#93c5fd"
          strokeWidth="1.5"
        />
        <text
          x="100"
          y="128"
          textAnchor="middle"
          fill="white"
          fontSize="40"
          fontWeight="900"
          fontFamily="sans-serif"
          letterSpacing="1"
        >
          AI
        </text>
        <g transform="translate(30, 60)">
          <rect
            width="20"
            height="20"
            rx="5"
            fill="#818cf8"
            fillOpacity="0.4"
            stroke="#a5b4fc"
            strokeWidth="1"
          />
          <circle cx="10" cy="10" r="3.5" fill="#e0e7ff" />
        </g>
        <g transform="translate(150, 75)">
          <rect
            width="22"
            height="22"
            rx="6"
            fill="#c084fc"
            fillOpacity="0.4"
            stroke="#e9d5ff"
            strokeWidth="1"
          />
          <circle cx="8" cy="11" r="2" fill="white" />
          <circle cx="14" cy="11" r="2" fill="white" />
        </g>
      </svg>
    </div>
  );
}

function DataAnalystBackdrop() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {/* Ambient cyan glow */}
      <div className="absolute left-1/4 top-4 h-32 w-32 rounded-full bg-cyan-500/25 blur-2xl" />

      {/* 3D Bar Chart & Analytics Panel */}
      <svg
        viewBox="0 0 220 200"
        className="absolute left-2 top-1 h-32 w-36 opacity-85"
        fill="none"
      >
        <defs>
          <linearGradient id="bar-grad" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#0284c7" />
          </linearGradient>
          <filter id="glow-cyan" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        <rect
          x="25"
          y="45"
          width="160"
          height="110"
          rx="16"
          fill="#082f49"
          fillOpacity="0.5"
          stroke="#0ea5e9"
          strokeWidth="1.2"
          strokeOpacity="0.4"
        />
        <line
          x1="35"
          y1="80"
          x2="175"
          y2="80"
          stroke="#38bdf8"
          strokeOpacity="0.15"
          strokeDasharray="3 3"
        />
        <line
          x1="35"
          y1="115"
          x2="175"
          y2="115"
          stroke="#38bdf8"
          strokeOpacity="0.15"
          strokeDasharray="3 3"
        />

        <rect
          x="42"
          y="110"
          width="16"
          height="35"
          rx="4"
          fill="url(#bar-grad)"
          filter="url(#glow-cyan)"
        />
        <rect
          x="66"
          y="95"
          width="16"
          height="50"
          rx="4"
          fill="url(#bar-grad)"
          filter="url(#glow-cyan)"
        />
        <rect
          x="90"
          y="80"
          width="16"
          height="65"
          rx="4"
          fill="url(#bar-grad)"
          filter="url(#glow-cyan)"
        />
        <rect
          x="114"
          y="65"
          width="16"
          height="80"
          rx="4"
          fill="url(#bar-grad)"
          filter="url(#glow-cyan)"
        />
        <rect
          x="138"
          y="52"
          width="16"
          height="93"
          rx="4"
          fill="url(#bar-grad)"
          filter="url(#glow-cyan)"
        />
      </svg>
    </div>
  );
}

/* =========================================================
   MASTERCLASSES DATA
   ========================================================= */

const masterclasses = [
  {
    titleTop: "Become Next-Generation",
    title: "Ethical Hacker",
    titleBottom: "with AI",
    description:
      "Learn real-world hacking techniques and cyber security using AI tools.",
    date: "19th Sept, Sat",
    time: "7:00PM - 8:30PM (IST)",
    mentor: "Ankur Joshi",
    mentorRole: "Cybersecurity Professional",
    experience: "Experience : 5+ years",
    image: "/mentors/m1.jpg",
    Backdrop: EthicalHackerBackdrop,
    theme: {
      card: "from-[#021810] via-[#042417] to-[#011009]",
      badge: "bg-[#0d3d2a] text-[#34d399]",
      titleColor: "text-white italic",
      bottomColor: "text-[#10b981] italic",
    },
  },
  {
    titleTop: "How to Become an",
    title: "AI Specialist",
    titleBottom: "at Your Work",
    description:
      "Learn practical AI skills and tools to accelerate your career.",
    date: "22nd Sept, Tue",
    time: "8:00PM - 9:30PM",
    mentor: "Naveen Verma",
    mentorRole: "Sr. Digital Marketing Mentor",
    experience: "WsCube Tech",
    image: "/mentors/m3.jpg",
    Backdrop: AISpecialistBackdrop,
    theme: {
      card: "from-[#0e003b] via-[#14004f] to-[#070024]",
      badge: "bg-[#2f1068] text-[#c084fc]",
      titleColor: "text-[#f472b6]",
      bottomColor: "text-white",
    },
  },
  {
    titleTop: "How to Get a",
    title: "₹10-20 LPA Job as a",
    titleBottom: "Data Analyst",
    description:
      "Learn in-demand data analytics skills and get job-ready.",
    date: "24th Sept, Thu",
    time: "7:30PM - 9:00PM",
    mentor: "Ayushi Jain",
    mentorRole: "Lead Data Analyst",
    experience: "5+ years of Exp.",
    image: "/mentors/m4.jpg",
    Backdrop: DataAnalystBackdrop,
    theme: {
      card: "from-[#001c45] via-[#00275e] to-[#00112c]",
      badge: "bg-[#0b386b] text-[#38bdf8]",
      titleColor: "text-white",
      bottomColor: "text-[#06b6d4]",
    },
  },
];

function MasterclassCard({ item, onSelect }) {
  const Backdrop = item.Backdrop;

  return (
    <div
      onClick={onSelect}
      className={`
        group relative flex h-[390px] sm:h-[395px] flex-col overflow-hidden rounded-[22px]
        border border-white/10 bg-gradient-to-b ${item.theme.card}
        shadow-[0_15px_40px_rgba(10,25,60,0.18)] transition-all duration-300
        hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(10,25,60,0.26)]
        cursor-pointer
      `}
    >
      {/* Top row badges */}
      <div className="flex items-center justify-between px-3.5 sm:px-4 pt-3 z-20">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[8.5px] font-bold tracking-wider ${item.theme.badge}`}
        >
          MASTERCLASS
        </span>

        <div className="flex items-center gap-1 text-[9px] font-medium text-white/80">
          <Award size={11} className="text-amber-300" />
          <span>Certificate Provided</span>
        </div>
      </div>

      {/* Header Titles */}
      <div className="px-3.5 sm:px-4 pt-2 z-20">
        <p className="text-[11px] font-medium text-slate-300 leading-tight">
          {item.titleTop}
        </p>

        <h3
          className={`mt-0.5 text-[17px] sm:text-[19px] font-black leading-tight tracking-[-0.03em] ${item.theme.titleColor}`}
        >
          {item.title}
        </h3>

        <h4
          className={`text-[17px] sm:text-[19px] font-black leading-tight tracking-[-0.03em] ${item.theme.bottomColor}`}
        >
          {item.titleBottom}
        </h4>

        <p className="mt-1 text-[10px] leading-relaxed text-white/65 line-clamp-2">
          {item.description}
        </p>
      </div>

      {/* Date & Time Capsule */}
      <div className="mx-3.5 sm:mx-4 mt-2 flex items-center justify-between rounded-full bg-white px-3 py-1 text-[9px] font-bold text-slate-800 shadow-sm z-20">
        <div className="flex items-center gap-1">
          <CalendarDays size={11} className="text-slate-600" />
          <span>{item.date}</span>
        </div>
        <span className="text-slate-300 font-light">|</span>
        <div className="flex items-center gap-1">
          <Clock3 size={11} className="text-slate-600" />
          <span>{item.time}</span>
        </div>
      </div>

      {/* Middle Visual & Mentor Portrait */}
      <div className="relative mt-1.5 flex-1 min-h-[160px] w-full overflow-hidden">
        {/* Custom Glowing 3D Vector Graphic Backdrop */}
        <Backdrop />

        {/* Mentor Photo in Foreground with soft vignette mask */}
        <div className="absolute bottom-0 right-0 z-10 h-full w-[58%] sm:w-[62%] overflow-hidden flex items-end justify-end">
          <img
            src={item.image}
            alt={item.mentor}
            onError={(e) => {
              e.currentTarget.src = "/mentors/m1.jpg";
            }}
            style={{
              maskImage:
                "radial-gradient(ellipse at 50% 45%, black 45%, transparent 75%)",
              WebkitMaskImage:
                "radial-gradient(ellipse at 50% 45%, black 45%, transparent 75%)",
            }}
            className="
              h-full w-full
              object-cover object-top
              transition-transform duration-500
              group-hover:scale-105
            "
          />
        </div>
      </div>

      {/* Mentor Footer */}
      <div className="relative z-20 flex items-center justify-between border-t border-white/10 bg-black/60 px-3.5 sm:px-4 py-2.5 backdrop-blur-xl">
        <div>
          <p className="text-[8px] font-medium text-white/50 leading-none">Mentored by</p>
          <p className="text-[12px] font-bold text-white leading-tight mt-0.5">
            {item.mentor}
          </p>
        </div>

        <div className="h-6 w-px bg-white/15" />

        <div className="max-w-[130px] text-right sm:text-left">
          <p className="text-[8.5px] font-medium leading-tight text-white/75">
            {item.mentorRole}
          </p>
          <p className="text-[8px] font-semibold text-white/50 mt-0.5">
            {item.experience}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FreeMasterclasses({ onExplore }) {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMasterclass, setSelectedMasterclass] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSelectMasterclass = (item) => {
    setSelectedMasterclass(item);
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
    }, 450);
  };

  const nextSlide = () => {
    setActiveTab((prev) => (prev + 1) % masterclasses.length);
  };

  const prevSlide = () => {
    setActiveTab((prev) => (prev === 0 ? masterclasses.length - 1 : prev - 1));
  };

  return (
    <section
      id="free-masterclasses"
      className="relative overflow-hidden bg-gradient-to-b from-[#ffffff] via-[#f7faff] to-[#eef4ff] py-12 sm:py-16 lg:py-20"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute -left-20 top-0 h-[380px] w-[380px] rounded-full bg-blue-200/35 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 top-20 h-[420px] w-[420px] rounded-full bg-purple-200/30 blur-[100px]" />
      <div className="pointer-events-none absolute bottom-0 left-1/3 h-[320px] w-[320px] rounded-full bg-cyan-100/30 blur-[90px]" />

      <div className="relative z-10 mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">

        {/* TWO-COLUMN DESKTOP LAYOUT (LEFT HERO + RIGHT 3-CARD ROW) */}
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[300px_1fr] xl:grid-cols-[330px_1fr] xl:gap-10">

          {/* LEFT COLUMN: HERO CONTENT */}
          <div className="relative z-10">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-100/80 bg-blue-50 px-3.5 py-1.5 shadow-xs">
              <div className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-[#2563eb] text-white">
                <Play size={9} fill="white" />
              </div>
              <span className="text-xs font-semibold text-[#2563eb] tracking-tight">
                Learn from Industry Experts
              </span>
            </div>

            {/* Main Heading */}
            <h2 className="mt-4 text-[32px] sm:text-[38px] lg:text-[42px] font-bold leading-[1.08] tracking-tight text-ink">
              Free
              <br />
              <span className="text-[#2563eb]">
                Masterclasses
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3.5 max-w-[320px] text-xs leading-relaxed text-[#5c6578]">
              Expert-led, interactive live sessions designed to deepen your
              knowledge and skills in your chosen domain of interest.
            </p>

            {/* 3 Feature Pills in a Row */}
            <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Live Sessions */}
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                  <Video size={15} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-ink leading-tight">
                    Live Sessions
                  </p>
                  <p className="text-[9px] font-medium text-[#5c6578] mt-0.5">
                    Learn in real-time
                  </p>
                </div>
              </div>

              {/* Certificates */}
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                  <BadgeCheck size={15} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-ink leading-tight">
                    Certificates
                  </p>
                  <p className="text-[9px] font-medium text-[#5c6578] mt-0.5">
                    On completion
                  </p>
                </div>
              </div>

              {/* Industry Experts */}
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-[#2563eb]">
                  <ShieldCheck size={15} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-ink leading-tight">
                    Industry Experts
                  </p>
                  <p className="text-[9px] font-medium text-[#5c6578] mt-0.5">
                    From top companies
                  </p>
                </div>
              </div>
            </div>

            {/* Actions: Prev / Next Buttons + See all masterclasses */}
            <div className="mt-6 flex items-center gap-2.5 sm:gap-3">
              <button
                type="button"
                onClick={prevSlide}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#2563eb] shadow-xs transition-all hover:bg-blue-50 hover:-translate-x-0.5 cursor-pointer"
                aria-label="Previous masterclass"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={nextSlide}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/80 bg-white text-[#2563eb] shadow-xs transition-all hover:bg-blue-50 hover:translate-x-0.5 cursor-pointer"
                aria-label="Next masterclass"
              >
                <ArrowRight size={16} />
              </button>

              <button
                type="button"
                onClick={() => handleSelectMasterclass(masterclasses[activeTab])}
                className="group flex items-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] px-5 py-2.5 text-xs font-semibold tracking-tight text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <span>See all masterclasses</span>
                <ArrowRight
                  size={14}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
            </div>

          </div>

          {/* RIGHT COLUMN: ALL 3 CARDS SIDE BY SIDE (COMPACT) */}
          <div className="relative">
            {/* 3-Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-5">
              {masterclasses.map((item) => (
                <MasterclassCard
                  key={item.title}
                  item={item}
                  onSelect={() => handleSelectMasterclass(item)}
                />
              ))}
            </div>

            {/* Bottom Row: Slide Indicators + Floating Learners Pill */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Pagination indicators */}
              <div className="flex items-center gap-1.5 sm:ml-[35%]">
                <span
                  onClick={() => {
                    setActiveTab(0);
                    handleSelectMasterclass(masterclasses[0]);
                  }}
                  className={`cursor-pointer transition-all ${
                    activeTab === 0
                      ? "h-1.5 w-6 rounded-full bg-[#1d5bf5]"
                      : "h-1.5 w-2 rounded-full bg-slate-300"
                  }`}
                />
                <span
                  onClick={() => {
                    setActiveTab(1);
                    handleSelectMasterclass(masterclasses[1]);
                  }}
                  className={`cursor-pointer transition-all ${
                    activeTab === 1
                      ? "h-1.5 w-6 rounded-full bg-[#1d5bf5]"
                      : "h-1.5 w-2 rounded-full bg-slate-300"
                  }`}
                />
                <span
                  onClick={() => {
                    setActiveTab(2);
                    handleSelectMasterclass(masterclasses[2]);
                  }}
                  className={`cursor-pointer transition-all ${
                    activeTab === 2
                      ? "h-1.5 w-6 rounded-full bg-[#1d5bf5]"
                      : "h-1.5 w-2 rounded-full bg-slate-300"
                  }`}
                />
              </div>

              {/* Floating Learners Card */}
              <div
                onClick={() => handleSelectMasterclass(masterclasses[activeTab])}
                className="flex items-center gap-2.5 rounded-full border border-white/90 bg-white/95 px-3.5 py-1.5 shadow-[0_8px_30px_rgba(20,50,120,0.08)] backdrop-blur-md cursor-pointer hover:border-blue-200 transition-all hover:-translate-y-0.5"
              >
                <div className="flex -space-x-1.5 overflow-hidden">
                  <img
                    className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover"
                    src="/mentors/m1.jpg"
                    alt=""
                  />
                  <img
                    className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover"
                    src="/mentors/m3.jpg"
                    alt=""
                  />
                  <img
                    className="inline-block h-7 w-7 rounded-full ring-2 ring-white object-cover"
                    src="/mentors/m4.jpg"
                    alt=""
                  />
                </div>
                <div className="leading-tight">
                  <p className="text-[11.5px] font-bold text-ink">
                    10K+{" "}
                    <span className="font-semibold text-[#2563eb]">Learners</span>
                  </p>
                  <p className="text-[9px] font-medium text-[#5c6578]">
                    Already joined our masterclasses
                  </p>
                </div>
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 ml-1">
                  <ArrowUpRight size={13} />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Masterclass Seat Reservation Modal */}
      <AnimatePresence>
        {isModalOpen && selectedMasterclass && (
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
              <div className="relative bg-gradient-to-r from-[#0b1329] via-[#12234e] to-[#0f172a] px-6 py-5 text-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-500/20 text-[#60a5fa] border border-blue-400/30">
                      <Play className="h-4 w-4 fill-[#60a5fa]" />
                    </div>
                    <div>
                      <span className="inline-block rounded-full bg-blue-500/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-200">
                        Live Masterclass
                      </span>
                      <h3 className="text-base sm:text-lg font-bold leading-tight mt-0.5">
                        {selectedMasterclass.titleTop} {selectedMasterclass.title} {selectedMasterclass.titleBottom}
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

                {/* Session Meta Bar */}
                <div className="mt-4 flex flex-wrap items-center gap-3 pt-3 border-t border-white/10 text-xs">
                  <div className="flex items-center gap-1.5 text-blue-200">
                    <CalendarDays className="h-3.5 w-3.5" />
                    <span>{selectedMasterclass.date}</span>
                  </div>
                  <span className="text-white/30">•</span>
                  <div className="flex items-center gap-1.5 text-blue-200">
                    <Clock3 className="h-3.5 w-3.5" />
                    <span>{selectedMasterclass.time}</span>
                  </div>
                  <span className="text-white/30">•</span>
                  <div className="flex items-center gap-1 text-emerald-400 font-semibold">
                    <Award className="h-3.5 w-3.5" />
                    <span>Certificate Included</span>
                  </div>
                </div>
              </div>

              {/* Body */}
              <div className="p-6">
                {!submitted ? (
                  <>
                    {/* Mentor preview */}
                    <div className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-3.5 mb-4">
                      <img
                        src={selectedMasterclass.image}
                        alt={selectedMasterclass.mentor}
                        className="h-11 w-11 rounded-full object-cover border border-slate-200 bg-white"
                        onError={(e) => {
                          e.currentTarget.src = "/mentors/m1.jpg";
                        }}
                      />
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Session Instructor
                        </p>
                        <h4 className="text-sm font-bold text-slate-900 leading-tight">
                          {selectedMasterclass.mentor}
                        </h4>
                        <p className="text-xs text-slate-600 truncate mt-0.5">
                          {selectedMasterclass.mentorRole} • {selectedMasterclass.experience}
                        </p>
                      </div>
                    </div>

                    {/* Registration Form */}
                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          Full Name
                        </label>
                        <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          placeholder="e.g. Priya Sharma"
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
                            placeholder="priya@example.com"
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#2563eb] focus:outline-hidden focus:ring-2 focus:ring-blue-100"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            Phone / WhatsApp (Optional)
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
                          <span>Reserving Your Seat...</span>
                        ) : (
                          <>
                            <Sparkles className="h-4 w-4" />
                            <span>Reserve Free Masterclass Seat</span>
                          </>
                        )}
                      </button>

                      <p className="text-[11px] text-center text-[#5c6578]">
                        🎉 Zero fees. Live Q&A included. Joining link sent immediately.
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
                        Seat Reserved Successfully! 🎟️
                      </h4>
                      <p className="mt-1 text-xs sm:text-sm text-[#5c6578]">
                        Great to have you, <strong className="text-slate-900">{formData.name}</strong>! Your seat for <strong className="text-slate-900">{selectedMasterclass.title}</strong> is locked.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-emerald-100 bg-emerald-50/50 p-4 text-left space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-900">Live Date:</span>
                        <span className="text-emerald-800 font-bold">{selectedMasterclass.date}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-900">Session Time:</span>
                        <span className="text-emerald-800 font-bold">{selectedMasterclass.time}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-emerald-900">Joining Link:</span>
                        <span className="text-emerald-800">Sent to {formData.email}</span>
                      </div>
                    </div>

                    <div className="space-y-2 pt-2">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white py-3 text-xs sm:text-sm font-semibold tracking-tight shadow-md shadow-blue-500/25 transition-all cursor-pointer hover:-translate-y-0.5"
                      >
                        <CheckCircle2 className="h-4 w-4" />
                        <span>Done & Close</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          closeModal();
                          onExplore();
                        }}
                        className="w-full rounded-xl border border-slate-200 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        Explore Full AlignGrad Programs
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