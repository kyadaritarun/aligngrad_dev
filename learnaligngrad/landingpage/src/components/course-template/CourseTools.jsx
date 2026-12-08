import {
  BarChart3,
  Sparkles,
  Layers,
  Code2,
  Database,
  Cloud,
  Server,
  Terminal,
  Cpu,
  Bot,
  Search,
  Share2,
  TrendingUp,
  Megaphone,
  GitBranch,
  Shield,
  Activity,
} from 'lucide-react'
import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn from '../../pages/DataAnalytics/components/FadeIn'
import excelLogo from '../../pages/DataAnalytics/assets/tools/excel.svg'
import mysqlLogo from '../../pages/DataAnalytics/assets/tools/mysql.svg'
import pythonLogo from '../../pages/DataAnalytics/assets/tools/python-color.svg'
import powerbiLogo from '../../pages/DataAnalytics/assets/tools/powerbi.svg'
import tableauLogo from '../../pages/DataAnalytics/assets/tools/tableau.svg'
import numpyLogo from '../../pages/DataAnalytics/assets/tools/numpy.svg'
import pandasLogo from '../../pages/DataAnalytics/assets/tools/pandas.svg'
import scikitLogo from '../../pages/DataAnalytics/assets/tools/scikitlearn.svg'
import jupyterLogo from '../../pages/DataAnalytics/assets/tools/jupyter.svg'
import matplotlibLogo from '../../pages/DataAnalytics/assets/tools/matplotlib.svg'
import streamlitLogo from '../../pages/DataAnalytics/assets/tools/streamlit.svg'

const brandLogos = {
  excel: excelLogo,
  mysql: mysqlLogo,
  python: pythonLogo,
  powerbi: powerbiLogo,
  tableau: tableauLogo,
  numpy: numpyLogo,
  pandas: pandasLogo,
  scikit: scikitLogo,
  scikitlearn: scikitLogo,
  jupyter: jupyterLogo,
  matplotlib: matplotlibLogo,
  streamlit: streamlitLogo,
}

const lucideTools = {
  statistics: BarChart3,
  ai: Sparkles,
  git: GitBranch,
  docker: Layers,
  kubernetes: Cloud,
  cloud: Cloud,
  server: Server,
  terminal: Terminal,
  fastapi: Terminal,
  pytorch: Cpu,
  langchain: Bot,
  agents: Bot,
  seo: Search,
  ads: Megaphone,
  social: Share2,
  growth: TrendingUp,
  security: Shield,
  monitoring: Activity,
}

function ToolMark({ icon }) {
  if (brandLogos[icon]) {
    return <img src={brandLogos[icon]} alt="" loading="lazy" />
  }

  const LucideIcon = lucideTools[icon] || Code2
  return <LucideIcon className="da-tool-svg" strokeWidth={1.85} aria-hidden="true" />
}

export default function CourseTools({
  tools = [],
  eyebrow = 'Tools & skills',
  title = "Tools & Skills You Will Learn",
  subtitle = 'Learn the industry-standard software, libraries, and frameworks used by practitioners.',
}) {
  if (!tools || tools.length === 0) return null

  // 4 repetitions ensures a seamless 50% loop offset across any screen width
  const marqueeTools = [...tools, ...tools, ...tools, ...tools]

  return (
    <section id="tools" className="da-section bg-[color:var(--da-paper)] overflow-hidden">
      <div className="container-page mb-6 sm:mb-8">
        <FadeIn y={12}>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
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
