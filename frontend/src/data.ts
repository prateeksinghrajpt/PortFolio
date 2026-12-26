export const profile = {
  name: 'Prateek Singh',
  roles: ['AI Engineer', 'Data Scientist', 'Full Stack Developer'],
  location: 'Pune, Maharashtra',
  email: 'rajputprateeksingh075@gmail.com',
  github: 'https://github.com/prateeksinghrajpt',
  linkedin: 'https://www.linkedin.com/in/prateeksrajput/',
  leetcode: 'https://leetcode.com/u/prateeksinghrajput/',
  instagram: 'https://www.instagram.com/nisheethsinghrajput/',
  photo: '/prateek.png',
  summary: 'I build practical Generative AI applications, agentic workflows, RAG pipelines and the full stack around them, from the database and APIs to the interface people use.',
}

// LeetCode does not allow browser requests from other sites, so update these by hand.
export const leetcodeStats = { updated: 'Dec 2026', total: 567, easy: 379, medium: 172, hard: 16 }

export const stats = [
  { value: '1.5+', label: 'Years building AI software' },
  { value: String(leetcodeStats.total), label: 'LeetCode problems solved' },
  { value: '4', label: 'Featured projects' },
  { value: '6', label: 'Agents orchestrated in Forge' },
]

export type Category = 'Agentic AI' | 'RAG & Data' | 'Full Stack'

export type Project = {
  title: string
  tagline: string
  categories: Category[]
  problem: string
  built: string[]
  flow: string[]
  stack: string[]
  demo?: string
  code?: string
}

