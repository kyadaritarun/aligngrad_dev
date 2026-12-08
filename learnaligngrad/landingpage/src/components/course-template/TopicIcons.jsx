/**
 * Official & High-Fidelity Brand/Technology Icons for Course Learning Topics.
 * All icons maintain authentic brand colors, crisp vector precision, and unified scale.
 */

// 1. Linux Tux Penguin (Official Brand Colors)
export function LinuxIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Linux">
      <ellipse cx="12" cy="14" rx="7" ry="8" fill="#18181B" />
      <ellipse cx="12" cy="15" rx="4.5" ry="6" fill="#F4F4F5" />
      <circle cx="12" cy="7" r="4.5" fill="#18181B" />
      <ellipse cx="10.5" cy="6" rx="1.2" ry="1.5" fill="#FFFFFF" />
      <circle cx="10.5" cy="6" r="0.7" fill="#09090B" />
      <ellipse cx="13.5" cy="6" rx="1.2" ry="1.5" fill="#FFFFFF" />
      <circle cx="13.5" cy="6" r="0.7" fill="#09090B" />
      <polygon points="10,8 14,8 12,10.5" fill="#F59E0B" />
      <ellipse cx="8" cy="21" rx="3" ry="1.3" fill="#F59E0B" />
      <ellipse cx="16" cy="21" rx="3" ry="1.3" fill="#F59E0B" />
      <path d="M5.5 12c-1.5 2-1 5 .5 6.5s2-2 1-4.5z" fill="#18181B" />
      <path d="M18.5 12c1.5 2 1 5-.5 6.5s-2-2-1-4.5z" fill="#18181B" />
    </svg>
  )
}

// 2. Git (Official #F05032)
export function GitIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Git">
      <path
        fill="#F05032"
        d="M23.546 10.93L13.067.452a1.505 1.505 0 0 0-2.128 0L8.87 2.52l3.298 3.299a1.785 1.785 0 0 1 2.26 2.26l3.174 3.175a1.785 1.785 0 0 1 1.716 2.753l-3.036 3.036a1.785 1.785 0 1 1-.955-.955l2.973-2.973a1.786 1.786 0 0 1-.587-1.74l-3.04-3.04a1.786 1.786 0 0 1-1.92-.358 1.786 1.786 0 0 1-.358-1.92L9.58 4.398 1.454 12.524a1.505 1.505 0 0 0 0 2.128l10.479 10.478a1.505 1.505 0 0 0 2.128 0l9.485-9.485a1.505 1.505 0 0 0 0-2.128z"
      />
    </svg>
  )
}

// 3. Docker (Official #2496ED)
export function DockerIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Docker">
      <path
        fill="#2496ED"
        d="M13.983 11.078h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 00.186-.186V3.574a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m0 2.716h2.118a.187.187 0 00.186-.186V6.29a.186.186 0 00-.186-.185h-2.118a.185.185 0 00-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 00.184-.186V6.29a.185.185 0 00-.185-.185H8.1a.185.185 0 00-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 00.185-.186V6.29a.185.185 0 00-.185-.185H5.136a.186.186 0 00-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.119a.186.186 0 00.186-.185V9.006a.186.186 0 00-.186-.186h-2.119a.185.185 0 00-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 00.184-.185V9.006a.185.185 0 00-.184-.186h-2.12a.185.185 0 00-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H5.136a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m-2.928 0h2.119a.185.185 0 00.185-.185V9.006a.185.185 0 00-.185-.186H2.208a.186.186 0 00-.186.185v1.888c0 .102.084.185.186.185m21.658 2.392a5.534 5.534 0 00-3.328-3.08l-.48-.155-.308.384a3.844 3.844 0 01-2.99 1.442H.75a.75.75 0 00-.75.75c0 1.94.498 3.754 1.487 5.253 1.155 1.748 2.825 3.018 4.79 3.64a13.3 13.3 0 003.88.583c7.585 0 13.064-4.28 13.708-8.817"
      />
    </svg>
  )
}

