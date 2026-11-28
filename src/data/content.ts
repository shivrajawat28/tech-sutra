export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  description: string;
  tags: string[];
  features: string[];
  architectureSummary: string;
  metric: string;
  iconName: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  subtitle: string;
  category: 'AI/ML' | 'Full-Stack';
  tag: string;
  description: string;
  problem: string;
  solution: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  statusBadge: string;
  highlights: string[];
}

export interface TechStackCategory {
  category: string;
  icon: string;
  description: string;
  skills: { name: string; level: string; description: string }[];
}

export interface ProjectInquiryLead {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  serviceNeeded: string;
  estimatedBudget: string;
  projectBrief: string;
  status: 'New' | 'Contacted' | 'Closed';
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'agentic-ai',
    number: '01',
    title: 'Agentic AI & Workflow Automation',
    shortDesc: 'Autonomous multi-agent orchestration using LangGraph, LangChain, and Groq to automate complex operations.',
    description: 'We build self-correcting agent teams with deterministic guardrails, structured JSON outputs, human-in-the-loop approvals, and ultra-low latency inference via Groq LPU acceleration.',
    tags: ['LangGraph', 'LangChain', 'Groq', 'Multi-Agent', 'Tool Calling'],
    features: [
      'Self-healing cyclic graph workflows (LangGraph)',
      'Sub-500ms multi-step reasoning with Groq LPUs',
      'Sandboxed tool execution and autonomous replanning',
      'Audit logging, trace telemetry, and error recovery'
    ],
    architectureSummary: 'StateGraph + Groq LPU + LangSmith Tracing + Async Event Bus',
    metric: '< 400ms Node Execution',
    iconName: 'Bot'
  },
  {
    id: 'enterprise-rag',
    number: '02',
    title: 'Enterprise RAG & Knowledge Systems',
    shortDesc: 'Custom LLM pipelines with context engineering, hybrid search, and evaluation frameworks for private business data.',
    description: 'Transform enterprise documents, customer records, and internal wikis into hallucination-resistant knowledge engines with semantic reranking and Ragas evaluation benchmark scoring.',
    tags: ['Hybrid Search', 'Pinecone / Qdrant', 'Reranking', 'Ragas Eval', 'Context Curation'],
    features: [
      'Hybrid dense (vector) + sparse (BM25) search retrieval',
      'Cross-encoder reranking for precision-first context injection',
      'Automated Ragas evaluation pipeline to catch hallucinations',
      'Role-based access control (RBAC) & tenant isolation'
    ],
    architectureSummary: 'Chunking Engine + Cohere Rerank + Vector DB + Guardrail Layer',
    metric: '98.4% Retrieval Precision',
    iconName: 'Database'
  },
  {
    id: 'fullstack-mvp',
    number: '03',
    title: 'Full-Stack SaaS & MVP Development',
    shortDesc: 'Rapid end-to-end web platforms engineered with TypeScript, React, FastAPI, and PostgreSQL for maximum product velocity.',
    description: 'Turn product roadmaps into revenue-ready web apps within weeks. Clean modular architectures, type-safe API contracts, production authentication, and scalable database schemas.',
    tags: ['TypeScript', 'FastAPI', 'React', 'PostgreSQL', 'TailwindCSS'],
    features: [
      'Full end-to-end TypeScript and Pydantic contract consistency',
      'High-throughput asynchronous FastAPI backend endpoints',
      'PostgreSQL schema design with indexed migrations & PL/pgSQL',
      'Sleek modern dark-mode UI with polished micro-interactions'
    ],
    architectureSummary: 'React 18 + FastAPI ASGI + SQLAlchemy 2.0 + Postgres DB',
    metric: '2-4 Weeks MVP Delivery',
    iconName: 'Layers'
  },
  {
    id: 'predictive-ml',
    number: '04',
    title: 'Predictive ML & Decision Support',
    shortDesc: 'Custom Scikit-learn & PyTorch models for risk analysis, pattern detection, and automated operational forecasting.',
    description: 'Moving beyond simple rule-based heuristics. We design, benchmark, and deploy explainable machine learning models that generate actionable business insights and risk scores.',
    tags: ['Scikit-learn', 'PyTorch', 'SHAP / Explainability', 'Feature Eng.', 'NumPy/Pandas'],
    features: [
      'Robust validation splits (nested cross-validation, stratified k-fold)',
      'SHAP & LIME interpretability for regulatory confidence',
      'Automated data cleaning & custom feature engineering pipelines',
      'Optimized ONNX runtime inference for sub-10ms response times'
    ],
    architectureSummary: 'Pipelines + Scikit/PyTorch + SHAP Explainers + ONNX Engine',
    metric: '>94% AUC-ROC Accuracy',
    iconName: 'TrendingUp'
  },
  {
    id: 'custom-chatbots-voice',
    number: '05',
    title: 'Custom AI Chatbots & Voice Agents',
    shortDesc: 'Intelligent conversational agents and real-time voice bots integrated with WhatsApp, websites, and CRM systems.',
    description: 'Deploy multi-channel 24/7 conversational intelligence. Deep integration with WhatsApp Cloud API, Twilio voice pipelines, HubSpot/Salesforce, automated lead qualification, and ultra-natural speech synthesis.',
    tags: ['WhatsApp Cloud API', 'Voice AI', 'Webhooks', 'CRM Sync', 'Function Calling'],
    features: [
      'Direct WhatsApp Cloud API & web-chat embed pipelines',
      'Real-time low-latency voice synthesis & conversational turn-taking',
      'Bidirectional CRM syncing & automatic lead routing',
      'Deterministic fallback & human handoff escalation triggers'
    ],
    architectureSummary: 'WhatsApp Webhook + LLM Router + Vector Memory + CRM Integration',
    metric: '< 600ms Voice Turnaround',
    iconName: 'MessageSquare'
  },
  {
    id: 'cloud-backend',
    number: '06',
    title: 'Scalable Backend & Cloud Deployment',
    shortDesc: 'High-speed REST APIs, database schema design, and seamless deployment on Vercel, Render, Docker & cloud infra.',
    description: 'Rock-solid infrastructure designed for resilience under heavy traffic. Automated CI/CD pipelines, containerized microservices, Redis caching layers, and zero-downtime rollouts.',
    tags: ['FastAPI', 'Docker', 'Vercel / Render', 'Redis', 'CI/CD Pipelines'],
    features: [
      'Sub-50ms p95 latency API routes with connection pooling',
      'Multi-stage Docker builds with minimal footprint images',
      'Automated GitHub Actions CI/CD with automated test coverage',
      'Distributed rate limiting and structured JSON telemetry logs'
    ],
    architectureSummary: 'Docker Container + Redis Cache + Render / Vercel Cloud + CI/CD',
    metric: '99.9% Uptime Guarantee',
    iconName: 'Cpu'
  }
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'saathi',
    title: 'SAATHI — AI Decision Support System',
    subtitle: 'Privacy-First ML Pattern Detection & Occupational Wellness Analytics',
    category: 'AI/ML',
    tag: 'Smart India Hackathon Finalist',
    description: 'Comprehensive decision support system analyzing multi-modal occupational wellness indicators while maintaining zero raw data leakage through local edge computation and anonymized pipelines.',
    problem: 'Organizations struggle with employee burnout and operational risk because standard surveys are laggy, subjective, and violate employee trust and privacy.',
    solution: 'Designed an explainable machine learning pipeline utilizing Scikit-learn and PyTorch that generates predictive early-warning scores while encrypting and anonymizing sensitive inputs.',
    metrics: [
      { label: 'Model Accuracy', value: '94.2%' },
      { label: 'Inference Latency', value: '< 45ms' },
      { label: 'Privacy Compliance', value: '100% Anonymized' },
      { label: 'National Recognition', value: 'SIH Finalist' }
    ],
    stack: ['Python', 'Scikit-learn', 'TypeScript', 'FastAPI', 'Pandas', 'SHAP'],
    statusBadge: 'SIH 2025/2026 Finalist',
    highlights: [
      'Multi-factor pattern recognition with automated feature selection',
      'Instant risk level stratification with actionable mitigating workflows',
      'Enterprise role-based dashboard with differential privacy guarantees'
    ]
  },
  {
    id: 'uresphere',
    title: 'UreSphere — Multi-Tenant Campus SaaS',
    subtitle: 'Isolated Community Environments with Live Events & P2P Academic Marketplace',
    category: 'Full-Stack',
    tag: 'Full-Stack Production SaaS',
    description: 'High-concurrency multi-tenant platform architected for campus ecosystems. Implements strictly partitioned "Spheres" for departmental collaboration, event ticketing, and student trade.',
    problem: 'Colleges rely on disconnected WhatsApp groups and messy noticeboards, leading to fractured announcements, spam, and non-verified peer transactions.',
    solution: 'Engineered a unified multi-tenant TypeScript & PL/SQL platform featuring row-level security, realtime push updates, transactional integrity, and granular community governance.',
    metrics: [
      { label: 'Tenant Isolation', value: 'Row-Level (RLS)' },
      { label: 'Query Performance', value: '< 18ms p95' },
      { label: 'Supported Spheres', value: 'Multi-Tenant' },
      { label: 'Architecture', value: 'End-to-End Type-Safe' }
    ],
    stack: ['TypeScript', 'React', 'FastAPI / Node', 'PostgreSQL', 'PL/SQL', 'TailwindCSS'],
    statusBadge: 'Deployed Platform',
    highlights: [
      'Isolated "Sphere" architecture enabling distinct department policies',
      'Real-time academic resource exchange with verified campus credentials',
      'High-velocity database indexing handling concurrent registration spikes'
    ]
  },
  {
    id: 'predictive-health',
    title: 'Predictive Health Risk Analytics',
    subtitle: 'Clinical Risk Assessment ML Pipeline with Automated Feature Engineering',
    category: 'AI/ML',
    tag: 'Healthcare Decision AI',
    description: 'Medical risk stratification pipeline processing tabular clinical biomarkers to predict onset complications with full clinician-facing model explainability.',
    problem: 'Healthcare practitioners need transparent, auditable risk calculations rather than black-box recommendations they cannot verify.',
    solution: 'Constructed an ensemble model pipeline with strict data imputation, automated outlier filtering, and SHAP value generation for every individual diagnosis recommendation.',
    metrics: [
      { label: 'Sensitivity / Recall', value: '96.1%' },
      { label: 'ROC-AUC', value: '0.958' },
      { label: 'Inference Time', value: '12ms' },
      { label: 'Audit Trail', value: '100% SHAP' }
    ],
    stack: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Flask', 'PostgreSQL'],
    statusBadge: 'Research & Deployment',
    highlights: [
      'Automated synthetic minority oversampling (SMOTE) for imbalanced classes',
      'Clinician-ready PDF & API export detailing contributory risk factors',
      'Zero external data transmission ensuring HIPAA/GDPR compatibility'
    ]
  }
];

