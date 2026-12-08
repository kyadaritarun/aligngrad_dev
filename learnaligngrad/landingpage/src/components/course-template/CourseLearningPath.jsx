import SectionHeading from '../../pages/DataAnalytics/components/SectionHeading'
import FadeIn, { FadeInGroup, FadeInItem } from '../../pages/DataAnalytics/components/FadeIn'
import {
  LinuxIcon,
  GitIcon,
  DockerIcon,
  JenkinsIcon,
  AwsIcon,
  KubernetesIcon,
  TerraformIcon,
  PythonIcon,
  ExcelIcon,
  PowerBiIcon,
  TableauIcon,
  SqlIcon,
  PandasIcon,
  ScikitLearnIcon,
  FastApiIcon,
  PostgresIcon,
  OpenAiIcon,
  LangChainIcon,
  StreamlitIcon,
  GoogleSeoIcon,
  GoogleAdsIcon,
  MetaIcon,
  Ga4Icon,
  EmailMarketingIcon,
  MonitoringIcon,
  LangGraphIcon,
  CrewAiIcon,
  DataFoundationsIcon,
  AppliedStatsIcon,
  EdaIcon,
  UnsupervisedIcon,
  ModelEvalIcon,
  MlCapstoneIcon,
  AsyncIcon,
  AgenticFoundationsIcon,
  ToolCallingIcon,
  AgenticMemoryIcon,
  AgenticRagIcon,
  SafetyGuardrailsIcon,
  AgenticCapstoneIcon,
  MarketingPersonasIcon,
  CopywritingIcon,
  GrowthMarketingIcon,
} from './TopicIcons'

