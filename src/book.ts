import { units, modules, readLesson } from './course'
import topics from '../content/topics.json'
import videos from '../content/videos.json'
import readings from '../content/readings.json'
import extra from '../content/lectures.json'

export const moduleNames = [
  'Computers & networks',
  'Security assessment',
  'Systems & identity',
  'Applications & cloud',
  'Network defence',
  'Operations & forensics',
  'Real-world case studies',
]
export const chapters = topics.map((t, i) => ({
  ...t,
  num: i + 1,
  mod: modules.findIndex((m) => m.lastDay >= t.start),
  units: units.slice(t.start - 1, t.end),
}))
export type Chapter = (typeof chapters)[number]
export const address = (c: Chapter) => '/chapter/' + c.num
export const atLesson = (day: number) => chapters.find((c) => day >= c.start && day <= c.end)
export const lessonUrl = (n: number) => '/lesson/' + String(n).padStart(3, '0')
export const readingsFor = (day: number) => readings.filter((x) => x.days.includes(day))
export type Lecture = {
  id: string
  title: string
  channel: string
  fit: string
  reason: string
  duration?: string
  start?: number
  end?: number
  status: string
}
const picks = extra as Record<string, Lecture>
export const videosFor = (day: number): Lecture[] => [picks[day], videos[day - 1]].filter(Boolean)
export const titleFor = (day: number) =>
  units[day - 1].title
    .replace(/Module (\d+) assessment/, 'Module $1 in review')
    .replace('Technical interview & exam', 'Explaining decisions in an interview')
    .replace('Final assessment & portfolio', 'Your security portfolio')
export const shortTitle = (s: string) =>
  s.replace(/\s*[-–]\s*CompTIA.*/i, '').replace(/\s*\|.*/, '')
export const length = (s?: string) =>
  s?.replace(/^PT/, '').toLowerCase().replace('h', 'h ').replace('m', 'm ').trim()
export type Note = { lead: string; types: string[][]; detail?: string }
const portfolio = {
  why: 'A strong case study gives the reader enough information to follow the decision. It also describes what the available evidence could never establish.',
  example:
    'A draft claims “The portal is secure.” Its only evidence is a successful sign-in as an editor. The claim covers far more than that observation.',
  result:
    'A clearer account would say “In this fictional release, an assigned editor could publish a lesson. An editor from another subject received a refusal, and the lesson stayed unchanged.” Include both outcomes and identify the untested clients.',
  problem:
    'Two examples use the same diagram. One includes a real staff email address and the other uses a fictional role. Which belongs in a public portfolio?',
  answer: 'Use the fictional role',
  method:
    'Keep the relationship between the role, the resource and the decision. Remove personal information, internal addresses, secrets and identifying metadata from any material approved for sharing.',
  recap:
    'Ek example mein sawaal, saboot, faisla aur uski seema samjhao. Asli logon ki private details hatao.',
}
const notes = import.meta.glob<Record<string, Note>>('../content/notes/M*.json', {
  import: 'default',
})
export async function searchableNotes() {
  const packs = await Promise.allSettled(Object.values(notes).map((load) => load()))
  const mapped: Record<string, string> = {}
  for (const pack of packs) {
    if (pack.status === 'rejected') continue
    for (const [id, n] of Object.entries(pack.value)) {
      mapped[id] = [n.lead, n.detail, ...n.types.flat()].join(' ').toLowerCase()
    }
  }
  return mapped
}
export async function chapterText(c: Chapter) {
  const pack = await notes['../content/notes/' + c.units[0].moduleId + '.json']()
  return Promise.all(
    c.units.map(async (u) => ({
      ...(await readLesson(u)),
      ...pack[u.id],
      ...(u.day === 180 ? portfolio : {}),
      day: u.day,
    })),
  )
}
export type Topic = Awaited<ReturnType<typeof chapterText>>[number]
