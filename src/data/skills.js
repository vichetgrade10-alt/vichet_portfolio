/**
 * `featured: true` skills have no level and are shown as the toolkit card above the web.
 * level: 1-100. It drives the bar width and the label (see utils/skillLevel.js).
 * ✏️ Adjust these numbers so they honestly reflect where you are today.
 */
export const skills = [
  { name: 'Data Analysis', featured: true, note: 'Messy datasets into clear narratives' },
  { name: 'Business Analytics', level: 80, note: 'Turning business questions into insights' },
  { name: 'Data Visualization', level: 85, note: 'Clear charts and dashboards' },
  { name: 'FinTech', level: 65, note: 'Digital payments and financial innovation' },
  { name: 'Digital Economy', level: 70, note: 'How technology reshapes markets' },
  { name: 'Digital Business', level: 75, note: 'Strategy for a digital-first world' },
]

/** Tools behind the Data Analysis skill (shown as chips). `logo` is a key in components/ui/DataLogos.jsx. */
export const dataTools = [
  { name: 'Python', logo: 'python' },
  { name: 'Pandas', logo: 'pandas' },
  { name: 'SQL', logo: 'sql' },
  { name: 'Matplotlib', logo: 'matplotlib' },
  { name: 'Seaborn', logo: 'seaborn' },
  { name: 'Jupyter', logo: 'jupyter' },
  { name: 'Power BI', logo: 'powerbi' },
  { name: 'Tableau', logo: 'tableau' },
]

/** The Business card next to Data Analysis (shown as chips, same look as dataTools). */
export const businessSkills = [
  { name: 'Business Strategy', mark: 'BS', hue: '#1b2a4a' },
  { name: 'Financial Management', mark: 'FM', hue: '#2b8a9b' },
  { name: 'Strategic Planning', mark: 'SP', hue: '#4c78a8' },
  { name: 'FinTech', mark: 'Ft', hue: '#13a89e' },
  { name: 'Public Finance', mark: 'PF', hue: '#c8102e' },
  { name: 'Corporate Finance', mark: 'CF', hue: '#e0a800' },
  { name: 'ERP System', mark: 'ER', hue: '#0f766e' },
  { name: 'CRM System', mark: 'CR', hue: '#7c3aed' },
  { name: 'Oracle System', mark: 'Or', hue: '#c74634' },
]

/**
 * Tools behind the "AI, Cloud & Tools" card, shown with their logos.
 * icon: key in brandIcons.js · color: logo colour ('var(--ink)' follows light/dark mode) ·
 * gradient: optional [top, bottom] colours instead of a flat colour.
 */
export const cloudTools = [
  { name: 'LLM APIs', icon: 'sparkle', gradient: ['#4f7cff', '#8d6bff'] },
  { name: 'PostgreSQL', icon: 'postgresql', color: '#4169e1' },
  { name: 'Supabase', icon: 'supabase', color: '#3ecf8e' },
  { name: 'Firebase', icon: 'firebase', gradient: ['#ffca28', '#f57c00'] },
  { name: 'Docker', icon: 'docker', color: '#2496ed' },
  { name: 'Vercel', icon: 'vercel', color: 'var(--ink)' },
  { name: 'Railway', icon: 'railway', color: 'var(--ink)' },
  { name: 'Git', icon: 'git', color: '#f05032' },
  { name: 'GitHub', icon: 'github', color: 'var(--ink)' },
  { name: 'Postman', icon: 'postman', color: '#ff6c37' },
  { name: 'Vite', icon: 'vite', gradient: ['#41d1ff', '#bd34fe'] },
  { name: 'Arduino', icon: 'arduino', color: '#00878f' },
]