// 4. Jenkins (Classic Butler in Red & Blue)
export function JenkinsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Jenkins">
      <path d="M5 22h14v-7c0-2-2-4-5-4h-4c-3 0-5 2-5 4v7z" fill="#0073B7" />
      <polygon points="12,11 9,15 15,15" fill="#FFFFFF" />
      <polygon points="10.5,13.5 13.5,13.5 12,14.5" fill="#D33833" />
      <polygon points="10.5,15.5 13.5,15.5 12,14.5" fill="#D33833" />
      <circle cx="12" cy="7.5" r="4.5" fill="#FCE8D5" />
      <path d="M7.5 7c0-2.5 2-4.5 4.5-4.5s4.5 2 4.5 4.5c0 .3-.1.6-.2.9-1.2-.6-2.7-.9-4.3-.9s-3.1.3-4.3.9c-.1-.3-.2-.6-.2-.9z" fill="#333333" />
      <path d="M7.5 7.5c0 1.5.5 2.5 1 3l-.5-3z" fill="#E5E7EB" />
      <path d="M16.5 7.5c0 1.5-.5 2.5-1 3l.5-3z" fill="#E5E7EB" />
      <circle cx="10.5" cy="7" r="0.6" fill="#333333" />
      <circle cx="13.5" cy="7" r="0.6" fill="#333333" />
      <path d="M11 9c.5.4 1.5.4 2 0" fill="none" stroke="#D33833" strokeWidth="0.8" strokeLinecap="round" />
    </svg>
  )
}

// 5. AWS (Official #FF9900 & #232F3E)
export function AwsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="AWS">
      <path
        fill="#232F3E"
        d="M6.28 13.2h-2.1L2.4 7.6h1.9l1.04 3.76L6.4 7.6h1.84l1.04 3.76 1.04-3.76h1.88l-1.8 5.6h-2.1l-1-3.6zM15.4 13.3c-1.6 0-2.6-.9-2.6-2.3 0-1.6 1.2-2.3 3.1-2.4l1.4-.08v-.36c0-.64-.44-1.04-1.28-1.04-.64 0-1.28.24-1.8.64l-.84-1.24c.76-.6 1.76-.92 2.88-.92 1.96 0 3.08.92 3.08 2.6v5h-1.92l-.12-.8c-.52.56-1.16.84-1.8.84zm.64-1.48c.68 0 1.16-.32 1.44-.84v-1.12l-1.2.08c-.92.04-1.44.4-1.44 1.08 0 .52.4.8 1.2.8z"
      />
      <path
        fill="#FF9900"
        d="M21.72 17.06c-2.88 2.08-7.04 3.18-10.66 3.18-5.06 0-9.6-1.92-13.06-5.12-.26-.24-.04-.56.28-.38 3.76 2.16 8.44 3.44 13.26 3.44 3.2 0 6.84-.74 10.02-2.28.48-.24.86.36.16.76z"
      />
      <path
        fill="#FF9900"
        d="M22.84 15.68c-.36-.48-2.4-.24-3.32-.12-.28.04-.32-.2-.08-.38 1.56-1.12 3.28-.8 3.56-.44.28.36-.2 2.16-1.64 3.4-.24.2-.44.1-.32-.16.4-.84 1.8-2.32 1.8-2.3z"
      />
    </svg>
  )
}

// 6. Kubernetes (Official #326CE5 Helm)
export function KubernetesIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Kubernetes">
      <path
        fill="#326CE5"
        d="M11.996 0l-.83.479-7.79 4.498-.768.444v9.889l.768.443 8.558 4.94 8.558-4.94.768-.443V5.421l-.768-.444-8.496-4.977zm0 1.763l7.28 4.204v8.406l-7.28 4.204-7.28-4.204V5.967l7.28-4.204zm-.87 2.968v1.9l-1.393.804-1.642-.947-.87 1.506 1.642.948v1.61l-1.642.947.87 1.506 1.642-.947 1.393.804v1.9h1.74v-1.9l1.393-.804 1.642.947.87-1.506-1.642-.947v-1.61l1.642-.948-.87-1.506-1.642.948-1.393-.804v-1.9h-1.74zm.87 3.99a2.43 2.43 0 110 4.86 2.43 2.43 0 010-4.86zm0 1.134a1.296 1.296 0 100 2.592 1.296 1.296 0 000-2.592z"
      />
    </svg>
  )
}

// 7. Terraform (Official #844FBA / #5C4EE5)
export function TerraformIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Terraform">
      <path fill="#5C4EE5" d="M1.44 0v7.575l6.561 3.79V3.787z" />
      <path fill="#4040B2" d="M8.995 4.368v7.572l6.563 3.79V8.16z" />
      <path fill="#844FBA" d="M8.995 13.104v7.575l6.563 3.787v-7.573z" />
      <path fill="#6366F1" d="M16.558 8.736v7.574l6.563 3.788V12.53z" />
    </svg>
  )
}

