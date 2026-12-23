import cadt1 from '@/assets/education/cadt-1.webp'
import cadt2 from '@/assets/education/cadt-2.webp'
import cadt3 from '@/assets/education/cadt-3.webp'
import bru1 from '@/assets/education/bru-1.webp'
import bru2 from '@/assets/education/bru-2.webp'
import bru3 from '@/assets/education/bru-3.webp'
import bru6 from '@/assets/education/bru-6.webp'
import pks1 from '@/assets/education/pks-1.webp'
import pks2 from '@/assets/education/pks-2.webp'
import pks3 from '@/assets/education/pks-3.webp'
import pks4 from '@/assets/education/pks-4.webp'
import pks5 from '@/assets/education/pks-5.webp'

/**
 * Education timeline, newest first.
 *   current : true shows a "Studying now" badge
 *   photos  : optional gallery, each { src, width, height, alt, focus } where `focus` is the
 *             CSS object-position that keeps faces in frame when the photo is cropped.
 *   photoInterval : optional ms each photo stays up (default 4000); vary it so two galleries
 *             on the page do not switch at the same instant.
 */
export const education = [
  {
    school: 'Cambodia Academy of Digital Technology',
    short: 'CADT',
    degree: 'Bachelor in Digital Business',
    focus: 'Specialized in E-Commerce',
    period: 'Jan 2026 – Present',
    current: true,
    skills: ['Microsoft Power BI', 'Finance'],
    photoInterval: 4500,
    photos: [
      {
        src: cadt1,
        width: 1280,
        height: 720,
        alt: 'Selfie with a friend in front of the LifeGoods project poster at CADT',
        focus: '50% 30%',
      },
      {
        src: cadt2,
        width: 1280,
        height: 853,
        alt: 'Group photo with students next to their project posters at a CADT showcase',
        focus: '50% 35%',
      },
      {
        src: cadt3,
        width: 1242,
        height: 928,
        alt: 'Panel discussion on stage at the CODE-C 2026 Cambodia Developer Conference at CADT',
        focus: '50% 50%',
      },
    ],
  },
  {
    school: 'Buriram Rajabhat University',
    short: 'BRU',
    degree: 'Bachelor of Business Administration',
    focus: 'Business Computer',
    period: 'Jun 2024 – Dec 2025',
    skills: ['Statistical Data Analysis'],
    photoInterval: 5000,
    photos: [
      {
        src: bru1,
        width: 1280,
        height: 960,
        alt: 'Three friends cheering and holding their certificates in front of the ceremony screen',
        focus: '50% 50%',
      },
      {
        src: bru2,
        width: 1400,
        height: 933,
        alt: 'Receiving a certificate on stage from a man in a dark suit',
        focus: '55% 50%',
      },
      {
        src: bru3,
        width: 1400,
        height: 933,
        alt: 'Group photo of certificate holders and guests on stage at the ceremony hall',
        focus: '50% 60%',
      },
      {
        src: bru6,
        width: 1400,
        height: 933,
        alt: 'Sitting on the floor with classmates and a Business Computer sign',
        focus: '40% 50%',
      },
    ],
  },
  {
    school: 'Preah Kosomak High School',
    short: 'PKS',
    degree: 'High School Diploma',
    focus: 'Science',
    period: 'Nov 2020 – Nov 2023',
    grade: 'A',
    photos: [
      {
        src: pks1,
        width: 1280,
        height: 960,
        alt: 'Selfie with two friends seated in a large ceremony hall',
        focus: '50% 50%',
      },
      {
        src: pks2,
        width: 1050,
        height: 1400,
        alt: 'Standing with a woman in a white lace blouse, holding a gift box, in front of the ceremony stage',
        focus: '50% 22%',
      },
      {
        src: pks3,
        width: 1280,
        height: 960,
        alt: 'Selfie in a packed hall of students in white shirts',
        focus: '50% 50%',
      },
      {
        src: pks4,
        width: 960,
        height: 1280,
        alt: 'Receiving a gift box at a long table from a man in a white shirt',
        focus: '70% 40%',
      },
      {
        src: pks5,
        width: 960,
        height: 1280,
        alt: 'Standing with a woman in a white lace blouse, holding a gift box, at the ceremony',
        focus: '50% 25%',
      },
    ],
  },
]
