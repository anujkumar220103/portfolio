export interface SkillCategory {
  title: string
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Java', 'Python', 'TypeScript', 'JavaScript', 'SQL'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'Prisma', 'Flask'],
  },
  {
    title: 'Database',
    skills: ['MySQL', 'PostgreSQL', 'Qdrant'],
  },
  {
    title: 'AI & Search',
    skills: ['LangChain', 'RAG', 'Jina AI', 'Gemini', 'Groq', 'OpenRouter'],
  },
  {
    title: 'Security & APIs',
    skills: ['JWT', 'Argon2id', 'CSRF Protection', 'Web Speech API'],
  },
  {
    title: 'Tools & Deployment',
    skills: ['Git', 'GitHub', 'Docker', 'Cloudinary', 'Vercel', 'Render', 'Railway'],
  },
  {
    title: 'Cloud & ML',
    skills: ['AWS Elastic Beanstalk', 'LightGBM', 'Random Forest', 'Streamlit'],
  },
]
