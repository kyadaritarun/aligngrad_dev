import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import HomePage from './pages/Home/Home.jsx'
import DataAnalyticsPage from './pages/DataAnalytics/DataAnalytics.jsx'
import DataSciencePage from './pages/DataScience/DataScience.jsx'
import DevOpsPage from './pages/DevOps/DevOps.jsx'
import AIPythonEngineerPage from './pages/AIPythonEngineer/AIPythonEngineer.jsx'
import AgenticAIPage from './pages/AgenticAI/AgenticAI.jsx'
import DigitalMarketingPage from './pages/DigitalMarketing/DigitalMarketing.jsx'
import StudentEnquiryPopup from './components/StudentEnquiryPopup.jsx'

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        document.querySelector(hash)?.scrollIntoView()
      }, 0)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo(0, 0)
    return undefined
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <StudentEnquiryPopup />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/courses" element={<HomePage />} />
        <Route path="/data-analytics" element={<DataAnalyticsPage />} />
        <Route path="/data-science" element={<DataSciencePage />} />
        <Route path="/devops" element={<DevOpsPage />} />
        <Route path="/ai-python-engineer" element={<AIPythonEngineerPage />} />
        <Route path="/agentic-ai" element={<AgenticAIPage />} />
        <Route path="/digital-marketing" element={<DigitalMarketingPage />} />
      </Routes>
    </>
  )
}
