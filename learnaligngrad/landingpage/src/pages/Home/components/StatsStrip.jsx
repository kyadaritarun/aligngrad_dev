const partners = [
  {
    name: 'Google',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          fill="#4285F4"
          d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
        />
        <path
          fill="#34A853"
          d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
        />
        <path
          fill="#FBBC05"
          d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.14-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.97 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
        />
        <path
          fill="#EA4335"
          d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
        />
      </svg>
    ),
  },
  {
    name: 'IBM',
    icon: (
      <svg viewBox="0 0 32 14" className="h-3.5 w-auto shrink-0" fill="#1F70C1" aria-hidden="true">
        <path d="M0 0h8v1.3H0zm10 0h10.5v1.3H10zm12.5 0h3.5v1.3H22.5zm6 0h3.5v1.3H28.5zM0 1.8h8v1.3H0zm10 0h10.8v1.3H10zm12.5 0h3.8v1.3H22.5zm5.5 0h4v1.3H28zM2.5 3.6h3v1.3h-3zm7.5 0h11v1.3H10zm12.5 0h4.2v1.3H22.5zm5 0h4.5v1.3H27.5zM2.5 5.4h3v1.3h-3zm7.5 0h8.5v1.3H10zm12.5 0h4.6v1.3H22.5zm4.6 0h4.9v1.3H27.1zM2.5 7.2h3v1.3h-3zm7.5 0h8.5v1.3H10zm12.5 0h3v1.3H22.5zm3.5 0h3v1.3H26zm3.5 0h3v1.3H29.5zM2.5 9h3v1.3h-3zm7.5 0h11V10.3H10zm12.5 0h3v1.3H22.5zm3 0h4.2v1.3H25.5zm4.7 0h2.8v1.3H30.2zM0 10.8h8v1.3H0zm10 0h10.8v1.3H10zm12.5 0h3v1.3H22.5zm6.5 0h3v1.3H29zM0 12.6h8V14H0zm10 0h10.5V14H10zm12.5 0h3.2V14H22.5zm6.3 0h3.2V14H28.8z" />
      </svg>
    ),
  },
  {
    name: 'Microsoft',
    icon: (
      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5 shrink-0" aria-hidden="true">
        <rect x="1.5" y="1.5" width="9.8" height="9.8" fill="#F25022" />
        <rect x="12.7" y="1.5" width="9.8" height="9.8" fill="#7FBA00" />
        <rect x="1.5" y="12.7" width="9.8" height="9.8" fill="#00A4EF" />
        <rect x="12.7" y="12.7" width="9.8" height="9.8" fill="#FFB900" />
      </svg>
    ),
  },
  {
    name: 'University of Illinois',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          d="M4.5 3h15v4h-3.8v10h3.8v4h-15v-4h3.8V7H4.5V3z"
          fill="#FF5F05"
          stroke="#13294B"
          strokeWidth="1.5"
          strokeLinejoin="miter"
        />
      </svg>
    ),
  },
  {
    name: 'OpenAI',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-slate-900" fill="currentColor" aria-hidden="true">
        <path d="M22.28 9.82a6 6 0 0 0-.52-4.91 6.05 6.05 0 0 0-6.51-2.9 6.07 6.07 0 0 0-4.98 2.17 6 6 0 0 0-4 2.9 6.05 6.05 0 0 0 .74 7.1 6 6 0 0 0 .51 4.91 6.05 6.05 0 0 0 6.52 2.9A6.06 6.06 0 0 0 18 21.82a6 6 0 0 0 4-2.9 6.06 6.06 0 0 0-.75-7.1zm-9.02 12.6a4.48 4.48 0 0 1-2.88-1.04l.14-.08 4.78-2.76a.8.8 0 0 0 .4-.68v-6.74l2.02 1.17a.07.07 0 0 1 .04.05v5.59a4.5 4.5 0 0 1-4.5 4.49zm-9.66-4.12a4.47 4.47 0 0 1-.54-3.02l.15.09 4.78 2.76a.77.77 0 0 0 .78 0l5.84-3.37v2.33a.08.08 0 0 1-.03.06l-4.84 2.8a4.5 4.5 0 0 1-6.14-1.65zM2.34 7.9a4.49 4.49 0 0 1 2.37-1.98v5.69a.77.77 0 0 0 .38.67l5.82 3.36-2.02 1.17a.08.08 0 0 1-.07 0l-4.83-2.79A4.5 4.5 0 0 1 2.34 7.9zm16.6 3.85l-5.84-3.37 2.02-1.17a.08.08 0 0 1 .07 0l4.83 2.79a4.5 4.5 0 0 1-.68 8.1v-5.68a.8.8 0 0 0-.4-.67zm2.01-3.02l-.14-.09-4.78-2.78a.78.78 0 0 0-.78 0L9.41 9.23V6.9a.07.07 0 0 1 .03-.06l4.83-2.79a4.5 4.5 0 0 1 6.68 4.66zM8.3 12.86l-2.01-1.16a.08.08 0 0 1-.04-.06V6.07a4.5 4.5 0 0 1 7.37-3.45l-.14.08-4.79 2.76a.8.8 0 0 0-.39.68zm1.1-2.37l2.6-1.5 2.61 1.5v3l-2.6 1.5-2.61-1.5z" />
      </svg>
    ),
  },
  {
    name: 'Anthropic',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-slate-900" fill="currentColor" aria-hidden="true">
        <path d="M14.037 3.5h3.645L24 20.5h-3.645l-1.95-4.492H11.53l-1.95 4.492H5.936L14.037 3.5zm2.44 9.686l-2.44-5.63-2.44 5.63h4.88zM0 20.5l4.52-10.428 2.37 5.474L4.015 20.5H0z" />
      </svg>
    ),
  },
  {
    name: 'DeepLearning.AI',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="#FF4154" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="6.5" stroke="#FF4154" strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="12" cy="12" r="2.8" fill="#FF4154" />
      </svg>
    ),
  },
  {
    name: 'Stanford University',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          fill="#8C1515"
          d="M7 4h10v3.5h-6v2h5a3.5 3.5 0 0 1 3.5 3.5V17a3.5 3.5 0 0 1-3.5 3.5H6V17h6v-2H7a3.5 3.5 0 0 1-3.5-3.5v-4A3.5 3.5 0 0 1 7 4z"
        />
        <path fill="#007C41" d="M12 4.5l1.6 3.2h-1l1.4 3h-1.1l1.5 3.5h-1.1l1.6 4.3h-5.8l1.6-4.3h-1.1l1.5-3.5H9l1.4-3H9.4L12 4.5z" />
      </svg>
    ),
  },
  {
    name: 'University of Pennsylvania',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M4 2.5h16v11c0 5-8 8.5-8 8.5s-8-3.5-8-8.5v-11z" fill="#011F5B" />
        <path d="M6 4.2h12v9.3c0 3.8-6 6.5-6 6.5s-6-2.7-6-6.5V4.2z" fill="#990000" />
        <path
          d="M7.5 11l4.5-3.5 4.5 3.5"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M9.5 14h5M8.5 7.5h7" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    name: 'University of Michigan',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <rect width="24" height="24" rx="4" fill="#00274C" />
        <path d="M5 6.5h3.2l3.8 5.6 3.8-5.6H19v11h-3v-5.8l-3.2 4.8h-1.6L8 11.7v5.8H5V6.5z" fill="#FFCB05" />
      </svg>
    ),
  },
  {
    name: 'Harvard University',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path d="M4 2.5h16v11c0 5-8 8.5-8 8.5s-8-3.5-8-8.5v-11z" fill="#A51C30" />
        <path d="M7 6h4v3H7zm6 0h4v3h-4zm-3 5h4v3h-4z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    name: 'MIT',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <rect x="2" y="4" width="2.8" height="16" fill="#A31F34" />
        <rect x="6.8" y="4" width="2.8" height="11" fill="#A31F34" />
        <rect x="11.6" y="9" width="2.8" height="11" fill="#A31F34" />
        <rect x="16.4" y="4" width="2.8" height="16" fill="#A31F34" />
        <rect x="6.8" y="17.5" width="7.6" height="2.5" fill="#8A8B8C" />
        <rect x="11.6" y="4" width="7.6" height="2.5" fill="#8A8B8C" />
      </svg>
    ),
  },
  {
    name: 'UC Berkeley',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <circle cx="12" cy="12" r="10.5" fill="#003262" />
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="#FDB515" strokeWidth="1.2" />
        <text x="12" y="16" fill="#FDB515" fontSize="11" fontWeight="bold" textAnchor="middle" fontFamily="serif">
          B
        </text>
      </svg>
    ),
  },
  {
    name: 'Meta',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          fill="#0668E1"
          d="M16.5 6c-1.8 0-3.3.9-4.5 2.4C10.8 6.9 9.3 6 7.5 6 4.2 6 2 8.7 2 12.2 2 15.6 4.3 18 7.5 18c1.9 0 3.5-.9 4.5-2.5 1 1.6 2.6 2.5 4.5 2.5 3.2 0 5.5-2.4 5.5-5.8 0-3.5-2.2-6.2-5.5-6.2zm0 9.8c-1.9 0-3.3-1.6-4.1-3.6.8-2 2.2-3.6 4.1-3.6 2 0 3.3 1.8 3.3 3.6 0 1.8-1.3 3.6-3.3 3.6zm-9 0c-2 0-3.3-1.8-3.3-3.6 0-1.8 1.3-3.6 3.3-3.6 1.9 0 3.3 1.6 4.1 3.6-.8 2-2.2 3.6-4.1 3.6z"
        />
      </svg>
    ),
  },
  {
    name: 'Amazon',
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true">
        <path
          fill="#FF9900"
          d="M18.8 17.5c-3.7 2.7-8.9 3.2-13.6 1.1-.6-.3-1.3.4-.7.9 4.3 3.4 10.2 3.6 15 1 .6-.3.4-1.2-.7-.9z"
        />
        <path
          fill="#FF9900"
          d="M20.2 16.2c-.4-.5-2.7-.2-3.8.3-.3.2-.3.5 0 .7 1.7.9 3.9 1 4.2.6.4-.4.1-2.4-.4-2.6z"
        />
        <path
          fill="#232F3E"
          d="M12.5 5.5c-3.4 0-5.5 2.2-5.5 5 0 2 .9 3.3 2.5 3.9.4.1.7 0 .8-.4l.3-1.2c.1-.3 0-.5-.3-.7-.9-.4-1.4-1-1.4-2.1 0-2 1.5-3.3 3.6-3.3 2 0 3 1 3 2.7v4.5c0 .3.2.5.5.5h1.2c.3 0 .5-.2.5-.5v-.4c.5.6 1.3 1 2.2 1 1.9 0 3.1-1.4 3.1-3.6 0-2.8-2.1-5.4-6.5-5.4zm1.9 6.2c0 1.3-.8 2.2-1.9 2.2-.8 0-1.4-.5-1.7-1.2v-2.3c.4-.7 1.1-1.1 1.9-1.1 1.1 0 1.7.9 1.7 2.4z"
        />
      </svg>
    ),
  },
]

