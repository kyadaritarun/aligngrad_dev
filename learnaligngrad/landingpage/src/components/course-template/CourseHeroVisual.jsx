import { useState } from 'react'
import {
  Brain,
  Cpu,
  GitBranch,
  Terminal,
  Activity,
  CheckCircle2,
  Sparkles,
  TrendingUp,
  Layers,
  ArrowUpRight,
  Database,
  Server,
  Cloud,
  Code2,
  Bot,
  Play,
  Share2,
  Target,
  Zap,
} from 'lucide-react'
import CourseHeroStories from './CourseHeroStories'

export default function CourseHeroVisual({ courseId = 'data-science' }) {
  return <CourseHeroStories courseId={courseId} />
}

// ----------------------------------------------------
// 1. DATA SCIENCE HERO VISUAL
// ----------------------------------------------------
function DataScienceVisual() {
  const [activeTab, setActiveTab] = useState('metrics')

  return (
    <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50">
      {/* Top Header Bar */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Brain className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800">ML Model Workbench</span>
              <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                Live
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Scikit-Learn · Python 3.11</p>
          </div>
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Epoch 48 / 50
        </div>
      </div>

      {/* Interactive Tabs */}
      <div className="mt-3 flex gap-1 rounded-lg bg-slate-100/80 p-1 text-xs">
        <button
          type="button"
          onClick={() => setActiveTab('metrics')}
          className={`flex-1 rounded-md py-1.5 font-medium transition ${
            activeTab === 'metrics'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Model Performance
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('pipeline')}
          className={`flex-1 rounded-md py-1.5 font-medium transition ${
            activeTab === 'pipeline'
              ? 'bg-white text-blue-600 shadow-sm'
              : 'text-slate-600 hover:text-slate-900'
          }`}
        >
          Feature Importance
        </button>
      </div>

      {/* Main Studio View */}
      {activeTab === 'metrics' ? (
        <div className="mt-3.5 space-y-3">
          {/* Key Metric Badges */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-xl border border-blue-100 bg-blue-50/50 p-2.5 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-blue-700">Accuracy</span>
              <p className="text-lg font-bold text-slate-900">94.8%</p>
              <span className="text-[10px] font-medium text-emerald-600">+3.2% vs baseline</span>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">ROC-AUC</span>
              <p className="text-lg font-bold text-slate-900">0.962</p>
              <span className="text-[10px] font-medium text-slate-500">Optimal threshold</span>
            </div>
            <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5 text-center">
              <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">F1-Score</span>
              <p className="text-lg font-bold text-slate-900">0.924</p>
              <span className="text-[10px] font-medium text-blue-600">Balanced class</span>
            </div>
          </div>

          {/* Model Curve / Visual Simulation */}
          <div className="rounded-xl border border-slate-200/80 bg-slate-900 p-3 text-white">
            <div className="flex items-center justify-between text-[11px] text-slate-400">
              <span className="font-mono">churn_random_forest.py</span>
              <span className="text-emerald-400">Converged</span>
            </div>
            <div className="mt-2 font-mono text-[11px] leading-relaxed text-slate-300">
              <p className="text-purple-400">from sklearn.ensemble import RandomForestClassifier</p>
              <p className="text-slate-300">
                model = RandomForestClassifier(n_estimators=100, max_depth=8)
              </p>
              <p className="text-blue-300">model.fit(X_train, y_train)</p>
              <p className="text-emerald-400 mt-1"># Test Score: 94.8% accuracy achieved</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-3.5 space-y-2.5">
          <div className="space-y-2">
            {[
              { label: 'Customer Lifetime Tenure', pct: 86, color: 'bg-blue-600' },
              { label: 'Monthly Contract Value', pct: 72, color: 'bg-indigo-600' },
              { label: 'Usage Frequency / Week', pct: 58, color: 'bg-cyan-500' },
              { label: 'Customer Support Tickets', pct: 44, color: 'bg-emerald-500' },
            ].map((f) => (
              <div key={f.label} className="rounded-lg border border-slate-100 bg-slate-50/80 p-2 text-xs">
                <div className="flex justify-between font-medium text-slate-700">
                  <span>{f.label}</span>
                  <span className="font-bold">{f.pct}%</span>
                </div>
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div className={`h-full rounded-full ${f.color}`} style={{ width: `${f.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Bottom Floating Skill Tag Badges */}
      <div className="mt-3.5 flex flex-wrap items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
        <div className="flex items-center gap-1.5 text-slate-600">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
          <span className="font-medium">Industry-standard ML workflows</span>
        </div>
        <div className="flex gap-1.5 font-mono text-[10px] text-blue-700">
          <span className="rounded bg-blue-50 px-1.5 py-0.5">Pandas</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5">Scikit-learn</span>
          <span className="rounded bg-blue-50 px-1.5 py-0.5">SQL</span>
        </div>
      </div>
    </div>
  )
}

// ----------------------------------------------------
// 2. DEVOPS HERO VISUAL
// ----------------------------------------------------
function DevOpsVisual() {
  const [pipelineState, setPipelineState] = useState('passed')

  return (
    <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-orange-600">
            <Cloud className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800">CI/CD Production Delivery</span>
              <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                AWS · K8s
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Pipeline #142 · main branch</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          99.99% Uptime
        </div>
      </div>

      {/* 4-Stage Continuous Delivery Pipeline */}
      <div className="mt-3.5 space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Active Pipeline Stages
        </span>
        <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
          {[
            { step: 'Lint & Test', status: 'Passed', time: '14s', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
            { step: 'Build Image', status: 'Dockerized', time: '38s', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
            { step: 'Security Scan', status: '0 Vulns', time: '22s', bg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
            { step: 'K8s Deploy', status: 'Rolling', time: 'Live', bg: 'bg-blue-50 border-blue-200 text-blue-700' },
          ].map((s) => (
            <div key={s.step} className={`rounded-xl border p-2 ${s.bg}`}>
              <span className="block font-semibold">{s.step}</span>
              <span className="mt-1 block text-[10px] opacity-80">{s.status}</span>
              <span className="mt-0.5 block font-mono text-[9px] opacity-60">{s.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Terminal & Cluster Health Box */}
      <div className="mt-3.5 rounded-xl border border-slate-800 bg-slate-900 p-3 text-white">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-red-500" />
            <span className="h-2 w-2 rounded-full bg-yellow-500" />
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="ml-1 font-mono text-[10px]">kubectl get pods -n production</span>
          </div>
          <span className="font-mono text-[10px] text-emerald-400">Ready: 6/6</span>
        </div>

        <div className="mt-2.5 font-mono text-[11px] leading-relaxed text-slate-300">
          <div className="flex justify-between text-slate-400 text-[10px]">
            <span>NAME</span>
            <span>READY</span>
            <span>STATUS</span>
            <span>RESTARTS</span>
          </div>
          <div className="flex justify-between text-emerald-400 text-[10px]">
            <span>api-gateway-7f99b</span>
            <span>1/1</span>
            <span>Running</span>
            <span>0 (4d)</span>
          </div>
          <div className="flex justify-between text-emerald-400 text-[10px]">
            <span>auth-service-58dc4</span>
            <span>1/1</span>
            <span>Running</span>
            <span>0 (4d)</span>
          </div>
          <div className="flex justify-between text-emerald-400 text-[10px]">
            <span>worker-cluster-12b</span>
            <span>1/1</span>
            <span>Running</span>
            <span>0 (4d)</span>
          </div>
        </div>
      </div>

      {/* Bottom Infrastructure Metric Strip */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
        <div className="flex items-center gap-1.5 text-slate-600">
          <Activity className="h-3.5 w-3.5 text-blue-600" />
          <span>Latency: <strong className="font-semibold text-slate-900">14ms</strong></span>
        </div>
        <div className="flex gap-1.5 font-mono text-[10px] text-slate-700">
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium">Terraform</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium">Docker</span>
          <span className="rounded bg-slate-100 px-1.5 py-0.5 font-medium">Kubernetes</span>
        </div>
      </div>
    </div>
  )
}

// ----------------------------------------------------
// 3. AI PYTHON ENGINEER HERO VISUAL
// ----------------------------------------------------
function AIPythonVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
            <Code2 className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800">FastAPI LLM Inference Service</span>
              <span className="rounded-full bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold text-blue-600">
                PyTorch · LangChain
              </span>
            </div>
            <p className="text-[11px] text-slate-500">v2.1 Endpoint · 78 tokens/sec</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          Status: 200 OK
        </div>
      </div>

      {/* Code Editor Window */}
      <div className="mt-3.5 rounded-xl border border-slate-800 bg-slate-900 p-3.5 text-white">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2 text-[11px] text-slate-400">
          <span className="font-mono text-[10px]">app/main.py</span>
          <span className="rounded bg-slate-800 px-2 py-0.5 text-[10px] text-emerald-400">Async Stream</span>
        </div>

        <pre className="mt-2.5 font-mono text-[11px] leading-relaxed text-slate-300 overflow-x-auto">
          <code>
            <span className="text-purple-400">@app.post</span>(<span className="text-emerald-300">"/v1/generate"</span>)
            {'\n'}
            <span className="text-blue-400">async def</span> <span className="text-yellow-300">ai_completion</span>(req: PromptRequest):
            {'\n'}    embeddings = <span className="text-blue-300">await</span> embed_model.<span className="text-yellow-300">encode</span>(req.text)
            {'\n'}    context = vector_db.<span className="text-yellow-300">similarity_search</span>(embeddings, top_k=<span className="text-orange-400">5</span>)
            {'\n'}    <span className="text-blue-400">return</span> StreamingResponse(llm.<span className="text-yellow-300">stream</span>(context))
          </code>
        </pre>
      </div>

      {/* Runtime Stats */}
      <div className="mt-3.5 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-2">
          <span className="text-[10px] text-slate-500">Inference Latency</span>
          <p className="font-bold text-slate-900">112 ms</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-2">
          <span className="text-[10px] text-slate-500">Vector Embeddings</span>
          <p className="font-bold text-slate-900">1,536-dim</p>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-2">
          <span className="text-[10px] text-slate-500">Cosine Similarity</span>
          <p className="font-bold text-emerald-600">0.962</p>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
        <span className="text-slate-600">Production-grade AI microservices</span>
        <div className="flex gap-1.5 font-mono text-[10px] text-emerald-700">
          <span className="rounded bg-emerald-50 px-1.5 py-0.5">FastAPI</span>
          <span className="rounded bg-emerald-50 px-1.5 py-0.5">ChromaDB</span>
          <span className="rounded bg-emerald-50 px-1.5 py-0.5">PyTorch</span>
        </div>
      </div>
    </div>
  )
}

// ----------------------------------------------------
// 4. AGENTIC AI HERO VISUAL
// ----------------------------------------------------
function AgenticAIVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
            <Bot className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800">Autonomous Agent Network</span>
              <span className="rounded-full bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold text-indigo-600">
                LangGraph · ReAct
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Goal: Execute market research & code validation</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
          Active Agent Loop
        </div>
      </div>

      {/* Multi-Agent Node Architecture */}
      <div className="mt-3.5 space-y-2">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Autonomous Agent Execution Graph
        </span>
        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-2.5">
            <span className="text-[10px] font-bold uppercase text-indigo-700">Supervisor</span>
            <p className="mt-1 font-bold text-slate-800">Planning Agent</p>
            <span className="text-[10px] text-indigo-600">Decomposes goal</span>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <span className="text-[10px] font-bold uppercase text-slate-500">Tool Executor</span>
            <p className="mt-1 font-bold text-slate-800">Web & Python Tool</p>
            <span className="text-[10px] text-emerald-600">2 API calls</span>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <span className="text-[10px] font-bold uppercase text-slate-500">Evaluator</span>
            <p className="mt-1 font-bold text-slate-800">Verifier Agent</p>
            <span className="text-[10px] text-blue-600">Validation pass</span>
          </div>
        </div>
      </div>

      {/* Reasoning Trace Log */}
      <div className="mt-3.5 rounded-xl border border-slate-800 bg-slate-900 p-3 text-white">
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="font-mono text-[10px]">thought_action_loop.log</span>
          <span className="text-emerald-400 text-[10px]">Step 3 of 4</span>
        </div>
        <div className="mt-2 space-y-1.5 font-mono text-[11px] text-slate-300">
          <p className="text-indigo-400">[Thought]: Need financial ratio metrics from SEC filing database.</p>
          <p className="text-amber-300">[Action]: execute_tool("sec_search", ticker="AAPL", q="operating_margin")</p>
          <p className="text-emerald-400">[Observation]: Operating margin 30.7%, free cash flow $108B.</p>
          <p className="text-slate-400">[Decision]: Synthesizing comparative summary for human reviewer.</p>
        </div>
      </div>

      {/* Bottom Tools Tag */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
        <span className="text-slate-600">Human-in-the-loop oversight enabled</span>
        <div className="flex gap-1.5 font-mono text-[10px] text-indigo-700">
          <span className="rounded bg-indigo-50 px-1.5 py-0.5">LangGraph</span>
          <span className="rounded bg-indigo-50 px-1.5 py-0.5">CrewAI</span>
          <span className="rounded bg-indigo-50 px-1.5 py-0.5">Tool Calling</span>
        </div>
      </div>
    </div>
  )
}

// ----------------------------------------------------
// 5. DIGITAL MARKETING HERO VISUAL
// ----------------------------------------------------
function DigitalMarketingVisual() {
  return (
    <div className="relative mx-auto w-full max-w-lg rounded-2xl border border-slate-200/80 bg-white p-5 shadow-xl shadow-slate-200/50">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-pink-600">
            <TrendingUp className="h-4.5 w-4.5" />
          </span>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-slate-800">Growth & Performance Dashboard</span>
              <span className="rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-600">
                Live Campaign
              </span>
            </div>
            <p className="text-[11px] text-slate-500">Google Ads · Meta Ads · GA4 Analytics</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
          ROAS: 4.8x
        </div>
      </div>

      {/* Key Metric Highlights */}
      <div className="mt-3.5 grid grid-cols-3 gap-2.5 text-center">
        <div className="rounded-xl border border-pink-100 bg-pink-50/40 p-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-pink-700">Total ROAS</span>
          <p className="text-lg font-bold text-slate-900">4.82x</p>
          <span className="text-[10px] font-medium text-emerald-600">+1.2x vs target</span>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Cost Per Acq.</span>
          <p className="text-lg font-bold text-slate-900">₹320</p>
          <span className="text-[10px] font-medium text-emerald-600">-18% lower CAC</span>
        </div>
        <div className="rounded-xl border border-slate-100 bg-slate-50 p-2.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">Conv. Rate</span>
          <p className="text-lg font-bold text-slate-900">5.4%</p>
          <span className="text-[10px] font-medium text-blue-600">1,420 leads</span>
        </div>
      </div>

      {/* Omnichannel Acquisition Breakdown */}
      <div className="mt-3.5 space-y-2 rounded-xl border border-slate-100 bg-slate-50/80 p-3">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Channel Attribution & Conversion Funnel
        </span>
        <div className="space-y-2 text-xs">
          {[
            { channel: 'Google Search Ads (Intent)', share: 45, conversions: '640 conv.', color: 'bg-blue-600' },
            { channel: 'Meta Instagram & Reels (Prospecting)', share: 35, conversions: '495 conv.', color: 'bg-pink-600' },
            { channel: 'Organic SEO & Content (Long-term)', share: 20, conversions: '285 conv.', color: 'bg-emerald-600' },
          ].map((c) => (
            <div key={c.channel} className="space-y-1">
              <div className="flex justify-between font-medium text-slate-700 text-[11px]">
                <span>{c.channel}</span>
                <span className="font-semibold text-slate-900">{c.conversions}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                <div className={`h-full rounded-full ${c.color}`} style={{ width: `${c.share}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Footer Badges */}
      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px]">
        <span className="text-slate-600">Data-driven performance attribution</span>
        <div className="flex gap-1.5 font-mono text-[10px] text-pink-700">
          <span className="rounded bg-pink-50 px-1.5 py-0.5">GA4</span>
          <span className="rounded bg-pink-50 px-1.5 py-0.5">Meta Ads</span>
          <span className="rounded bg-pink-50 px-1.5 py-0.5">SEMrush</span>
        </div>
      </div>
    </div>
  )
}
