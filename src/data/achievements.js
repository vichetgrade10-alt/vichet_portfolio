import digisafePair from '@/assets/achievements/digisafe-pair-discussion.webp'
import digisafeGroupWork from '@/assets/achievements/digisafe-group-work.webp'
import digisafeRoom from '@/assets/achievements/digisafe-workshop-room.webp'
import digisafeOnboarding from '@/assets/achievements/digisafe-onboarding.webp'
import digisafeSpeaking from '@/assets/achievements/digisafe-speaking.webp'

/**
 * Achievements shown in the "Achievements" section.
 *
 * To add one, copy an entry into `achievements` and fill it in. The filter tabs and the counts
 * build themselves, and a type with no entries simply gets no tab.
 *
 *   type   : 'certificate' | 'course' | 'award' | 'competition' | 'milestone'
 *   title  : what you earned or did
 *   issuer : who gave it (school, platform, organiser)          - optional
 *   date   : free text, e.g. 'Mar 2026'                          - optional
 *   text   : one or two sentences on what it means               - optional
 *   link   : URL to the credential / certificate                 - optional (adds a button)
 *   linkLabel : text for that button (default 'View credential') - optional
 *   photos : optional gallery, same shape as the education photos { src, width, height, alt, focus }
 *   badge  : short highlight, e.g. '1st place', 'Top 10%'        - optional
 *
 * Example (delete the // to use it):
 *   { type: 'certificate', title: 'Power BI Data Analyst', issuer: 'Microsoft', date: 'Mar 2026',
 *     link: 'https://...', text: 'Built and published interactive reports.' },
 */
export const TYPES = {
  certificate: { label: 'Certificates', single: 'Certificate', icon: 'certificate' },
  course: { label: 'Courses', single: 'Course', icon: 'book' },
  award: { label: 'Awards', single: 'Award', icon: 'award' },
  competition: { label: 'Competitions', single: 'Competition', icon: 'trophy' },
  milestone: { label: 'Milestones', single: 'Milestone', icon: 'flag' },
}

export const achievements = [
  {
    type: 'competition',
    title: 'DigiSafe Innovathon',
    date: 'Nov 2026',
    text: 'Joined the DigiSafe Innovathon onboarding and orientation on 29 November 2026, then worked in teams on challenges around digital literacy, digital ethics and digital security.',
    link: 'https://lnkd.in/p/g_yxN6jd',
    linkLabel: 'View LinkedIn post',
    photos: [
      {
        src: digisafePair,
        width: 1400,
        height: 933,
        alt: 'Talking through ideas with a teammate at a workshop table, sticky notes in hand',
        focus: '55% 40%',
      },
      {
        src: digisafeGroupWork,
        width: 1400,
        height: 933,
        alt: 'Teammates gathered around a table, writing ideas on a flip-chart sheet',
        focus: '50% 55%',
      },
      {
        src: digisafeRoom,
        width: 1400,
        height: 933,
        alt: 'Group photo of all the participants and organisers in the workshop room',
        focus: '50% 50%',
      },
      {
        src: digisafeOnboarding,
        width: 1400,
        height: 933,
        alt: 'Group photo in front of the DigiSafe Innovathon Onboarding & Orientation screen',
        focus: '50% 50%',
      },
      {
        src: digisafeSpeaking,
        width: 1400,
        height: 933,
        alt: 'Standing to share my team’s ideas into a microphone',
        focus: '60% 35%',
      },
    ],
  },
]