const allPartners = [...partners, ...partners]

export default function StatsStrip() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#eaf2ff] via-[#f1f6ff] to-[#f8faff] py-7 sm:py-8 border-b border-blue-100/40">
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-6 md:px-8 mb-4 sm:mb-5 text-center">
        {/* Header Title */}
        <h2 className="text-xs sm:text-sm font-semibold tracking-normal text-slate-600">
          Collaborating with <span className="font-bold text-[#2563eb]">350+</span> world-class institutions and companies
        </h2>
      </div>

      {/* Auto-scrolling Infinite Marquee */}
      <div className="relative w-full overflow-hidden">
        {/* Soft edge gradient fades that match the background */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 sm:w-28 bg-gradient-to-r from-[#f1f6ff] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 sm:w-28 bg-gradient-to-l from-[#f1f6ff] to-transparent" />

        {/* Continuous looping track */}
        <div className="flex w-max animate-marquee gap-3 py-1">
          {allPartners.map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-blue-100/80 bg-white/95 px-4 py-2 shadow-xs transition-all duration-200 hover:border-blue-300 hover:bg-white hover:shadow-sm hover:scale-[1.02] select-none"
            >
              <div className="flex h-5 w-5 items-center justify-center shrink-0">
                {partner.icon}
              </div>
              <span className="text-xs sm:text-sm font-semibold tracking-tight text-slate-800 whitespace-nowrap">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

