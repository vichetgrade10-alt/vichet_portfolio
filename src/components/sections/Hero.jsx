import { profile, projects, skills } from '@/data'
import { useEffect, useState } from 'react'
import { useCountUp, usePointerParallax, useRotatingText } from '@/hooks'
import Button from '@/components/ui/Button'
import InteractiveWeb from '@/components/ui/InteractiveWeb'
import Web from '@/components/ui/Web'
import WebDecor from '@/components/ui/WebDecor'
import portraitMe from '@/assets/portrait-me.webp'
import styles from './Hero.module.css'

/** Counts up from 0 once the intro has lifted. */
function Stat({ value }) {
  const [goal, setGoal] = useState(0)
  useEffect(() => {
    const id = setTimeout(() => setGoal(value), 1400)
    return () => clearTimeout(id)
  }, [value])
  return Math.round(useCountUp(goal, 1400))
}

const nameParts = profile.name.split(' ')

export default function Hero() {
  const stageRef = usePointerParallax()
  const role = useRotatingText(profile.roles)

  const stats = [
    { value: projects.length, label: projects.length === 1 ? 'Project' : 'Projects' },
    { value: skills.length, label: 'Core skills' },
  ]

  return (
    <section id="home" className={styles.hero} aria-labelledby="hero-title">
      <InteractiveWeb />
      <WebDecor position="tl" size={220} />

      <div className={styles.copy}>
        <span className={styles.tagline}>{profile.tagline}</span>

        <h1 id="hero-title" className={styles.title}>
          {nameParts.map((part, i) => (
            <span key={part} className={styles.word} style={{ '--i': i }}>
              {part}
              {i === nameParts.length - 1 && '.'}
            </span>
          ))}
        </h1>

        <p className={styles.role} aria-live="off">
          <span className={styles.roleLabel}>Focused on</span>
          <span key={role.index} className={styles.roleText}>
            {role.text}
          </span>
        </p>

        <p className={styles.intro}>{profile.intro}</p>

        <div className={styles.actions}>
          <Button href="#projects" variant="primary" icon="arrow">
            Explore Projects
          </Button>
          <Button href="#contact" variant="secondary">
            Contact Me
          </Button>
        </div>

        <dl className={styles.stats}>
          {stats.map((s) => (
            <div key={s.label}>
              <dt>{s.label}</dt>
              <dd>
                <Stat value={s.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={styles.portraitWrap}>
        {/* Layers shift by different amounts as the pointer moves (parallax). */}
        <div className={styles.stage} ref={stageRef}>
          <div className={styles.dots} aria-hidden="true" />
          <Web className={styles.cornerWeb} />
          <img
            className={styles.portrait}
            src={portraitMe}
            width="800"
            height="1200"
            alt={`Portrait of ${profile.name}`}
            fetchPriority="high"
          />
        </div>
      </div>
    </section>
  )
}