export const TECH_CATEGORIES: TechStackCategory[] = [
  {
    category: 'AI & LLMs',
    icon: 'Brain',
    description: 'Autonomous multi-agent orchestration, neural architectures, and custom RAG engines.',
    skills: [
      { name: 'PyTorch', level: 'Production', description: 'Custom neural net layers & fine-tuning' },
      { name: 'LangGraph', level: 'Expert', description: 'Stateful multi-agent cyclic graphs' },
      { name: 'LangChain', level: 'Production', description: 'Tool-calling & prompt templates' },
      { name: 'Hugging Face', level: 'Advanced', description: 'Transformers, tokenizers, quantization' },
      { name: 'Groq LPUs', level: 'Speed Pioneer', description: 'Sub-500ms ultra-low latency inference' },
      { name: 'Enterprise RAG', level: 'Specialist', description: 'Hybrid search, BM25 + dense reranking' }
    ]
  },
  {
    category: 'Machine Learning',
    icon: 'Sparkles',
    description: 'Statistical modeling, decision support algorithms, and quantitative feature pipelines.',
    skills: [
      { name: 'Scikit-learn', level: 'Core Veteran', description: 'Ensemble regressors, classifiers & pipelines' },
      { name: 'Pandas', level: 'Advanced', description: 'High-speed tabular vector manipulation' },
      { name: 'NumPy', level: 'Advanced', description: 'Matrix operations & numerical computing' },
      { name: 'SHAP / Explainability', level: 'Expert', description: 'Model interpretability for mission-critical apps' },
      { name: 'Feature Engineering', level: 'Production', description: 'Automated scaling, encoding & selection' }
    ]
  },
  {
    category: 'Backend & DB',
    icon: 'Server',
    description: 'High-throughput async APIs, relational database design, and caching layers.',
    skills: [
      { name: 'FastAPI', level: 'Primary Stack', description: 'Asynchronous ASGI REST APIs with Pydantic v2' },
      { name: 'Flask', level: 'Proficient', description: 'Lightweight microservices and ML serving' },
      { name: 'PostgreSQL', level: 'Production', description: 'Relational design, indexing, JSONB & RLS' },
      { name: 'MySQL & PL/SQL', level: 'Proficient', description: 'Stored procedures & enterprise schemas' },
      { name: 'SQLAlchemy', level: 'Expert', description: 'Async ORM modeling & Alembic migrations' },
      { name: 'Redis', level: 'Advanced', description: 'Sub-millisecond caching & rate-limiting' }
    ]
  },
  {
    category: 'Frontend & Cloud',
    icon: 'Cloud',
    description: 'Modern reactive interfaces, interactive analytics, and automated cloud deployments.',
    skills: [
      { name: 'TypeScript', level: 'Native', description: 'Strict type contracts front to back' },
      { name: 'React', level: 'Production', description: 'Modern functional hooks & performance tuning' },
      { name: 'Tailwind CSS', level: 'Expert', description: 'Design systems & dark-mode styling' },
      { name: 'Streamlit', level: 'Rapid BI', description: 'Instant interactive ML & analytics dashboards' },
      { name: 'Vercel', level: 'Primary Edge', description: 'Global edge deployments & analytics' },
      { name: 'Render & Docker', level: 'Containerized', description: 'Self-healing backend worker deployments' }
    ]
  }
];

