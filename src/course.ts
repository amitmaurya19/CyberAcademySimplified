import catalog from '../content/catalog.json'

export const { modules, lessons: units, resourceLeads } = catalog
type Lesson = (typeof units)[number]
type Core = {
  idea: string
  why: string
  example: string
  result: string
  cue: string
}
const cases = import.meta.glob<Record<string, string[]>>('../content/cases/*.json', {
  import: 'default',
})
const packs = import.meta.glob<Record<string, Core>>('../content/modules/*.json', {
  import: 'default',
})
export async function readLesson(u: Lesson) {
  const [book, lab] = await Promise.all([
    packs['../content/modules/' + u.moduleId + '.json'](),
    cases['../content/cases/' + u.moduleId + '.json'](),
  ])
  const [problem, answer, , method, recap] = lab[u.id]
  return { ...book[u.id], problem, answer, method, recap }
}
