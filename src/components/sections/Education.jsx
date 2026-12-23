import { education } from '@/data'
import { useInView } from '@/hooks'
import Icon from '@/components/ui/Icon'
import PhotoGallery from '@/components/ui/PhotoGallery'
import Reveal from '@/components/ui/Reveal'
import Section from '@/components/ui/Section'
import SectionHeading from '@/components/ui/SectionHeading'
import WebDecor from '@/components/ui/WebDecor'
import { cn } from '@/utils/cn'
import styles from './Education.module.css'

export default function Education() {
  // The thread down the timeline "draws" itself once the list scrolls into view.
  const [ref, inView] = useInView({ threshold: 0.1 })

  return (
    <Section id="education" labelledBy="education-title">
      <WebDecor position="tr" size={240} />
      <SectionHeading id="education-title" eyebrow="Where I learn" title="Education." />

      <ol ref={ref} className={cn(styles.timeline, inView && styles.drawn)}>
        {education.map((item, i) => (
          <Reveal as="li" key={item.school} delay={i * 140} className={styles.item}>
            <span className={cn(styles.node, item.current && styles.nodeNow)} aria-hidden="true">
              <Icon name="cap" size={16} />
            </span>

            <article
              className={cn(
                styles.card,
                item.current && styles.cardNow,
                item.photos?.length > 0 && styles.cardPhotos,
              )}
            >
              <span className={styles.mono} aria-hidden="true">
                {item.short}
              </span>

              <div className={styles.body}>
                <div className={styles.meta}>
                  <span className={styles.period}>{item.period}</span>
                  {item.current && (
                    <span className={styles.now}>
                      <span className={styles.dot} aria-hidden="true" />
                      Studying now
                    </span>
                  )}
                </div>

                <h3 className={styles.school}>{item.school}</h3>
                <p className={styles.degree}>{item.degree}</p>
                {item.focus && <p className={styles.focus}>{item.focus}</p>}

                {(item.skills || item.grade) && (
                  <ul className={styles.tags}>
                    {item.grade && (
                      <li className={cn(styles.tag, styles.grade)}>
                        <Icon name="check" size={13} />
                        Grade {item.grade}
                      </li>
                    )}
                    {item.skills?.map((skill) => (
                      <li key={skill} className={styles.tag}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {item.photos?.length > 0 && (
                <div className={styles.photos}>
                  <PhotoGallery
                    photos={item.photos}
                    label={`${item.school} photos`}
                    interval={item.photoInterval}
                  />
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}
