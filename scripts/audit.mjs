import fs from 'node:fs'
import assert from 'node:assert/strict'

const json = (name) => JSON.parse(fs.readFileSync('content/' + name + '.json', 'utf8'))
const { modules, lessons, resourceLeads } = json('catalog')
const video = json('videos')
const texts = {},
  cases = {}
assert.equal(lessons.length, 180)
assert.equal(video.length, lessons.length)
assert.equal(modules.length, 7)
assert.equal(modules.at(-1).lastDay, lessons.length)
for (const [i, m] of modules.entries()) {
  assert.equal(m.id, 'M' + String(i + 1).padStart(2, '0'))
  assert.equal(m.firstDay, i ? modules[i - 1].lastDay + 1 : 1)
  assert.ok(m.lastDay >= m.firstDay)
  Object.assign(texts, json('modules/' + m.id))
  Object.assign(cases, json('cases/' + m.id))
}
for (const r of resourceLeads) assert.ok(r.label && new URL(r.url).protocol === 'https:')
assert.equal(json('capstone').length, 6)
const topics = json('topics')
const figures = json('figures')
assert.deepEqual(
  Object.keys(figures).map(Number),
  lessons.map((l) => l.day),
)
assert.equal(new Set(Object.values(figures).map((f) => f.caption)).size, lessons.length)
for (const [day, figure] of Object.entries(figures)) {
  assert.ok(
    figure.kind &&
      figure.caption.length > 35 &&
      figure.items.every((row) => row.length && row.every(Boolean)),
    day + ' diagram',
  )
}
const tables = json('tables')
for (const [day, table] of Object.entries(tables)) {
  assert.ok(
    lessons[Number(day) - 1] &&
      table.caption &&
      table.rows.length >= 3 &&
      table.rows.every((row) => row.length === 3 && row.every(Boolean)),
    day + ' comparison',
  )
}
const openings = json('openings')
const additions = json('lectures')
const notes = {}
for (const m of modules) {
  const pack = json('notes/' + m.id)
  assert.deepEqual(
    Object.keys(pack),
    lessons.filter((l) => l.moduleId === m.id).map((l) => l.id),
  )
  Object.assign(notes, pack)
}
assert.equal(topics.length, 42)
assert.equal(new Set(openings).size, topics.length)
assert.equal(openings.length, topics.length)
for (const [i, t] of topics.entries()) {
  assert.equal(t.start, i ? topics[i - 1].end + 1 : 1)
  assert.ok(openings[i]?.length > 60)
}
assert.equal(new Set(Object.values(notes).map((n) => n.lead)).size, 180)
for (const [day, v] of Object.entries(additions)) {
  assert.ok(lessons[Number(day) - 1] && v.id !== video[Number(day) - 1].id, day)
  assert.match(v.id, /^[\w-]{11}$/)
  assert.ok(
    v.title &&
      v.channel &&
      v.checked &&
      v.reason &&
      v.url === 'https://www.youtube.com/watch?v=' + v.id &&
      ['Topic', 'Background'].includes(v.fit),
    day,
  )
  if (v.start !== undefined) assert.ok(v.start >= 0 && v.end > v.start)
}
for (const l of lessons)
  assert.equal(topics.filter((t) => t.start <= l.day && t.end >= l.day).length, 1)
for (const t of topics) assert.equal(lessons[t.start - 1].moduleId, lessons[t.end - 1].moduleId)
const readings = json('readings')
for (const r of readings)
  assert.ok(
    new URL(r.url).protocol === 'https:' &&
      r.title &&
      r.checked &&
      r.days.every((d) => d >= 1 && d <= 180),
  )