function getTopicIcon(item) {
  if (!item) return DataFoundationsIcon
  const title = (item.title || '').toLowerCase()
  const icon = (item.icon || '').toLowerCase()

  // 1. Linux & Shell Scripting
  if (title.includes('linux') || icon === 'linux') return LinuxIcon

  // 2. Git & GitHub
  if (title.includes('git') || icon === 'git' || icon === 'github') return GitIcon

  // 3. Docker Containerization
  if (title.includes('docker') || icon === 'docker') return DockerIcon

  // 4. CI/CD & Jenkins
  if (title.includes('jenkins') || title.includes('ci/cd') || icon === 'jenkins' || icon === 'ci') return JenkinsIcon

  // 5. Cloud Fundamentals (AWS)
  if (title.includes('aws') || (title.includes('cloud') && !title.includes('docker') && !title.includes('capstone')) || icon === 'aws') return AwsIcon

  // 6. Kubernetes Orchestration
  if (title.includes('kubernetes') || icon === 'kubernetes' || icon === 'k8s') return KubernetesIcon

  // 7. Infrastructure as Code (Terraform)
  if (title.includes('terraform') || icon === 'terraform' || icon === 'iac') return TerraformIcon

  // 8. Monitoring & Capstone Rollout (Prometheus / Grafana)
  if (title.includes('monitoring') || title.includes('prometheus') || title.includes('grafana') || icon === 'monitoring') return MonitoringIcon

  // 9. Python
  if (title.includes('python') || icon === 'python') return PythonIcon

  // 10. Excel
  if (title.includes('excel') || icon === 'excel') return ExcelIcon

  // 11. Power BI
  if (title.includes('power bi') || icon === 'powerbi') return PowerBiIcon

  // 12. Tableau & Visualization
  if (title.includes('tableau') || icon === 'tableau') return TableauIcon

  // 13. SQL & Databases
  if (title.includes('sql') || icon === 'sql' || icon === 'mysql') return SqlIcon

  // 14. Pandas
  if (title.includes('pandas') || icon === 'pandas') return PandasIcon

  // 15. Scikit-learn / Supervised Learning
  if (title.includes('scikit') || title.includes('supervised') || icon === 'scikit') return ScikitLearnIcon

  // 16. Unsupervised Learning / Clustering
  if (title.includes('unsupervised') || title.includes('clustering') || icon === 'unsupervised') return UnsupervisedIcon

  // 17. Exploratory Data Analysis (EDA)
  if (title.includes('exploratory') || title.includes('eda') || icon === 'eda' || icon === 'viz') return EdaIcon

  // 18. Statistics / Applied Statistics
  if (title.includes('statistic') || icon === 'stats') return AppliedStatsIcon

  // 19. Model Evaluation & Tuning
  if (title.includes('evaluation') || title.includes('tuning') || icon === 'evaluation') return ModelEvalIcon

  // 20. FastAPI
  if (title.includes('fastapi') || (title.includes('api') && !title.includes('ai api')) || icon === 'fastapi') return FastApiIcon

  // 21. Relational & Vector Data / Postgres
  if (title.includes('vector data') || title.includes('postgres') || icon === 'postgres') return PostgresIcon

  // 22. AI APIs & Prompt Engineering / Generative AI
  if (title.includes('generative ai') || title.includes('prompt') || title.includes('openai') || icon === 'openai') return OpenAiIcon

  // 23. LangChain & RAG Workflows
  if (title.includes('langchain') || icon === 'langchain') return LangChainIcon

  // 24. Streamlit / Interactive Frontends
  if (title.includes('streamlit') || title.includes('frontend') || icon === 'streamlit') return StreamlitIcon

  // 25. Asynchronous Programming
  if (title.includes('async') || icon === 'async') return AsyncIcon

  // 26. Agentic Foundations / Cognitive Systems
  if (title.includes('agentic system') || title.includes('foundations of agentic') || icon === 'agentic') return AgenticFoundationsIcon

  // 27. Tool Calling & API Execution
  if (title.includes('tool calling') || icon === 'tools') return ToolCallingIcon

  // 28. Memory & State Management
  if (title.includes('memory') || icon === 'memory') return AgenticMemoryIcon

  // 29. LangGraph / Cyclic Workflows
  if (title.includes('langgraph') || title.includes('cyclic') || icon === 'langgraph') return LangGraphIcon

  // 30. CrewAI / Multi-Agent Squads
  if (title.includes('crewai') || title.includes('multi-agent') || icon === 'crewai') return CrewAiIcon

  // 31. Agentic RAG
  if (title.includes('agentic rag') || icon === 'rag') return AgenticRagIcon

  // 32. Human-in-the-Loop & Safety
  if (title.includes('safety') || title.includes('guardrail') || title.includes('human-in-the-loop') || icon === 'safety') return SafetyGuardrailsIcon

  // 33. Google SEO / Search Engine Optimization
  if (title.includes('seo') || title.includes('search engine optimization') || icon === 'seo') return GoogleSeoIcon

  // 34. Google Ads / Search Engine Marketing
  if (title.includes('google ads') || title.includes('search engine marketing') || icon === 'ads') return GoogleAdsIcon

  // 35. Meta & Social Media Advertising
  if (title.includes('meta') || title.includes('social media') || icon === 'meta' || icon === 'social') return MetaIcon

  // 36. Email Marketing & Lead Nurturing
  if (title.includes('email') || title.includes('newsletter') || icon === 'email') return EmailMarketingIcon

  // 37. Web Analytics with GA4
  if (title.includes('ga4') || title.includes('google analytics') || title.includes('web analytics') || icon === 'ga4') return Ga4Icon

  // 38. Content Strategy & Copywriting
  if (title.includes('content') || title.includes('copywriting') || icon === 'content') return CopywritingIcon

  // 39. Marketing Fundamentals & Personas
  if (title.includes('persona') || title.includes('marketing fundamentals') || icon === 'marketing') return MarketingPersonasIcon

  // 40. Data Foundations
  if (title.includes('data foundations') || icon === 'foundations') return DataFoundationsIcon

  // 41. Capstones
  if (title.includes('growth capstone') || (title.includes('capstone') && title.includes('growth')) || icon === 'growth') return GrowthMarketingIcon
  if (title.includes('autonomous agent capstone')) return AgenticCapstoneIcon
  if (title.includes('machine learning capstone')) return MlCapstoneIcon
  if (title.includes('production ai app capstone')) return DockerIcon
  if (title.includes('capstone')) return MlCapstoneIcon

  return DataFoundationsIcon
}

export default function CourseLearningPath() {
  return null
}

  return (
    <section id="learn" className="da-section bg-white">
      <div className="container-page">
        <FadeIn y={12}>
          <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        </FadeIn>
        <FadeInGroup as="ol" className="da-learn" stagger={0.05} delay={0.06}>
          {learnPath.map((item, index) => {
            const Icon = getTopicIcon(item)
            return (
              <FadeInItem key={`${item.title}-${index}`} as="li" className="da-learn-item" y={12}>
                <span className="da-learn-icon" aria-hidden="true">
                  <Icon className="w-full h-full" />
                </span>
                <h3 className="da-h3">{item.title}</h3>
                <p className="da-meta">{item.text}</p>
              </FadeInItem>
            )
          })}
        </FadeInGroup>
      </div>
    </section>
  )
}


