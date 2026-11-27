export interface Project {
  title: string
  subtitle: string
  description: string
  role: string
  technologies: string[]
  features: string[]
  challenges: string[]
  github: string
  live?: string
  featured: boolean
}

export const projects: Project[] = [
  {
    title: 'ROBIN AI',
    subtitle: 'Retrieval-Oriented Bot for Intelligent Navigation',
    description: 'A multi-tenant AI-powered knowledge assistant that uses Retrieval-Augmented Generation (RAG) to answer questions from company-specific documents with source citations.',
    role: 'Full Stack Developer — built document processing and semantic search, integrated multiple LLM providers, and developed an embeddable chatbot with secure tenant isolation.',
    technologies: ['Python', 'FastAPI', 'React', 'Tailwind CSS', 'LangChain', 'RAG', 'Jina AI', 'Qdrant', 'PostgreSQL', 'Cloudinary', 'Web Speech API', 'JWT', 'Argon2id'],
    features: [
      'Context-aware answers from company documents with source citations',
      'Document processing and semantic search using Jina AI embeddings and Qdrant',
      'Multi-provider LLM integration with Gemini, Groq, and OpenRouter',
      'Embeddable chatbot with Speech-to-Text and Text-to-Speech',
      'Domain-based access control and secure tenant isolation',
      'JWT authentication, Argon2id password hashing, and CSRF protection',
    ],
    challenges: [
      'Maintained tenant isolation across document retrieval and chatbot access',
      'Integrated multiple LLM providers with a consistent RAG workflow',
    ],
    github: 'https://github.com/anujkumar220103/ROBIN',
    live: 'https://robinai2201.vercel.app',
    featured: true,
  },
  {
    title: 'Job Application Tracker',
    subtitle: 'Full-stack platform with Chrome extension',
    description: 'A comprehensive job application management system that streamlines the job search process. Features secure authentication, full CRUD operations, and a Chrome Extension (MV3) that automatically extracts job details from LinkedIn, InternShala, and Unstop — saving them directly to the tracker.',
    role: 'Full Stack Developer — designed the system architecture, built the REST API layer, implemented JWT authentication, and developed the Chrome extension from scratch.',
    technologies: ['React', 'Next.js', 'Prisma', 'PostgreSQL', 'Express.js', 'TailwindCSS', 'JWT', 'Chrome Extension MV3'],
    features: [
      'Chrome Extension auto-extracts job details from multiple platforms',
      'Secure JWT authentication with protected routes and session handling',
      'Scalable REST APIs with Express + Prisma ORM',
      'Token-based chrome.storage integration for seamless extension-to-app sync',
      'Fully responsive UI with TailwindCSS',
    ],
    challenges: [
      'Managed cross-origin communication between browser extension and web application',
      'Implemented secure token storage within the Chrome extension sandbox',
      'Built reliable DOM scraping across different job platform layouts',
    ],
    github: 'https://github.com/anujkumar220103',
    live: 'https://job-application-tracker-five-nu.vercel.app/',
    featured: false,
  },
  {
    title: 'Instagram Fake Profile Detection',
    subtitle: 'Machine learning web application',
    description: 'An ML-powered web application that analyzes Instagram profile features to predict whether an account is fake or genuine. Implements and compares multiple classification algorithms to achieve optimal detection accuracy.',
    role: 'ML Engineer & Backend Developer — built the entire ML pipeline, feature engineering, model training, and Flask-based web interface.',
    technologies: ['Python', 'Flask', 'LightGBM', 'Random Forest', 'Logistic Regression', 'Scikit-learn', 'Pickle'],
    features: [
      'Real-time fake profile prediction via web interface',
      'Comparative analysis of Logistic Regression, Random Forest, and LightGBM',
      'Profile-based feature engineering for high detection accuracy',
      'Model serialization for production-ready deployment',
    ],
    challenges: [
      'Engineered meaningful features from limited publicly available profile data',
      'Balanced model accuracy across various fake account behavior patterns',
      'Optimized inference latency for real-time web predictions',
    ],
    github: 'https://github.com/anujkumar220103',
    featured: false,
  },
]
