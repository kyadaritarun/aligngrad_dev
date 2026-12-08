export const curriculum = [
  {
    id: '01',
    title: 'Modern Python & Object-Oriented Design',
    summary: 'Write production-ready, clean, and maintainable Python code.',
    topics: [
      'Advanced data structures and list/dict comprehensions',
      'Object-Oriented Programming (Classes, inheritance, dunder methods)',
      'Type hinting and code validation with MyPy',
      'Virtual environments, Pip, Poetry, and project packaging',
    ],
  },
  {
    id: '02',
    title: 'Asynchronous Python & Concurrency',
    summary: 'Handle concurrent network requests and high-performance I/O.',
    topics: [
      'Synchronous vs. asynchronous execution concepts',
      'Using async and await with the asyncio event loop',
      'Concurrent API calling and background tasks',
      'Exception handling and logging in asynchronous services',
    ],
  },
  {
    id: '03',
    title: 'Building Modern APIs with FastAPI',
    summary: 'Develop lightning-fast REST endpoints with automatic documentation.',
    topics: [
      'FastAPI architecture, routing, and path/query parameters',
      'Request and response validation using Pydantic models',
      'Dependency injection and middleware configuration',
      'JWT authentication and API key security best practices',
    ],
  },
  {
    id: '04',
    title: 'Databases & Vector Storage',
    summary: 'Store application records and generate mathematical vector embeddings.',
    topics: [
      'PostgreSQL relational modeling and SQLAlchemy ORM',
      'Database migrations using Alembic',
      'What are vector embeddings and similarity metrics?',
      'Vector indexing and querying with ChromaDB and Pinecone',
    ],
  },
  {
    id: '05',
    title: 'AI Models & Structured Prompt Engineering',
    summary: 'Integrate Large Language Models into software workflows.',
    topics: [
      'OpenAI and Anthropic API integration in Python',
      'System prompts, role prompting, and few-shot examples',
      'Enforcing strict JSON and Pydantic outputs from LLMs',
      'Function calling and programmatic tool invocation',
    ],
  },
  {
    id: '06',
    title: 'Retrieval-Augmented Generation (RAG)',
    summary: 'Connect foundation models to external documents and custom data.',
    topics: [
      'Document parsing, cleaning, and text chunking strategies',
      'Building semantic search indexes over custom knowledge bases',
      'Retrieval QA chains and contextual compression',
      'Eliminating hallucinations through source citations',
    ],
  },
  {
    id: '07',
    title: 'Interactive Frontend with Streamlit',
    summary: 'Build clean, interactive web interfaces for your AI backend.',
    topics: [
      'Streamlit widgets, state management, and page layouts',
      'Streaming responses in real-time to the browser',
      'Chat interface components and file upload processing',
      'Connecting Streamlit to backend FastAPI services',
    ],
  },
  {
    id: '08',
    title: 'Dockerization, Security & Production Capstone',
    summary: 'Deploy your complete AI application securely to cloud servers.',
    topics: [
      'Containerizing Python apps with optimized multi-stage Dockerfiles',
      'Environment variable protection and secrets management',
      'Rate limiting, token usage tracking, and cost optimization',
      'Final capstone: End-to-end intelligent knowledge application',
    ],
  },
]