// 8. Python (Official #387EB8 Blue & #FFC331 Yellow)
export function PythonIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 110 110" className={className} aria-label="Python">
      <path
        fill="#387EB8"
        d="M55.023-0.077c-25.971 0-26.25 10.081-26.25 12.156 0 3.148 0 12.594 0 12.594h26.75v3.781c0 0-27.852 0-37.375 0-7.949 0-17.938 4.833-17.938 26.25 0 19.673 7.792 27.281 15.656 27.281 2.335 0 9.344 0 9.344 0s0-9.765 0-13.125c0-5.491 2.721-15.656 15.406-15.656 15.91 0 19.971 0 26.531 0 3.902 0 14.906-1.696 14.906-14.406 0-13.452 0-17.89 0-24.219C82.054 11.426 81.515-0.077 55.023-0.077zM40.273 8.392c2.662 0 4.813 2.15 4.813 4.813 0 2.661-2.151 4.813-4.813 4.813s-4.813-2.151-4.813-4.813c0-2.663 2.151-4.813 4.813-4.813z"
      />
      <path
        fill="#FFC331"
        d="M55.397 109.923c25.959 0 26.282-10.271 26.282-12.156 0-3.148 0-12.594 0-12.594H54.897v-3.781c0 0 28.032 0 37.375 0 8.009 0 17.938-4.954 17.938-26.25 0-23.322-10.538-27.281-15.656-27.281-2.336 0-9.344 0-9.344 0s0 10.216 0 13.125c0 5.491-2.631 15.656-15.406 15.656-15.91 0-19.476 0-26.532 0-3.892 0-14.906 1.896-14.906 14.406 0 14.475 0 18.265 0 24.219 0 14.774 3.196 24.2 27.031 24.2zM70.148 101.454c-2.662 0-4.813-2.151-4.813-4.813s2.15-4.813 4.813-4.813c2.661 0 4.813 2.151 4.813 4.813s-2.152 4.813-4.813 4.813z"
      />
    </svg>
  )
}

// 9. Microsoft Excel (Official #107C41 / #217346)
export function ExcelIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Microsoft Excel">
      <path
        fill="#107C41"
        d="M23 1.5q.41 0 .7.3.3.29.3.7v19q0 .41-.3.7-.29.3-.7.3H7q-.41 0-.7-.3-.3-.29-.3-.7V18H1q-.41 0-.7-.3-.3-.29-.3-.7V7q0-.41.3-.7Q.58 6 1 6h5V2.5q0-.41.3-.7.29-.3.7-.3zM6 13.28l1.42 2.66h2.14l-2.38-3.87 2.34-3.8H7.46l-1.3 2.4-.05.08-.04.09-.64-1.28-.66-1.29H2.59l2.27 3.82-2.48 3.85h2.16zM14.25 21v-3H7.5v3zm0-4.5v-3.75H12v3.75zm0-5.25V7.5H12v3.75zm0-5.25V3H7.5v3zm8.25 15v-3h-6.75v3zm0-4.5v-3.75h-6.75v3.75zm0-5.25V7.5h-6.75v3.75zm0-5.25V3h-6.75v3Z"
      />
    </svg>
  )
}

// 10. Microsoft Power BI (Official #F2C811)
export function PowerBiIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Power BI">
      <path
        fill="#F2C811"
        d="M10 12a1 1 0 0 1 1 1v11H4a1 1 0 0 1-1-1V13a1 1 0 0 1 1-1h6Zm-2-.5V7a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v17h-4.5V13a1.5 1.5 0 0 0-1.5-1.5H8Zm5-6V1a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v22a1 1 0 0 1-1 1h-3.5V7A1.5 1.5 0 0 0 15 5.5h-2Z"
      />
    </svg>
  )
}

