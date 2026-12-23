import { useState } from 'react'
import { achievements, achievementTypes } from '@/data'
import Icon from '@/components/ui/Icon'
import PhotoGallery from '@/components/ui/PhotoGallery'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import WebDecor from '@/components/ui/WebDecor'
import { cn } from '@/utils/cn'
import styles from './Achievements.module.css'

// Only types that have at least one entry get a filter tab.
const counts = achievements.reduce((acc, a) => ({ ...acc, [a.type]: (acc[a.type] ?? 0) + 1 }), {})
const TABS = [
  { id: 'all', label: 'All', count: achievements.length },
  ...Object.entries(achievementTypes)
    .filter(([id]) => counts[id])
    .map(([id, { label }]) => ({ id, label, count: counts[id] })),
]

function AchievementCard({ item, index }) {
  const type = achievementTypes[item.type]
  return (
    <Reveal as="li" delay={Math.min(index, 5) * 80} className={styles.item}>
      <article className={cn(styles.card, styles[item.type])}>
        <div className={styles.top}>
          <span className={styles.icon} aria-hidden="true">
            <Icon name={type.icon} size={20} />
          </span>
          <span className={styles.type}>{type.single}</span>
          {item.date && <span className={styles.date}>{item.date}</span>}
        </div>

        <h3 className={styles.title}>{item.title}</h3>
        {item.issuer && <p className={styles.issuer}>{item.issuer}</p>}
        {item.text && <p className={styles.text}>{item.text}</p>}

        {item.photos?.length > 0 && (
          <div className={styles.photos}>
            <PhotoGallery photos={item.photos} label={`${item.title} photos`} />
          </div>
        )}

        {(item.badge || item.link) && (
          <div className={styles.foot}>
            {item.badge && <span className={styles.badge}>{item.badge}</span>}
            {item.link && (
              <a
                className={styles.link}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.linkLabel ?? 'View credential'}
                <Icon name="external" size={14} />
              </a>
            )}
          </div>
        )}
      </article>
    </Reveal>
  )
}

export default function Achievements() {
  const [filter, setFilter] = useState('all')
  const visible = filter === 'all' ? achievements : achievements.filter((a) => a.type === filter)

  return (
    <Section id="achievements" labelledBy="achievements-title">
      <WebDecor position="tl" size={240} />
      <SectionHeading
        id="achievements-title"
        eyebrow="Proof of progress"
        title="Achievements."
      />

      {achievements.length === 0 ? (
        <p className={styles.empty}>Certificates, courses and awards are on their way.</p>
      ) : (
        <>
          {TABS.length > 2 && (
            <div className={styles.tabs} role="group" aria-label="Filter achievements">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={cn(styles.tab, filter === tab.id && styles.tabOn)}
                  aria-pressed={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                >
                  {tab.label}
                  <span className={styles.count}>{tab.count}</span>
                </button>
              ))}
            </div>
          )}

          {/* keyed by filter so the cards re-enter with the reveal animation on every switch */}
          <ul key={filter} className={styles.grid}>
            {visible.map((item, i) => (
              <AchievementCard key={`${item.type}-${item.title}`} item={item} index={i} />
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
