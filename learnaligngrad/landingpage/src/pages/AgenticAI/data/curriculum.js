export const curriculum = [
  {
    id: '01',
    title: 'Foundations of Agentic Systems & Reasoning',
    summary: 'Understand the transition from single-turn prompts to autonomous reasoning loops.',
    topics: [
      'Evolution from chatbots to autonomous agent architectures',
      'The ReAct (Reason + Act) loop and cognitive architectures',
      'Function calling schemas and structured model outputs',
      'Handling model errors, malformed responses, and retries',
    ],
  },
  {
    id: '02',
    title: 'Tool Calling & External API Connectors',
    summary: 'Equip models with dynamic tools to interact with the outside world.',
    topics: [
      'Defining custom tools in Python with strict type schemas',
      'Web search, browser interaction, and calculation tools',
      'Database query execution tools with security sandboxing',
      'Dynamic tool selection based on contextual task needs',
    ],
  },
  {
    id: '03',
    title: 'Short-Term State & Long-Term Memory',
    summary: 'Maintain execution history and semantic memory across interactions.',
    topics: [
      'Session state, token management, and message truncation',
      'Summary memory buffers and episodic reflection',
      'Semantic memory using vector stores and embeddings',
      'User profile and preference persistence across sessions',
    ],
  },
  {
    id: '04',
    title: 'Stateful Graph Workflows with LangGraph',
    summary: 'Build cyclic, durable, stateful agent execution graphs in Python.',
    topics: [
      'Graph nodes, state schemas, and conditional routing edges',
      'Handling loops, termination conditions, and cycle detection',
      'State checkpointing and time-travel debugging in LangGraph',
      'Building fault-tolerant multi-step agent pipelines',
    ],
  },
  {
    id: '05',
    title: 'Multi-Agent Systems & Coordination with CrewAI',
    summary: 'Orchestrate autonomous agent squads with specialized personas and roles.',
    topics: [
      'Hierarchical vs. sequential agent collaboration models',
      'Role definition: goals, backstories, and tool assignments',
      'Inter-agent message delegation, critique, and reviews',
      'Consensus mechanisms and conflict resolution between agents',
    ],
  },
  {
    id: '06',
    title: 'Agentic RAG & Dynamic Information Retrieval',
    summary: 'Build self-corrective and adaptive retrieval pipelines.',
    topics: [
      'Query rewriting, decomposition, and multi-query retrieval',
      'Self-reflective RAG: Evaluating retrieval document relevance',
      'Web fallback when internal knowledge stores lack answers',
      'Strict source attribution and ground truth verification',
    ],
  },
  {
    id: '07',
    title: 'Human-in-the-Loop, Guardrails & Safety',
    summary: 'Implement safety checkpoints, permission gates, and execution limits.',
    topics: [
      'Human approval gates for destructive or financial actions',
      'Token consumption limits, timeouts, and cost control',
      'Input/output safety guardrails with NeMo and Llama Guard',
      'Comprehensive telemetry, tracing, and agent observability',
    ],
  },
  {
    id: '08',
    title: 'Production Deployment & Autonomous Capstone',
    summary: 'Deploy an autonomous enterprise operations agent system.',
    topics: [
      'Packaging agent graphs into asynchronous FastAPI microservices',
      'Streamlit monitoring dashboards for real-time agent tracking',
      'Benchmarking agent success rates on standardized test suites',
      'Final capstone: Autonomous multi-step enterprise agent deployment',
    ],
  },
]
