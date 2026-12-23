import { achievements } from './achievements'
import { education } from './education'
import { profile } from './profile'
import { projects } from './projects'

/** Lets /content.json (written by the /admin page) replace the built-in lists at start-up. */
export function applyContent(c) {
  if (!c || typeof c !== 'object') return
  const swap = (list, next) => Array.isArray(next) && list.splice(0, list.length, ...next)
  swap(projects, c.projects)
  swap(education, c.education)
  swap(achievements, c.achievements)
  if (Array.isArray(c.about) && c.about.length) profile.about = c.about
}

export const snapshot = () => structuredClone({ projects, education, achievements, about: profile.about })