// 11. Tableau (Official #E97627 / Multi-color)
export function TableauIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Tableau">
      <path
        fill="#E97627"
        d="M11.654.174V2.377H9.682v.58h1.972V5.16h.696V2.957h1.97v-.58h-1.97V.174h-.348zm6.03 2.262l-.002 1.623v1.623h-2.957v.927h2.957v3.188H18.725l.011-1.582.02-1.576 1.465-.02 1.46-.01v-.927H18.728V2.436h-.522zm-12.407.06V5.686H2.291v.925H5.277V9.801h.985V6.61h3.013v-.925H6.262V2.496H5.77zm6.086 5.27v3.593H8.06v1.188h3.304v3.596h1.28v-3.596H15.953v-1.188H12.643V7.766h-.637zm9.721 1.55v2.221h-2.012v.811h2.012v2.261h.887v-2.261H24v-.811h-2.029V9.317h-.422zm-19.111.131V11.621H0v.621H1.973v2.194H2.64v-2.194h2v-.62H2.609V9.446h-.318zm15.709 4.516v3.254h-3.016v.927h3.016v3.217h1.072v-3.216H21.74v-.928H18.754v-3.254h-.533zm-12.463.008v3.246H2.262v.928h2.957v3.189H6.32v-3.189h2.955v-.928H6.32V13.97h-.55zm6.316 4.578l.002 1.103v1.1H9.566v.812h1.971v2.262h.928l.012-1.119.017-1.143H14.463v-.812h-2V18.549h-.465z"
      />
    </svg>
  )
}

// 12. SQL & Relational Databases (Official Cylinder Stack)
export function SqlIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="SQL Database">
      <ellipse cx="12" cy="5.5" rx="8.5" ry="3" fill="#0284C7" />
      <path d="M3.5 5.5v5c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-5" fill="none" stroke="#0369A1" strokeWidth="1.5" />
      <path d="M3.5 10.5v5c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-5" fill="none" stroke="#0369A1" strokeWidth="1.5" />
      <rect x="12" y="14" width="9.5" height="5.5" rx="1.5" fill="#0F172A" />
      <text x="16.75" y="18.2" fill="#38BDF8" fontSize="3.8" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">SQL</text>
    </svg>
  )
}

// 13. Pandas (Official Brand Multi-Color Blocks)
export function PandasIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Pandas">
      <rect x="3" y="4" width="3.6" height="16" rx="1" fill="#150458" />
      <rect x="8.2" y="7" width="3.6" height="13" rx="1" fill="#E70488" />
      <rect x="13.4" y="2" width="3.6" height="18" rx="1" fill="#FFCA00" />
      <rect x="18.6" y="9" width="3.6" height="11" rx="1" fill="#38A169" />
    </svg>
  )
}

// 14. Scikit-learn (Official Orange & Blue Spiral)
export function ScikitLearnIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Scikit-learn">
      <circle cx="9.5" cy="12" r="7" fill="#F89939" />
      <circle cx="14.5" cy="12" r="7" fill="#3499CD" opacity="0.9" />
      <circle cx="12" cy="12" r="3.2" fill="#FFFFFF" />
      <circle cx="12" cy="12" r="1.8" fill="#1E293B" />
    </svg>
  )
}

// 15. FastAPI (Official #009688 & Lightning)
export function FastApiIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="FastAPI">
      <circle cx="12" cy="12" r="11" fill="#009688" />
      <polygon points="13,3.5 6,13 11.5,13 9.5,20.5 18,10.5 12.5,10.5" fill="#FFFFFF" />
    </svg>
  )
}

// 16. PostgreSQL (Official #336791 Blue)
export function PostgresIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="PostgreSQL">
      <circle cx="12" cy="12" r="10.5" fill="#336791" />
      <path
        fill="#FFFFFF"
        d="M12 4.5c-3.8 0-6.8 2.8-6.8 6.5 0 2.2 1.1 4.2 2.8 5.4v3.1l2.5-1.5c.5.2 1 .3 1.5.3 3.8 0 6.8-2.8 6.8-6.5S15.8 4.5 12 4.5zm-1.8 4c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm3.6 0c.6 0 1 .4 1 1s-.4 1-1 1-1-.4-1-1 .4-1 1-1zm-1.8 5.8c-1.5 0-2.8-.8-3.4-2h6.8c-.6 1.2-1.9 2-3.4 2z"
      />
    </svg>
  )
}

// 17. OpenAI / GenAI (Official #10A37F Emerald Spiral)
export function OpenAiIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="OpenAI">
      <path
        fill="#10A37F"
        d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zM8.307 10.932l3.693-2.132 3.693 2.132v4.264l-3.693 2.132-3.693-2.132z"
      />
    </svg>
  )
}

