import { lazy, Suspense, useState } from 'react'
import { projects } from '@/data'
import Modal from '@/components/ui/Modal'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import WebDecor from '@/components/ui/WebDecor'
import ProjectCard from './ProjectCard'
import styles from './Projects.module.css'

// Each dashboard (and the chart code behind it) is a separate file that only downloads when needed.
const loadEv = () => import('@/components/dashboard/EvDashboard')
const loadFpa = () => import('@/components/dashboard/FpaDashboard')

const ALL = 'All'

const DASHBOARDS = {
  'ev-adoption': {
    load: loadEv,
    Component: lazy(loadEv),
    title: 'EV Sales & Adoption',
    subtitle: 'Interactive version of my Power BI report. Filter by region and brand.',
  },
  'techvault-fpa': {
    load: loadFpa,
    Component: lazy(loadFpa),
    title: 'TechVault FP&A Dashboard',
    subtitle: 'Interactive version of my Power BI report. Filter by department and stress-test costs.',
  },
}

export default function Projects() {
  const [openId, setOpenId] = useState(null)
  const [filter, setFilter] = useState(ALL)
  const categories = [ALL, ...new Set(projects.map((p) => p.category))]
  const shown = filter === ALL ? projects : projects.filter((p) => p.category === filter)
  const dashboard = DASHBOARDS[openId]

  return (
    <Section id="projects" labelledBy="projects-title">
      <WebDecor position="tr" size={240} />
      <SectionHeading id="projects-title" eyebrow="Featured work" title="Projects." />

      <div className={styles.filters} role="group" aria-label="Filter projects by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            className={styles.filter}
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
          >
            {c}
            <span className={styles.count}>
              {c === ALL ? projects.length : projects.filter((p) => p.category === c).length}
            </span>
          </button>
        ))}
      </div>

      <ul className={styles.grid} key={filter}>
        {shown.map((project, i) => (
          <Reveal as="li" key={project.id} delay={i * 120} className={styles.item}>
            <ProjectCard
              index={i}
              {...project}
              onOpen={project.dashboard ? () => setOpenId(project.dashboard) : undefined}
              onWarm={project.dashboard ? DASHBOARDS[project.dashboard].load : undefined}
            />
          </Reveal>
        ))}
      </ul>

      <Modal
        open={Boolean(dashboard)}
        onClose={() => setOpenId(null)}
        title={dashboard?.title ?? ''}
        subtitle={dashboard?.subtitle}
      >
        {dashboard && (
          <Suspense fallback={<p className={styles.loading}>Loading dashboard…</p>}>
            <dashboard.Component />
          </Suspense>
        )}
      </Modal>
    </Section>
  )
}