const days = lessons.map((l, i) => {
  assert.equal(l.day, i + 1)
  assert.equal(l.id, 'D' + String(l.day).padStart(3, '0'))
  assert.equal(l.moduleId, modules.find((m) => m.lastDay >= l.day).id)
  assert.ok(l.title && l.concepts && l.sourcePage, l.id)
  const reading = readings.filter((r) => r.days.includes(l.day)).map((r) => r.url)
  assert.ok(reading.length, l.id + ' no reference')
  const exercise = cases[l.id]
  assert.ok(
    exercise?.length === 5 && exercise.every(Boolean) && exercise[3].length >= 60,
    l.id + ' case',
  )
  const t = texts[l.id]
  for (const field of ['idea', 'why', 'example', 'result', 'cue'])
    assert.ok(t[field]?.length > 8, l.id + ' ' + field)
  const note = notes[l.id]
  assert.ok(
    note.lead.length > 100 &&
      note.types.length >= 3 &&
      note.types.every(([name, description]) => name && description?.length >= 40),
    l.id + ' depth',
  )
  assert.equal(new Set(note.types.map(([name]) => name)).size, note.types.length)
  const v = video[i]
  if (v) {
    assert.match(v.id, /^[\w-]{11}$/)
    assert.ok(
      v.url === 'https://www.youtube.com/watch?v=' + v.id &&
        new URL(v.source).protocol === 'https:' &&
        v.title &&
        v.channel &&
        v.reason &&
        v.topics?.length &&
        v.checked,
    )
    if (v.start !== undefined) assert.ok(v.start >= 0 && v.end > v.start)
    if (v.status === 'content reviewed') assert.ok(v.evidence)
  }
  return {
    id: l.id,
    sourcePage: l.sourcePage,
    diagram: figures[l.day].kind,
    topicNotes: note.types.map(([name]) => name),
    recommendations: [additions[l.day], v]
      .filter(Boolean)
      .map(({ id, fit, checked, status }) => ({ id, fit, checked, status })),
    reading,
  }
})
for (const k of [0, 3, 4])
  assert.equal(new Set(Object.values(cases).map((c) => c[k])).size, lessons.length)
for (const field of ['example', 'result', 'idea'])
  assert.equal(new Set(Object.values(texts).map((t) => t[field])).size, lessons.length)
for (const t of topics) {
  assert.ok(
    days.slice(t.start - 1, t.end).some((d) => d.recommendations[0].fit === 'Topic'),
    t.title + ' chapter lecture',
  )
}
const coverage = {
  version: 4,
  edition: 'Tutorial',
  tutorial: {
    modules: modules.length,
    chapters: topics.length,
    expandedTopics: Object.keys(notes).length,
    diagrams: Object.keys(figures).length,
    comparisonTables: Object.keys(tables).length,
    explainedTerms: days.reduce((s, d) => s + d.topicNotes.length, 0),
    workedExamples: days.length * 2 + json('capstone').length,
    topicsWithReadings: days.filter((d) => d.reading.length).length,
    topicsWithVideo: days.filter((d) => d.recommendations.length).length,
    directFit: days.filter((d) => d.recommendations[0].fit === 'Topic').length,
    backgroundOnly: days.filter((d) => d.recommendations[0].fit === 'Background').map((d) => d.id),
    distinctVideos: new Set(days.flatMap((d) => d.recommendations.map((v) => v.id))).size,
    videoAssignments: days.flatMap((d) => d.recommendations).length,
    playback: 'Not tested. Sources selected from published metadata or educator companion notes.',

    primaryReadings: new Set(readings.map((r) => r.url)).size,
  },
  days,
}
fs.writeFileSync('content/coverage.json', JSON.stringify(coverage, null, 2) + '\n')
const summary = coverage.tutorial
console.log(
  'Checked',
  summary.modules,
  'modules,',
  summary.chapters,
  'chapters,',
  summary.expandedTopics,
  'topics,',
  summary.explainedTerms,
  'explanations,',
  summary.workedExamples,
  'examples,',
  summary.diagrams,
  'diagrams and',
  summary.comparisonTables,
  'tables.',
)
console.log(
  summary.distinctVideos,
  'videos across',
  summary.videoAssignments,
  'recommendations and',
  summary.primaryReadings,
  'readings.',
)
if (process.argv.includes('--resources')) {
  console.log('Topics with a direct lecture match', summary.directFit)
  console.log('Topics using background lectures', summary.backgroundOnly.join(', '))
  console.log(summary.playback)
}