// 18. LangChain (Official #00A67E)
export function LangChainIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="LangChain">
      <circle cx="12" cy="12" r="10.5" fill="#00A67E" />
      <path d="M12 5.5c-2.5 0-4 1.5-4 4v5c0 1.5 1 2.5 2 2.5h3c2 0 3-1.5 3-3.5v-4c0-2.5-1.5-4-4-4z" fill="#FFFFFF" />
      <circle cx="10.5" cy="8.5" r="1" fill="#00A67E" />
      <path d="M13.5 8l3 1.5-3 2z" fill="#F59E0B" />
      <path d="M11 12c-1.5 0-2.5 1-2.5 2.5 0 1 .5 2 1.5 2 1.5 0 2.5-1.5 2.5-3z" fill="#06B6D4" />
    </svg>
  )
}

// 19. Streamlit (Official #FF4B4B Coral Crown)
export function StreamlitIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Streamlit">
      <path
        fill="#FF4B4B"
        d="M9.855 4.444a1.18 1.18 0 0 0-2.046 0L.18 18.06A1.18 1.18 0 0 0 1.203 19.8h15.263a1.18 1.18 0 0 0 1.023-1.74z"
      />
      <path
        fill="#FF7C7C"
        opacity="0.9"
        d="M17.487 9.878a1.18 1.18 0 0 0-2.047 0l-3.23 5.485a1.18 1.18 0 0 0 1.023 1.782h6.46a1.18 1.18 0 0 0 1.023-1.782z"
      />
      <path
        fill="#FFBDBD"
        opacity="0.9"
        d="M21.724 13.987a.8.8 0 0 0-1.386 0l-1.942 3.3a.8.8 0 0 0 .693 1.207h3.885a.8.8 0 0 0 .693-1.207z"
      />
    </svg>
  )
}

// 20. Google SEO (Official 4-Color Google G)
export function GoogleSeoIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Google SEO">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.8-2.4 3.66v3.05h3.9c2.28-2.1 3.645-5.2 3.645-9.15z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.9-3.05c-1.08.72-2.45 1.16-4.03 1.16-3.1 0-5.74-2.1-6.68-4.93H1.26v3.15C3.26 21.36 7.34 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.32 14.27c-.24-.73-.38-1.5-.38-2.27s.14-1.54.38-2.27V6.58H1.26A11.96 11.96 0 0 0 0 12c0 1.92.46 3.74 1.26 5.42l4.06-3.15z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.26 6.58l4.06 3.15c.94-2.83 3.58-4.98 6.68-4.98z"
      />
    </svg>
  )
}

// 21. Google Ads (Official #4285F4, #FBBC04, #34A853)
export function GoogleAdsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Google Ads">
      <path
        fill="#FBBC04"
        d="M4.34 19.66a5.66 5.66 0 0 1 0-8L11.7 4.3a5.66 5.66 0 1 1 8 8l-7.36 7.36a5.66 5.66 0 0 1-8 0z"
      />
      <path
        fill="#4285F4"
        d="M19.7 12.3a5.66 5.66 0 0 0-8-8L4.34 11.66a5.66 5.66 0 0 0 8 8l7.36-7.36z"
      />
      <circle cx="5.3" cy="18.7" r="2.8" fill="#34A853" />
    </svg>
  )
}

// 22. Meta (Official #0668E1 Infinity Loop)
export function MetaIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Meta">
      <path
        fill="#0668E1"
        d="M16.924 3c-1.928 0-3.66 1.054-4.924 2.668C10.74 4.054 9.008 3 7.08 3 3.167 3 0 6.398 0 10.589c0 4.975 4.318 9.213 10.428 10.324.78.14 1.58.14 2.36 0C18.898 19.8 23.216 15.564 23.216 10.59 24 6.398 20.833 3 16.924 3zm-9.844 12.27c-2.316 0-4.195-1.996-4.195-4.68 0-2.686 1.88-4.682 4.195-4.682 1.624 0 3.037.98 3.738 2.453l.35.736-.35.736c-.7 1.472-2.114 2.437-3.738 2.437zm9.844 0c-1.624 0-3.037-.965-3.738-2.437l-.35-.736.35-.736c.7-1.472 2.114-2.453 3.738-2.453 2.316 0 4.195 1.996 4.195 4.682 0 2.684-1.88 4.68-4.195 4.68z"
      />
    </svg>
  )
}

// 23. Google Analytics 4 (Official #F9AB00 & #E37400)
export function Ga4Icon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Google Analytics 4">
      <rect x="9.5" y="6" width="5" height="15" rx="2.5" fill="#F9AB00" />
      <rect x="16.5" y="1.5" width="5" height="19.5" rx="2.5" fill="#E37400" />
      <circle cx="5" cy="18.5" r="2.5" fill="#F9AB00" />
    </svg>
  )
}

