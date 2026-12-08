import { BarChart3, Sparkles } from 'lucide-react'
import { tools } from '../data/content'
import SectionHeading from './SectionHeading'
import FadeIn from './FadeIn'
import excelLogo from '../assets/tools/excel.svg'
import mysqlLogo from '../assets/tools/mysql.svg'
import pythonLogo from '../assets/tools/python-color.svg'
import powerbiLogo from '../assets/tools/powerbi.svg'
import tableauLogo from '../assets/tools/tableau.svg'
import numerousLogo from '../assets/tools/numerous.png'
import juliusLogo from '../assets/tools/julius.png'
import quadraticLogo from '../assets/tools/quadratic.svg'
import claudeLogo from '../assets/tools/claude.svg'
import chatgptLogo from '../assets/tools/chatgpt.svg'
import thoughtspotLogo from '../assets/tools/thoughtspot.svg'

const brandLogos = {
  excel: excelLogo,
  mysql: mysqlLogo,
  python: pythonLogo,
  powerbi: powerbiLogo,
  tableau: tableauLogo,
  numerous: numerousLogo,
  julius: juliusLogo,
  quadratic: quadraticLogo,
  claude: claudeLogo,
  chatgpt: chatgptLogo,
  thoughtspot: thoughtspotLogo,
}

function ToolMark({ icon }) {
  if (icon === 'statistics') {
    return <BarChart3 className="da-tool-svg" strokeWidth={1.85} aria-hidden="true" />
  }

  if (icon === 'ai') {
    return <Sparkles className="da-tool-svg" strokeWidth={1.85} aria-hidden="true" />
  }

  return <img src={brandLogos[icon]} alt="" loading="eager" />
}

// 4 repetitions ensures a seamless 50% loop offset across any screen width
const marqueeTools = [...tools, ...tools, ...tools, ...tools]

export default function ToolsSection() {
  return (
    <section id="tools" className="da-section bg-[color:var(--da-paper)] overflow-hidden">
      <div className="container-page mb-6 sm:mb-8">
        <FadeIn y={12}>
          <SectionHeading
            eyebrow="Tools & skills"
            title="Tools & Skills You Will Learn"
            subtitle="Learn the tools used to clean, analyze, visualize and explain data."
          />
        </FadeIn>
      </div>

      <div className="da-tools-marquee-wrap" aria-label="Continuously moving tools and skills showcase">
        <div className="da-tools-track">
          {marqueeTools.map((tool, idx) => (
            <div key={`${tool.name}-${idx}`} className="da-tool-tile">
              <span className="da-tool-tile-icon">
                <ToolMark icon={tool.icon} />
              </span>
              <h3 className="da-tool-tile-name">{tool.name}</h3>
              <p className="da-tool-tile-use">{tool.use}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
