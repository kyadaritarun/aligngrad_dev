import { useState } from 'react'
import { CheckCircle2, Award, ArrowUpRight, Sparkles } from 'lucide-react'

// 24 Unique Students Placed into Top Companies and Roles
const column1Students = [
  {
    name: 'Ananya Sharma',
    role: 'Data Analyst',
    company: 'Deloitte',
    brandColor: '#86BC25',
    package: '₹6.5 LPA',
    avatar: '/hero/da-placed-1.jpg',
    tag: 'Career Switch',
  },
  {
    name: 'Rahul Mehta',
    role: 'BI & SQL Specialist',
    company: 'Amazon',
    brandColor: '#FF9900',
    package: '₹8.2 LPA',
    avatar: '/hero/da-placed-2.jpg',
    tag: 'Full-time',
  },
  {
    name: 'Pooja Verma',
    role: 'Business Analyst',
    company: 'Accenture',
    brandColor: '#A100FF',
    package: '₹6.0 LPA',
    avatar: '/hero/da-student-female.jpg',
    tag: 'Analytics Team',
  },
  {
    name: 'Karthik Nair',
    role: 'Data Analyst',
    company: 'Swiggy',
    brandColor: '#FC8019',
    package: '₹7.0 LPA',
    avatar: '/hero/da-student-male.jpg',
    tag: 'Growth Ops',
  },
  {
    name: 'Sneha Iyer',
    role: 'Junior Data Analyst',
    company: 'Flipkart',
    brandColor: '#2874F0',
    package: '₹5.8 LPA',
    avatar: '/mentors/m2.jpg',
    tag: 'Supply Chain',
  },
  {
    name: 'Arjun Patel',
    role: 'BI Developer',
    company: 'Fractal Analytics',
    brandColor: '#E63946',
    package: '₹7.5 LPA',
    avatar: '/mentors/m1.jpg',
    tag: 'Power BI / SQL',
  },
  {
    name: 'Divya Rao',
    role: 'Business Analyst',
    company: 'Infosys',
    brandColor: '#007CC3',
    package: '₹5.5 LPA',
    avatar: '/mentors/m4.jpg',
    tag: 'Enterprise BI',
  },
  {
    name: 'Rohan Gupta',
    role: 'Tableau Specialist',
    company: 'TCS',
    brandColor: '#002B49',
    package: '₹5.2 LPA',
    avatar: '/mentors/m3.jpg',
    tag: 'Data Viz',
  },
]

const column2Students = [
  {
    name: 'Priya Nambiar',
    role: 'Data Analyst',
    company: 'KPMG',
    brandColor: '#00338D',
    package: '₹6.8 LPA',
    avatar: '/programs/data-analytics.jpg',
    tag: 'Audit Analytics',
  },
  {
    name: 'Vikram Singh',
    role: 'Power BI Analyst',
    company: 'Capgemini',
    brandColor: '#0070AD',
    package: '₹6.2 LPA',
    avatar: '/mentors/m5.jpg',
    tag: 'Full-time',
  },
  {
    name: 'Neha Joshi',
    role: 'Marketing Analyst',
    company: 'Zomato',
    brandColor: '#CB202D',
    package: '₹6.5 LPA',
    avatar: '/programs/digital-marketing.jpg',
    tag: 'Consumer Data',
  },
  {
    name: 'Siddharth Roy',
    role: 'Data Consultant',
    company: 'EY',
    brandColor: '#FFE600',
    package: '₹8.0 LPA',
    avatar: '/masterclasses/data-analyst.jpg',
    tag: 'Strategy & Ops',
  },
  {
    name: 'Meera Kulkarni',
    role: 'Analytics Specialist',
    company: 'PwC',
    brandColor: '#D04A02',
    package: '₹7.2 LPA',
    avatar: '/mentors/m6.jpg',
    tag: 'Risk Analytics',
  },
  {
    name: 'Aditya Das',
    role: 'Data Analyst',
    company: 'Mu Sigma',
    brandColor: '#2B547E',
    package: '₹6.0 LPA',
    avatar: '/masterclasses/ai-specialist.jpg',
    tag: 'Decision Sci.',
  },
  {
    name: 'Tanvi Reddy',
    role: 'BI & Reporting',
    company: 'Paytm',
    brandColor: '#00BAF2',
    package: '₹6.4 LPA',
    avatar: '/banner/live-class.jpg',
    tag: 'FinTech Data',
  },
  {
    name: 'Varun Sen',
    role: 'Business Analyst',
    company: 'Wipro',
    brandColor: '#8C1D40',
    package: '₹5.6 LPA',
    avatar: '/masterclasses/ethical-hacker.jpg',
    tag: 'Data Ops',
  },
]