// 24. Email Marketing (Mailchimp Yellow & Envelope)
export function EmailMarketingIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Email Marketing">
      <rect x="2" y="4" width="20" height="16" rx="3" fill="#FFE01B" />
      <path d="M2.5 5.5l9.5 8 9.5-8" fill="none" stroke="#1F2937" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="18" cy="17" r="4.5" fill="#10B981" />
      <path d="M16.5 17l1 1 2.5-2.5" fill="none" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// 25. Monitoring (Prometheus & Grafana Flame)
export function MonitoringIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Monitoring">
      <circle cx="12" cy="12" r="10.5" fill="#F46800" />
      <circle cx="12" cy="12" r="7.5" fill="#FFFFFF" />
      <path
        d="M12 6.5c-2.5 2.5-1 4.5-1 5.5s1 2.5 1 2.5 1-1.5 1-2.5c0-1.5 1.5-3-1-5.5z"
        fill="#E6522C"
      />
      <circle cx="12" cy="15.5" r="1.5" fill="#F46800" />
    </svg>
  )
}

// 26. LangGraph (Official Stateful Cyclic Graph)
export function LangGraphIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="LangGraph">
      <circle cx="5" cy="12" r="3.5" fill="#2563EB" />
      <circle cx="19" cy="6" r="3" fill="#10B981" />
      <circle cx="19" cy="18" r="3" fill="#8B5CF6" />
      <path d="M7.5 10.5C11 7 14 5.5 16 5.5" fill="none" stroke="#2563EB" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19 9v6" fill="none" stroke="#10B981" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M16.5 18.5C13 19 9 17 7.5 14" fill="none" stroke="#8B5CF6" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

// 27. CrewAI (Multi-Agent Team)
export function CrewAiIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="CrewAI">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#0F172A" />
      <circle cx="12" cy="7" r="3" fill="#FF5722" />
      <circle cx="7" cy="16" r="2.8" fill="#06B6D4" />
      <circle cx="17" cy="16" r="2.8" fill="#F59E0B" />
      <line x1="12" y1="7" x2="7" y2="16" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.5,1.5" />
      <line x1="12" y1="7" x2="17" y2="16" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.5,1.5" />
      <line x1="7" y1="16" x2="17" y2="16" stroke="#FFFFFF" strokeWidth="1.2" strokeDasharray="1.5,1.5" />
    </svg>
  )
}

// ----------------------------------------------------
// CONCEPT ICONS (High-End Vibrant Visuals for Abstract Concepts)
// ----------------------------------------------------

// Data Foundations
export function DataFoundationsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Data Foundations">
      <polygon points="12,2 21,7 12,12 3,7" fill="#2563EB" />
      <polygon points="3,11 12,16 21,11 21,13 12,18 3,13" fill="#4F46E5" />
      <polygon points="3,16 12,21 21,16 21,18 12,23 3,18" fill="#06B6D4" />
    </svg>
  )
}

// Statistics & Probability (Gaussian Bell Curve)
export function AppliedStatsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Statistics">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#EDE9FE" />
      {/* Bell Curve */}
      <path
        d="M4 18c2 0 4-1 6-7 1-3 2-6 2-6s1 3 2 6c2 6 4 7 6 7"
        fill="none"
        stroke="#7C3AED"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Axis & Center line */}
      <line x1="4" y1="18" x2="20" y2="18" stroke="#6D28D9" strokeWidth="1.2" />
      <line x1="12" y1="5" x2="12" y2="18" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="2,2" />
    </svg>
  )
}

// Exploratory Data Analysis (EDA Scatter Plot Matrix)
export function EdaIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Exploratory Data Analysis">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#EFF6FF" />
      <circle cx="6" cy="16" r="2" fill="#F43F5E" />
      <circle cx="9" cy="13" r="2" fill="#3B82F6" />
      <circle cx="13" cy="11" r="2.2" fill="#10B981" />
      <circle cx="16" cy="7" r="2" fill="#F59E0B" />
      <circle cx="19" cy="5" r="2" fill="#8B5CF6" />
      <line x1="4" y1="18" x2="20" y2="4" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="2,2" />
    </svg>
  )
}