export const WORK_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Scope & Architecture',
    timeline: 'Week 1',
    tagline: 'System design, data audit & fixed milestone timeline.',
    description: 'We eliminate technical debt before writing a single line of code. We review your requirements, evaluate data readiness, draft the system architecture diagram, and lock in guaranteed milestones.',
    deliverables: [
      'Interactive System Architecture Blueprint',
      'API Schema Contracts & DB ERD Specs',
      'Fixed-price & milestone delivery roadmap'
    ]
  },
  {
    step: '02',
    title: 'Rapid Sprint Build',
    timeline: 'Weeks 2–3',
    tagline: 'Weekly demos, clean Git workflow, iterative testing.',
    description: 'High-frequency engineering with radical transparency. You receive live preview URLs, weekly video walkthroughs, and direct Slack/Discord access to our development branch.',
    deliverables: [
      'Staging deployments with working auth & live DB',
      'Unit & integration test suites',
      'Continuous branch review & PR progress updates'
    ]
  },
  {
    step: '03',
    title: 'Production Deployment',
    timeline: 'Week 4+',
    tagline: 'Cloud hosting, API handoff & post-launch support.',
    description: 'Smooth zero-downtime deployment to your preferred cloud infrastructure. We configure domain routing, SSL, production secrets, telemetry monitors, and conduct team handoff walkthroughs.',
    deliverables: [
      'Production deployment on Vercel / Render / AWS',
      'Full source code ownership & documented README',
      '30-day post-launch warranty & performance tuning'
    ]
  }
];
