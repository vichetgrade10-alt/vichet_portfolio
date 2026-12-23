import { useId } from 'react'
import { businessSkills, cloudTools, dataTools } from '@/data'
import { brandIcons } from '@/data/brandIcons'
import { useInView, useTilt } from '@/hooks'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import DataLogo from '@/components/ui/DataLogos'
import { cn } from '@/utils/cn'
import styles from './Skills.module.css'

/** A tool's logo: flat colour, or a top-to-bottom gradient. Decorative, the name sits next to it. */
function BrandIcon({ icon, color, gradient }) {
  const id = useId().replace(/:/g, '')
  return (
    <svg className={styles.logo} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {gradient && (
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={gradient[0]} />
            <stop offset="1" stopColor={gradient[1]} />
          </linearGradient>
        </defs>
      )}
      <path d={brandIcons[icon]} style={{ fill: gradient ? `url(#${id})` : color }} />
    </svg>
  )
}

const CARDS = [
  {
    kicker: 'Data',
    title: 'Data Analysis',
    text: 'Turning messy datasets into clear narratives: dashboards, statistical analysis and visualisations that support real decisions.',
    items: dataTools,
  },
  {
    kicker: 'Business',
    title: 'Business & Finance',
    text: 'Strategy, finance and business systems: turning business questions into plans, numbers and decisions that organisations can act on.',
    items: businessSkills,
  },
  {
    kicker: 'AI & Cloud',
    title: 'AI, Cloud & Tools',
    text: 'The services and tooling behind shipped products: AI models, databases, hosting, containers and version control.',
    items: cloudTools,
    wide: true,
  },
]

function ToolkitCard({ kicker, title, text, items, wide }) {
  const [ref, inView] = useInView({ threshold: 0.3 })
  const tiltRef = useTilt(3)

  return (
    <div ref={ref} className={cn(styles.toolkit, wide && styles.wide, inView && styles.toolIn)}>
      <div ref={tiltRef} className={styles.toolkitInner}>
        <span className={styles.shine} aria-hidden="true" />
        <span className={styles.kicker}>{kicker}</span>
        <h3 className={styles.toolkitTitle}>{title}</h3>
        <p className={styles.toolkitText}>{text}</p>
        <ul className={styles.chips}>
          {items.map((item, i) => (
            <li
              key={item.name}
              className={cn(styles.chip, item.logo && styles.chipLogo)}
              style={{ '--i': i }}
            >
              {item.logo ? (
                <DataLogo name={item.logo} className={styles.dataLogo} />
              ) : item.icon ? (
                <BrandIcon icon={item.icon} color={item.color} gradient={item.gradient} />
              ) : (
                <span className={styles.mark} style={{ '--hue': item.hue }} aria-hidden="true">
                  {item.mark}
                </span>
              )}
              {item.name}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <Section id="skills" labelledBy="skills-title">
      <SectionHeading id="skills-title" eyebrow="Arsenal & expertise" title="Skills." />

      <div className={styles.toolkits}>
        {CARDS.map((card) => (
          <ToolkitCard key={card.title} {...card} />
        ))}
      </div>
    </Section>
  )
}