// Unsupervised Learning / Clustering
export function UnsupervisedIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Unsupervised Learning">
      {/* Cluster 1: Violet */}
      <circle cx="7" cy="8" r="3" fill="#8B5CF6" />
      <circle cx="5" cy="11" r="1.5" fill="#C4B5FD" />
      <circle cx="9" cy="6" r="1.5" fill="#C4B5FD" />
      {/* Cluster 2: Cyan */}
      <circle cx="17" cy="7" r="3" fill="#06B6D4" />
      <circle cx="19" cy="10" r="1.5" fill="#67E8F9" />
      <circle cx="15" cy="5" r="1.5" fill="#67E8F9" />
      {/* Cluster 3: Amber */}
      <circle cx="12" cy="17" r="3" fill="#F59E0B" />
      <circle cx="9.5" cy="18.5" r="1.5" fill="#FCD34D" />
      <circle cx="14.5" cy="18.5" r="1.5" fill="#FCD34D" />
    </svg>
  )
}

// Model Evaluation & Tuning
export function ModelEvalIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Model Evaluation">
      <circle cx="12" cy="12" r="10" fill="#F1F5F9" />
      {/* Gauge arc in 3 zones */}
      <path d="M5 14A7 7 0 0 1 9 7" fill="none" stroke="#EF4444" strokeWidth="2.5" />
      <path d="M9 7A7 7 0 0 1 15 7" fill="none" stroke="#F59E0B" strokeWidth="2.5" />
      <path d="M15 7A7 7 0 0 1 19 14" fill="none" stroke="#10B981" strokeWidth="2.5" />
      {/* Precision Needle pointing high */}
      <polygon points="12,12 16.5,8.5 13,12" fill="#0F172A" />
      <circle cx="12" cy="12" r="2" fill="#2563EB" />
    </svg>
  )
}

// Machine Learning / AI Capstone
export function MlCapstoneIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Machine Learning Capstone">
      <circle cx="12" cy="12" r="10.5" fill="#FEF3C7" />
      {/* Rocket Launch */}
      <path d="M12 3c3 0 6 3.5 6 8.5 0 2-.8 3.5-1.5 4.5l-4.5 5-4.5-5C6.8 15 6 13.5 6 11.5 6 6.5 9 3 12 3z" fill="#F59E0B" />
      <circle cx="12" cy="9" r="2" fill="#FFFFFF" />
      <circle cx="12" cy="9" r="1.2" fill="#2563EB" />
      <polygon points="12,18 10,21 14,21" fill="#EF4444" />
    </svg>
  )
}

// Asynchronous Programming (Event Loops & Fast I/O)
export function AsyncIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Asynchronous Programming">
      <circle cx="8" cy="12" r="5" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="7,3" />
      <circle cx="16" cy="12" r="5" fill="none" stroke="#06B6D4" strokeWidth="2" strokeDasharray="7,3" />
      <polygon points="12,7 10,13 13,13 11,18 15,11 12.5,11" fill="#F59E0B" />
    </svg>
  )
}

// Foundations of Agentic Systems
export function AgenticFoundationsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Agentic Systems">
      <circle cx="12" cy="12" r="10" fill="#EEF2FF" />
      <path
        d="M12 6a6 6 0 1 1-4.24 10.24l-1.42 1.42A8 8 0 1 0 12 4v2z"
        fill="#4F46E5"
      />
      <circle cx="12" cy="12" r="3" fill="#06B6D4" />
      <polygon points="12,2 14,5 10,5" fill="#4F46E5" />
    </svg>
  )
}

// Tool Calling & API Execution
export function ToolCallingIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Tool Calling">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#FEF3C7" />
      {/* Wrench */}
      <path
        d="M14.7 6.3a3.5 3.5 0 0 0-4.5 4.5l-4.5 4.5a1.5 1.5 0 0 0 2.1 2.1l4.5-4.5a3.5 3.5 0 0 0 4.5-4.5l-2.1 2.1-1.4-.7-.7-1.4 2.1-2.1z"
        fill="#D97706"
      />
      {/* Electric execution pulse */}
      <polygon points="18,3 15,9 18,9 16,14 21,8 18.5,8" fill="#2563EB" />
    </svg>
  )
}