export const projects: Project[] = [
  {
    title: 'Agentic AI Chatbot',
    tagline: 'A tool-using assistant with hybrid retrieval and measured quality.',
    categories: ['Agentic AI', 'RAG & Data'],
    problem: 'Answer questions that need documents, live information or calculation, and measure whether retrieval is actually good.',
    built: [
      'LangGraph agent on GPT-OSS 120B that picks between document retrieval, web search, Wikipedia, stock prices and a calculator.',
      'Hybrid RAG: ChromaDB dense search plus BM25, followed by cross-encoder reranking.',
      'RAGAS Context Precision improved from 0.625 to 1.000, with Context Recall held at 1.000.',
      'LangSmith tracing and SQLite conversation memory; 1.10s P50 latency across 37 runs.',
    ],
    flow: ['Question', 'Agent picks a tool', 'Hybrid retrieval', 'Rerank', 'Answer'],
    stack: ['Python', 'LangGraph', 'Groq', 'ChromaDB', 'RAGAS', 'LangSmith'],
  },
  {
    title: 'Forge',
    tagline: 'Six agents that turn a plain-language requirement into a multi-file project.',
    categories: ['Agentic AI'],
    problem: 'Generate structured software projects from natural language while keeping a human in control of the plan.',
    built: [
      'Planner, Architect, Coder, Executor, Fixer and Packager agents orchestrated with LangGraph.',
      'Human-in-the-loop plan approval and SQLite workflow checkpointing.',
      'Error-driven correction from runtime feedback, with up to three retries per file.',
    ],
    flow: ['Plan', 'Approve', 'Architect', 'Code', 'Execute & fix', 'Package'],
    stack: ['Python', 'LangGraph', 'Groq', 'Pydantic', 'SQLite'],
    demo: 'https://agentic-coding-agent.onrender.com/',
  },
  {
    title: 'SQL Pilot',
    tagline: 'Ask questions about your own files in plain English.',
    categories: ['RAG & Data', 'Full Stack'],
    problem: 'Explore uploaded data without setting up a database or writing SQL, and without unsafe queries.',
    built: [
      'Converts 8+ file formats into isolated, queryable DuckDB projects.',
      'Schema-aware text-to-SQL with SQL validation and read-only execution by default.',
      'Project isolation, CSRF protection and controlled mutation settings.',
    ],
    flow: ['Upload', 'DuckDB project', 'Question', 'Generate SQL', 'Validate', 'Result'],
    stack: ['Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'SQLGlot', 'React'],
    demo: 'https://sql-pilot-gamma.vercel.app/',
    code: 'https://github.com/prateeksinghrajpt/SQL_Pilot',
  },
  {
    title: 'OpsPilot',
    tagline: 'AI-assisted incident investigation with human approval.',
    categories: ['Agentic AI', 'Full Stack'],
    problem: 'Collect evidence during a production incident and suggest a probable cause without changing infrastructure on its own.',
    built: [
      'Simulates four failure scenarios, collects diagnostic evidence, manages incident states and writes structured reports.',
      'Configurable OpenAI-compatible LLMs with deterministic fallback behaviour.',
      'PostgreSQL persistence, Docker Compose, health monitoring and human approval for remediation actions.',
    ],
    flow: ['Incident', 'Collect evidence', 'AI analysis', 'Report', 'Human approval'],
    stack: ['Python', 'FastAPI', 'LLMs', 'PostgreSQL', 'Docker'],
    demo: 'https://ops-pilot-seven-delta.vercel.app/',
    code: 'https://github.com/prateeksinghrajpt/Ops-Pilot',
  },
]

export const experience = [
  {
    period: 'Sep 2025 - Present',
    role: 'Member of Technical Staff (AI)',
    company: 'CCTech',
    project: 'Design Rule Checker',
    points: [
      'Built an AI document pipeline with Azure AI Document Intelligence and LLMs that turns engineering documents into structured Markdown and extracts design rules.',
      'Developed reusable FastAPI components and REST APIs with background execution, authentication/RBAC, PostgreSQL, Redis caching and centralized error handling.',
      'Implemented multi-stage duplicate and contradiction detection using hashing, embedding similarity and LLM validation.',
      'Connected extracted rules to specifications, execution plans and MCP-based NXOpen code generation.',
      'Improved reliability with database-backed jobs, retries, audit records, Application Insights and CI/CD.',
    ],
  },
  {
    period: 'Dec 2024 - Apr 2025',
    role: 'ML Intern',
    company: 'Infotact Solutions',
    project: 'Conversational AI and machine learning',
    points: [
      'Built an SOP-driven conversational AI application with RAG, LangChain and LangGraph.',
      'Built cryptocurrency forecasting workflows with ARIMA, LSTM and Prophet.',
      'Worked on a fraud-detection pipeline using Kafka and Spark.',
    ],
  },
  {
    period: 'May 2024 - Jul 2024',
    role: 'Data Science Intern',
    company: 'IIT Roorkee',
    project: 'Driver visual-attention analysis',
    points: ['Developed gaze-fixation mapping from Pupil Core eye-tracking data with K-means clustering, processing 1,000+ driving scenarios.'],
  },
]

export const dataScience = [
  { title: 'Time-series forecasting', text: 'Cryptocurrency forecasting workflows comparing classical, deep-learning and additive models.', tags: ['ARIMA', 'LSTM', 'Prophet'] },
  { title: 'Streaming fraud detection', text: 'Contributed to a fraud-detection pipeline processing events through a streaming stack.', tags: ['Kafka', 'Spark', 'Machine Learning'] },
  { title: 'Eye-tracking analytics', text: 'Clustered gaze data from 1,000+ driving scenarios to study driver visual attention.', tags: ['K-means', 'Pupil Core', 'Python'] },
  { title: 'Retrieval evaluation', text: 'Measured and tuned RAG quality with precision, recall, tracing and latency metrics.', tags: ['RAGAS', 'LangSmith', 'Reranking'] },
]

export const skills = [
  { title: 'Generative & Agentic AI', about: 'Design multi-step and multi-agent workflows with tool use, structured outputs and human approval.', items: ['LLMs', 'Agentic AI', 'Multi-Agent Systems', 'LangChain', 'LangGraph', 'Azure OpenAI', 'Groq', 'Prompt Engineering', 'Function Calling', 'Structured Outputs', 'MCP'] },
  { title: 'RAG & Vector Search', about: 'Build retrieval from chunking and indexing through hybrid search and reranking.', items: ['Embeddings', 'Semantic Search', 'Hybrid Retrieval', 'BM25', 'Cross-Encoder Reranking', 'Chunking', 'Indexing', 'ChromaDB', 'FAISS', 'Pinecone', 'Azure AI Search'] },
  { title: 'Data Science & ML', about: 'Forecasting, clustering and streaming analysis, from raw data to usable findings.', items: ['Machine Learning', 'Deep Learning', 'Time-Series Forecasting', 'ARIMA', 'LSTM', 'Prophet', 'K-means Clustering', 'Data Processing', 'Spark', 'Kafka'] },
  { title: 'AI Evaluation & Reliability', about: 'Measure quality and keep AI features dependable when models or services fail.', items: ['RAGAS', 'LangSmith', 'Retrieval Evaluation', 'LLM Validation', 'Human-in-the-Loop', 'Retries & Fallbacks', 'Monitoring'] },
  { title: 'Backend Engineering', about: 'Design secure, asynchronous APIs and services that other teams and interfaces can build on.', items: ['Python', 'FastAPI', 'REST APIs', 'Microservices', 'AsyncIO', 'Pydantic', 'Dependency Injection', 'JWT / OAuth', 'RBAC', 'API Integration'] },
  { title: 'Frontend', about: 'Ship typed web interfaces connected to the APIs behind them.', items: ['React', 'TypeScript'] },
  { title: 'Databases', about: 'Model, query and cache application and analytics data.', items: ['SQL', 'PostgreSQL', 'Redis', 'SQLite', 'DuckDB', 'SQLAlchemy', 'Database Design', 'Query Optimization'] },
  { title: 'Cloud & Delivery', about: 'Containerise, deploy and observe applications.', items: ['Microsoft Azure', 'Document Intelligence', 'Application Insights', 'Docker', 'CI/CD', 'Render', 'Vercel', 'Git'] },
  { title: 'Engineering Foundations', about: 'The fundamentals behind design decisions and problem solving.', items: ['System Design', 'Data Structures & Algorithms', 'OOP', 'Debugging'] },
  { title: 'Maths', about: 'The basis for modelling and evaluation.', items: ['Statistics', 'Probability'] },
]

export const outsideWork = [
  { title: 'Strength training', text: 'Heavy lifting and physique training, including a 190 kg deadlift at 63 kg bodyweight.' },
  { title: 'Fitness content', text: 'I share reels about lifting, discipline and self-improvement on Instagram as @nisheethsinghrajput.' },
  { title: 'Running', text: 'Endurance alongside strength, including a 10K marathon.' },
]

export const certifications = [
  { name: 'Machine Learning with Python', issuer: 'Coursera', url: 'https://www.coursera.org/account/accomplishments/verify/8PQVE63CQXDE' },
  { name: 'SQL (Advanced)', issuer: 'HackerRank', url: 'https://www.hackerrank.com/certificates/f34fabbb7186' },
]