const column3Students = [
  {
    name: 'Shruti Menon',
    role: 'Data Analyst',
    company: 'ZS Associates',
    brandColor: '#005A9C',
    package: '₹7.8 LPA',
    avatar: '/banner/practice.jpg',
    tag: 'Pharma Analytics',
  },
  {
    name: 'Aakash Malhotra',
    role: 'Product Analyst',
    company: 'Cognizant',
    brandColor: '#1F4E79',
    package: '₹6.2 LPA',
    avatar: '/banner/anytime.jpg',
    tag: 'Product Metrics',
  },
  {
    name: 'Ritu Saxena',
    role: 'Junior Analyst',
    company: 'Uptrix',
    brandColor: '#0EA5E9',
    package: '₹5.4 LPA',
    avatar: '/hero/da-placed-1.jpg',
    tag: 'Internship → PPO',
  },
  {
    name: 'Manish Chawla',
    role: 'Data Operations',
    company: 'HCL Tech',
    brandColor: '#005596',
    package: '₹5.0 LPA',
    avatar: '/hero/da-placed-2.jpg',
    tag: 'Full-time',
  },
  {
    name: 'Kavita Pillai',
    role: 'Data Analyst',
    company: 'Genpact',
    brandColor: '#333333',
    package: '₹5.8 LPA',
    avatar: '/mentors/m4.jpg',
    tag: 'Client Insights',
  },
  {
    name: 'Deepak Varma',
    role: 'BI Analyst',
    company: 'L&T Infotech',
    brandColor: '#004C87',
    package: '₹6.6 LPA',
    avatar: '/mentors/m3.jpg',
    tag: 'SQL & Dashboards',
  },
  {
    name: 'Ishita Sen',
    role: 'Analytics Assoc.',
    company: 'Tech Mahindra',
    brandColor: '#E31837',
    package: '₹5.5 LPA',
    avatar: '/mentors/m2.jpg',
    tag: 'Cloud Analytics',
  },
  {
    name: 'Kunal Bhatia',
    role: 'Data Analyst',
    company: 'Mphasis',
    brandColor: '#F58220',
    package: '₹5.7 LPA',
    avatar: '/mentors/m1.jpg',
    tag: 'Data Cleaning',
  },
]

function StudentPlacementCard({ student }) {
  return (
    <div className="group relative bg-white/95 hover:bg-white border border-slate-200/80 hover:border-blue-400 rounded-xl p-2.5 sm:p-3 shadow-[0_2px_8px_-2px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_24px_-6px_rgba(37,99,235,0.18)] transition-all duration-300 transform hover:-translate-y-0.5 select-none">
      {/* Student Profile Row */}
      <div className="flex items-center gap-2.5">
        <div className="relative shrink-0">
          <img
            src={student.avatar}
            alt={`${student.name} - ${student.role}`}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover object-top ring-2 ring-emerald-500/25 group-hover:ring-blue-500/40 transition-all"
            width="40"
            height="40"
            loading="lazy"
          />
          <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-500 text-white flex items-center justify-center ring-1.5 ring-white">
            <CheckCircle2 className="w-2.5 h-2.5 text-white" strokeWidth={3} />
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[12px] sm:text-[12.5px] font-bold text-slate-900 truncate tracking-tight">
              {student.name}
            </span>
            <span className="inline-flex items-center gap-0.5 text-[9px] font-semibold text-emerald-700 bg-emerald-50 px-1.5 py-0.2 rounded shrink-0">
              Placed
            </span>
          </div>
          <div className="text-[10.5px] sm:text-[11px] font-medium text-blue-700 truncate">
            {student.role}
          </div>
        </div>
      </div>

      {/* Outcome / Company Footer */}
      <div className="mt-2 pt-1.5 border-t border-slate-100 flex items-center justify-between text-[10px]">
        <div className="flex items-center gap-1.5 truncate">
          <span className="text-slate-400 text-[9px] font-medium uppercase tracking-wider">
            at
          </span>
          <span className="font-bold text-slate-800 truncate tracking-tight">
            {student.company}
          </span>
        </div>
        <span className="font-bold text-slate-600 bg-slate-100/80 px-1.5 py-0.5 rounded text-[9.5px] shrink-0">
          {student.package}
        </span>
      </div>
    </div>
  )
}

export default function HeroLearnersVisual() {
  return (
    <div
      className="da-hero-placement-root relative w-full"
      aria-label="AlignGrad 20+ Students Placement Showcase"
    >
      {/* Background Glow Halos */}
      <div
        className="absolute -top-6 -left-6 w-56 h-56 rounded-full bg-blue-500/10 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-6 -right-6 w-56 h-56 rounded-full bg-sky-400/12 blur-3xl pointer-events-none -z-10"
        aria-hidden="true"
      />

      {/* Floating Status Pill Header */}
      <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 pointer-events-none w-max max-w-[90%]">
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-[0_8px_20px_-4px_rgba(15,23,42,0.12)] border border-slate-200/90 ring-1 ring-slate-900/5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <span className="text-[11px] sm:text-[11.5px] font-bold text-slate-800 tracking-tight">
            850+ Students Placed
          </span>
          <span className="text-slate-300">·</span>
          <div className="flex items-center gap-1 text-amber-600 font-bold text-[10.5px]">
            <Award className="w-3.5 h-3.5 fill-amber-400" />
            <span>Top Companies</span>
          </div>
        </div>
      </div>

      {/* Infinite 3-Column Placement Stream (24+ Students) */}
      <div className="da-hero-placement-stream pt-7 pb-4">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2 sm:gap-2.5 h-full">
          {/* Column 1: Flows Upwards */}
          <div className="da-marquee-track-up">
            {[...column1Students, ...column1Students].map((student, idx) => (
              <StudentPlacementCard key={`col1-${idx}`} student={student} />
            ))}
          </div>

          {/* Column 2: Flows Downwards */}
          <div className="da-marquee-track-down">
            {[...column2Students, ...column2Students].map((student, idx) => (
              <StudentPlacementCard key={`col2-${idx}`} student={student} />
            ))}
          </div>

          {/* Column 3: Flows Upwards (Hidden on very narrow mobile screens for perfect balance) */}
          <div className="da-marquee-track-up-alt hidden md:flex">
            {[...column3Students, ...column3Students].map((student, idx) => (
              <StudentPlacementCard key={`col3-${idx}`} student={student} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