// Memory & State Management
export function AgenticMemoryIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Memory & State Management">
      <rect x="4" y="4" width="16" height="16" rx="3" fill="#8B5CF6" />
      {/* Memory Grid / Chip */}
      <rect x="7" y="7" width="4" height="4" rx="1" fill="#FFFFFF" />
      <rect x="13" y="7" width="4" height="4" rx="1" fill="#A7F3D0" />
      <rect x="7" y="13" width="4" height="4" rx="1" fill="#A7F3D0" />
      <rect x="13" y="13" width="4" height="4" rx="1" fill="#FFFFFF" />
      {/* Gold Connectors */}
      <line x1="2" y1="9" x2="4" y2="9" stroke="#F59E0B" strokeWidth="1.5" />
      <line x1="2" y1="15" x2="4" y2="15" stroke="#F59E0B" strokeWidth="1.5" />
      <line x1="20" y1="9" x2="22" y2="9" stroke="#F59E0B" strokeWidth="1.5" />
      <line x1="20" y1="15" x2="22" y2="15" stroke="#F59E0B" strokeWidth="1.5" />
    </svg>
  )
}

// Advanced Agentic RAG
export function AgenticRagIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Agentic RAG">
      {/* Document stack in Emerald & Cyan */}
      <rect x="4" y="5" width="12" height="15" rx="2" fill="#059669" />
      <rect x="7" y="3" width="12" height="15" rx="2" fill="#10B981" />
      {/* Search lens with verification mark */}
      <circle cx="16" cy="15" r="4.5" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
      <path d="M14.5 15l1 1 2-2" fill="none" stroke="#10B981" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
      <line x1="19.5" y1="18.5" x2="22" y2="21" stroke="#0284C7" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

// Human-in-the-Loop & Safety
export function SafetyGuardrailsIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Safety & Guardrails">
      {/* Royal Blue Shield */}
      <path
        d="M12 2L4 5.5v6c0 5 3.4 9.7 8 10.5 4.6-.8 8-5.5 8-10.5v-6L12 2z"
        fill="#2563EB"
      />
      {/* Inner checkmark in emerald */}
      <circle cx="12" cy="11.5" r="4.5" fill="#10B981" />
      <path d="M10 11.5l1.5 1.5 3-3" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

// Autonomous Agent Capstone
export function AgenticCapstoneIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Autonomous Agent Capstone">
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#1E1B4B" />
      {/* Autonomous Bot Face & Antenna */}
      <circle cx="12" cy="4" r="1.5" fill="#10B981" />
      <line x1="12" y1="5.5" x2="12" y2="8" stroke="#10B981" strokeWidth="1.5" />
      <rect x="6" y="8" width="12" height="9" rx="2.5" fill="#6366F1" />
      {/* Friendly Glowing Eyes */}
      <circle cx="9.5" cy="12" r="1.5" fill="#22D3EE" />
      <circle cx="14.5" cy="12" r="1.5" fill="#22D3EE" />
      {/* Gold Badge Stars */}
      <polygon points="12,18 10,21 14,21" fill="#F59E0B" />
    </svg>
  )
}

// Marketing Personas & Funnel
export function MarketingPersonasIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Marketing Personas">
      {/* 3-Tier Conversion Funnel */}
      <polygon points="3,3 21,3 17,9 7,9" fill="#8B5CF6" />
      <polygon points="7,10 17,10 14,16 10,16" fill="#F43F5E" />
      <polygon points="10,17 14,17 13,21 11,21" fill="#3B82F6" />
      {/* User Avatar Silhouette */}
      <circle cx="12" cy="6" r="1.5" fill="#FFFFFF" />
    </svg>
  )
}

// Content Strategy & Copywriting
export function CopywritingIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Content & Copywriting">
      <rect x="3" y="3" width="14" height="18" rx="2" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.2" />
      <line x1="6" y1="7" x2="14" y2="7" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="11" x2="14" y2="11" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="15" x2="11" y2="15" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" />
      {/* Quill / Pen in Coral */}
      <polygon points="18,12 21,8 17,7 14,11 16,15" fill="#F43F5E" />
      <polygon points="14,11 13,15 16,15" fill="#FB7185" />
    </svg>
  )
}

// Integrated Growth Capstone
export function GrowthMarketingIcon({ className = 'w-full h-full' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-label="Growth Marketing">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#ECFDF5" />
      {/* Exponential Growth Trend */}
      <path
        d="M4 17c5 0 8-3 11-10l2 2"
        fill="none"
        stroke="#10B981"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon points="19,5 14,5 19,10" fill="#10B981" />
      {/* Bar Chart Foundation */}
      <rect x="5" y="15" width="2.5" height="4" rx="0.5" fill="#34D399" />
      <rect x="9.5" y="12" width="2.5" height="7" rx="0.5" fill="#10B981" />
      <rect x="14" y="9" width="2.5" height="10" rx="0.5" fill="#059669" />
    </svg>
  )
}

