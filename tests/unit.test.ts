import { describe, it, expect } from 'vitest'
import {
  address,
  atLesson,
  chapterText,
  chapters,
  lessonUrl,
  length,
  moduleNames,
  readingsFor,
  searchableNotes,
  shortTitle,
  titleFor,
  videosFor,
} from '../src/book'
import { modules, units, resourceLeads } from '../src/course'

describe('Course structure', () => {
  it('covers all topics exactly once', () => {
    expect(units).toHaveLength(180)
    expect(chapters).toHaveLength(42)
    expect(chapters.flatMap((c) => c.units)).toEqual(units)
  })
  it.each(moduleNames)('keeps chapter boundaries inside %s', (name) => {
    const i = moduleNames.indexOf(name)
    const group = chapters.filter((c) => c.mod === i)
    expect(group[0].start).toBe(modules[i].firstDay)
    expect(group.at(-1)?.end).toBe(modules[i].lastDay)
    expect(group.flatMap((c) => c.units).every((u) => u.moduleId === modules[i].id)).toBe(true)
  })
  it('keeps old lesson numbers stable without a setup record', () => {
    expect(lessonUrl(1)).toBe('/lesson/001')
    expect(lessonUrl(180)).toBe('/lesson/180')
    expect(atLesson(0)).toBeUndefined()
    expect(atLesson(181)).toBeUndefined()
    for (const [i, c] of chapters.entries()) {
      expect(address(c)).toBe('/chapter/' + (i + 1))
      for (const u of c.units) expect(atLesson(u.day)).toBe(c)
    }
  })
  it('shows readable topic titles', () => {
    expect(titleFor(1)).toBe('Computer & security basics')
    expect(titleFor(25)).toBe('Module 1 in review')
    expect(titleFor(180)).toBe('Your security portfolio')
  })
})

describe('Tutorial content', () => {
  it('loads the correct text and both worked examples for each chapter', async () => {
    for (const c of chapters) {
      const list = await chapterText(c)
      expect(list.map((t) => t.day)).toEqual(c.units.map((u) => u.day))
      for (const t of list) {
        expect(t.types.length).toBeGreaterThanOrEqual(3)
        expect(
          [t.lead, t.why, t.example, t.result, t.problem, t.answer, t.method, t.recap, t.cue].every(
            Boolean,
          ),
        ).toBe(true)
      }
    }
  })
  it('indexes all the notes', async () => {
    const text = await searchableNotes()
    expect(Object.keys(text)).toHaveLength(units.length)
    expect(text.D001).toContain('spinning magnetic platters')
    expect(text.D180).toContain('portfolio')
  })
  it('includes references and a lecture on every topic', () => {
    for (const u of units) {
      expect(readingsFor(u.day).length).toBeGreaterThan(0)
      const selection = videosFor(u.day)
      expect(selection.length).toBeGreaterThan(0)
      expect(new Set(selection.map((v) => v.id)).size).toBe(selection.length)
    }
  })
  it('keeps the legal sources linked', () => {
    expect(resourceLeads).toHaveLength(4)
    expect(resourceLeads.every((r) => r.url.startsWith('https://'))).toBe(true)
  })
  it('formats the lecture title and duration', () => {
    expect(length('PT1H5M2S')).toBe('1h 5m 2s')
    expect(length()).toBeUndefined()
    expect(shortTitle('Health checks | Full course')).toBe('Health checks')
  })
})
