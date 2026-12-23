import { useId } from 'react'

/**
 * Multi-colour logos for the Data Analysis tools (32x32). Drawn as simple inline SVG
 * so they keep their real brand colours in both light and dark mode.
 * Brand names and logos belong to their owners; used here only to label tools I work with.
 */
const LOGOS = {
  python: () => (
    <>
      <path
        fill="#3a76a8"
        d="M15.9 3c-5 0-4.7 2.2-4.7 2.2v2.3h4.8v.7H9.3S6 7.8 6 12.9s2.9 4.9 2.9 4.9h1.7v-2.4s-.1-2.9 2.9-2.9h4.9s2.8 0 2.8-2.7V5.8S21.6 3 15.9 3zm-2.7 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"
      />
      <path
        fill="#ffd43b"
        d="M16.1 29c5 0 4.7-2.2 4.7-2.2v-2.3H16v-.7h6.7S26 24.2 26 19.1s-2.9-4.9-2.9-4.9h-1.7v2.4s.1 2.9-2.9 2.9h-4.9s-2.8 0-2.8 2.7v4.5S10.4 29 16.1 29zm2.7-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"
      />
    </>
  ),
  pandas: () => (
    <>
      <rect x="7" y="9" width="4" height="18" rx="1" fill="#150458" />
      <rect x="7" y="13" width="4" height="4" fill="#ffca00" />
      <rect x="14" y="4" width="4" height="23" rx="1" fill="#150458" />
      <rect x="21" y="5" width="4" height="18" rx="1" fill="#150458" />
      <rect x="21" y="15" width="4" height="4" fill="#e70488" />
      <rect x="7" y="6" width="4" height="2" rx="1" fill="#150458" />
    </>
  ),
  sql: () => (
    <>
      <path fill="#1c8a9e" d="M5 8v16c0 2.2 4.9 4 11 4s11-1.8 11-4V8z" />
      <path
        fill="none"
        stroke="#fff"
        strokeWidth="1.4"
        opacity=".75"
        d="M5 13.3c0 2.2 4.9 4 11 4s11-1.8 11-4M5 18.7c0 2.2 4.9 4 11 4s11-1.8 11-4"
      />
      <ellipse cx="16" cy="8" rx="11" ry="4" fill="#5cc3d3" />
    </>
  ),
  matplotlib: () => (
    <>
      <circle cx="16" cy="16" r="12.5" fill="#fff" stroke="#11557c" strokeWidth="2" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#11557c" strokeWidth="1.2" />
      <path stroke="#e8762d" strokeWidth="2" strokeLinecap="round" d="M16 16 25 8" />
      <path stroke="#2f8f4e" strokeWidth="2" strokeLinecap="round" d="M16 16 7 9.5" />
      <path stroke="#3f7cc1" strokeWidth="2" strokeLinecap="round" d="M16 16 20 27" />
      <path stroke="#d9363e" strokeWidth="2" strokeLinecap="round" d="M16 16 6 22" />
      <path stroke="#8a5bb5" strokeWidth="2" strokeLinecap="round" d="M16 16 27 18" />
    </>
  ),
  seaborn: () => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const id = useId().replace(/:/g, '')
    return (
      <>
        <defs>
          <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#7fb2dd" />
            <stop offset="1" stopColor="#2f5f8f" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="13" fill={`url(#${id})`} stroke="#3b6a96" strokeWidth="1.2" />
        <path
          fill="none"
          stroke="#fff"
          strokeWidth="1.8"
          strokeLinecap="round"
          opacity=".9"
          d="M5 19c4-5 7 3 11-1.5S23 12 27 17M7.5 24c3-3 5.5 1 8.5-1.5s5-2.5 8.5-.5"
        />
      </>
    )
  },
  jupyter: () => (
    <>
      <path
        fill="none"
        stroke="#f37726"
        strokeWidth="3.2"
        strokeLinecap="round"
        d="M5.5 12.5C9 7.5 23 7.5 26.5 12.5M5.5 19.5C9 24.5 23 24.5 26.5 19.5"
      />
      <circle cx="25" cy="5.5" r="1.8" fill="#767677" />
      <circle cx="6" cy="27" r="1.6" fill="#767677" />
      <circle cx="8" cy="5" r="1.2" fill="#9e9e9e" />
    </>
  ),
  powerbi: () => (
    <>
      <rect x="19" y="3" width="7" height="26" rx="2" fill="#f2c811" />
      <rect x="12" y="9" width="7" height="20" rx="2" fill="#e8a600" />
      <rect x="5" y="16" width="7" height="13" rx="2" fill="#d17a00" />
    </>
  ),
  tableau: () => (
    <>
      <path fill="#1f3a6b" d="M14.5 9h3v5.5H23v3h-5.5V23h-3v-5.5H9v-3h5.5z" />
      <path fill="#e8762d" d="M15 2.5h2V5h2.5v2H17v2.5h-2V7h-2.5V5H15zM2.5 15H5v-2.5h2V15h2.5v2H7v2.5H5V17H2.5z" />
      <path fill="#c72037" d="M25 13h2v2.5h2.5v2H27V20h-2v-2.5h-2.5v-2H25z" />
      <path fill="#5b879b" d="M15 22.5h2V25h2.5v2H17v2.5h-2V27h-2.5v-2H15z" />
    </>
  ),
}

export default function DataLogo({ name, className }) {
  const Logo = LOGOS[name]
  if (!Logo) return null
  return (
    <svg className={className} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
      <Logo />
    </svg>
  )
}
