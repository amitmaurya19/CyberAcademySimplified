import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/space-grotesk/index.css'
import './tutorial.css'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, Navigate, useLocation } from 'react-router-dom'
import {
  BookOpen,
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Search,
  Play,
  Sun,
  Moon,
  ShieldCheck,
  CirclePlay,
  Lightbulb,
  Monitor,
  Fingerprint,
  Globe2,
  FolderSearch,
  FileCheck2,
  Radio,
  BookMarked,
} from 'lucide-react'
import {
  address,
  atLesson,
  chapterText,
  searchableNotes,
  chapters,
  length,
  lessonUrl,
  moduleNames,
  readingsFor,
  shortTitle,
  titleFor,
  videosFor,
  type Chapter,
  type Topic,
  type Lecture,
} from './book'
import { units, resourceLeads } from './course'
import { CaseAid } from './Aids'
import { Figure } from './Figures'
import glossary from '../content/glossary.json'
import openings from '../content/openings.json'
import capstone from '../content/capstone.json'
import tables from '../content/tables.json'
const two = (n: number) => String(n).padStart(2, '0')
const icons = [Monitor, FolderSearch, Fingerprint, Globe2, ShieldCheck, Radio, FileCheck2]
function Dialog({
  name,
  close,
  children,
}: {
  name: string
  close: () => void
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const el = ref.current!
    const trigger = document.activeElement
    el.showModal()
    return () => {
      el.close()
      if (trigger instanceof HTMLElement && trigger.isConnected)
        trigger.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      aria-label={name}
      ref={ref}
      onCancel={close}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          e.preventDefault()
          close()
        }
      }}
      onClick={(e) => {
        if (
          e.target === e.currentTarget ||
          (e.target instanceof Element && e.target.closest('a[href^="/"]'))
        )
          close()
      }}
    >
      <div className="dialogPanel">
        <div className="row apart">
          <strong>{name}</strong>
          <button className="icon" aria-label="Close" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
function Outline({ active }: { active: Chapter }) {
  const [expanded, expand] = useState(active.mod)
  return (
    <nav aria-label="Course outline">
      <Link to="/course" className="indexTitle">
        <BookOpen size={18} /> Course outline
      </Link>
      {moduleNames.map((name, i) => {
        const open = expanded === i
        return (
          <div className="unit" key={name}>
            <button className="module" aria-expanded={open} onClick={() => expand(open ? -1 : i)}>
              <span>{two(i + 1)}</span>
              {name}
              <ChevronDown size={16} />
            </button>
            {open && (
              <div className="chapterList">
                {chapters
                  .filter((c) => c.mod === i)
                  .map((c) => (
                    <Link
                      key={c.num}
                      to={address(c)}
                      aria-current={active.num === c.num ? 'page' : undefined}
                    >
                      {c.title}
                    </Link>
                  ))}
              </div>
            )}
          </div>
        )
      })}
    </nav>
  )
}
function Find() {
  const [q, set] = useState('')
  const [text, update] = useState<Record<string, string>>()
  useEffect(() => {
    let active = true
    searchableNotes().then((notes) => {
      if (active) update(notes)
    })
    return () => {
      active = false
    }
  }, [])
  const query = q.toLowerCase().trim()
  const matches = units.filter((u) =>
    [
      u.id,
      'day ' + u.day,
      titleFor(u.day),
      u.title,
      u.concepts,
      atLesson(u.day)!.title,
      ...videosFor(u.day).map((x) => x.title + ' ' + x.channel),
    ]
      .join(' ')
      .toLowerCase()
      .includes(query),
  )
  const results = matches.concat(
    query ? units.filter((u) => !matches.includes(u) && text?.[u.id]?.includes(query)) : [],
  )
  const terms = Object.entries(glossary).filter(
    ([k, v]) => query && (k + ' ' + v).toLowerCase().includes(query),
  )
  return (
    <>
      <input
        type="search"
        autoFocus
        placeholder="Search topics, terms and lectures"
        aria-label="Search topics"
        value={q}
        onChange={(e) => set(e.target.value)}
      />
      <div className="findResult">
        {terms.slice(0, 4).map(([k, v]) => (
          <p key={k}>
            <strong>{k}</strong> · {v}
          </p>
        ))}
        {results.map((u) => (
          <Link to={lessonUrl(u.day)} key={u.day}>
            {titleFor(u.day)}
            <small>{atLesson(u.day)!.title}</small>
          </Link>
        ))}
        {!results.length && !terms.length && text && (
          <p>Try a shorter term, such as IP or access.</p>
        )}
      </div>
    </>
  )
}
function Video({ video }: { video: Lecture }) {
  const [online, setOnline] = useState(navigator.onLine)
  useEffect(() => {
    const refresh = () => setOnline(navigator.onLine)
    window.addEventListener('online', refresh)
    window.addEventListener('offline', refresh)
    return () => {
      window.removeEventListener('online', refresh)
      window.removeEventListener('offline', refresh)
    }
  }, [])
  const id = /^[\w-]{11}$/.test(video.id) ? video.id : ''
  const start = video.start ?? 0
  if (!id) return <p>Lecture unavailable. The full notes are available in this chapter.</p>
  return (
    <div className="player">
      <h2>{video.title}</h2>
      <p>
        {video.channel} · {video.reason}
      </p>
      {!online ? (
        <p role="status">
          Videos need an internet connection. You can keep reading the full notes offline.
        </p>
      ) : (
        <iframe
          allowFullScreen
          title={video.title}
          src={
            'https://www.youtube-nocookie.com/embed/' +
            id +
            '?cc_load_policy=1&controls=1&start=' +
            start +
            (video.end ? '&end=' + video.end : '')
          }
        />
      )}
      <p>
        <a
          href={'https://www.youtube.com/watch?v=' + id + '&t=' + start}
          target="_blank"
          rel="noreferrer"
        >
          Watch on YouTube <ArrowUpRight size={15} />
        </a>
      </p>
      <small>
        {video.status === 'metadata checked'
          ? 'Selected from the published title and description.'
          : 'Selected using the educator’s written companion.'}{' '}
        Playback depends on YouTube. If the player is unavailable, continue with the notes.
      </small>
    </div>
  )
}
type OpenMedia = (v: Lecture | number) => void
function Poster({ c }: { c: Chapter }) {
  const Icon = icons[c.mod]
  return (
    <div className="poster" aria-hidden="true">
      <div className="network">
        <span />
        <span />
        <span />
      </div>
      <div className="emblem">
        <Icon size={50} strokeWidth={1.35} />
      </div>
      <div className="play">
        <Play fill="currentColor" size={20} />
      </div>
    </div>
  )
}
function Lectures({ c, select }: { c: Chapter; select: OpenMedia }) {
  const [all, expand] = useState(false)
  const choices = c.units
    .map((u) => videosFor(u.day)[0])
    .sort((a, b) => Number(a.fit === 'Background') - Number(b.fit === 'Background'))
  const picks = choices.filter(
    (v, i) => choices.findIndex((x) => x.id === v.id && x.start === v.start) === i,
  )
  return (
    <aside className="lectures" data-expanded={all}>
      <h2>
        <CirclePlay size={19} /> Chapter lectures
      </h2>
      {picks.map((v, i) => (
        <button
          className={'clip ' + (!i ? 'leadClip' : '')}
          key={v.id + v.start}
          onClick={() => select(v)}
        >
          {!i ? (
            <Poster c={c} />
          ) : (
            <span className="mini">
              <Play size={13} fill="currentColor" />
            </span>
          )}
          <span>
            <b>{shortTitle(v.title)}</b>
            <small>
              {v.channel}
              {length(v.duration) && ' · ' + length(v.duration)}
              {v.fit === 'Background' ? ' · Background' : ''}
            </small>
          </span>
        </button>
      ))}
      {picks.length > 1 && (
        <button className="moreClips" aria-expanded={all} onClick={() => expand(!all)}>
          {all
            ? 'Show less'
            : 'Show ' + (picks.length - 1) + ' more lecture' + (picks.length === 2 ? '' : 's')}
          <ChevronDown size={16} />
        </button>
      )}
      <small className="yt">Videos open only when you choose to play them.</small>
    </aside>
  )
}
function Binary({ subnet }: { subnet: boolean }) {
  const [v, change] = useState(141),
    [prefix, choose] = useState(26)
  const block = 2 ** (32 - prefix),
    start = Math.floor(v / block) * block
  return (
    <div className="aid">
      <h3>{subnet ? 'Explore a subnet' : 'Try the eight bits'}</h3>
      <p>Tap a weight to include or remove it from the last octet.</p>
      <div className="bits">
        {[128, 64, 32, 16, 8, 4, 2, 1].map((w) => (
          <label key={w}>
            {w}
            <button
              aria-label={'Weight ' + w}
              aria-pressed={!!(w & v)}
              onClick={() => change(v ^ w)}
            >
              {w & v ? 1 : 0}
            </button>
          </label>
        ))}
      </div>
      <p aria-live="polite">
        <b>
          {v.toString(2).padStart(8, '0')} = {v}
        </b>{' '}
        · 192.0.2.{v}
        {subnet && '/' + prefix}
      </p>
      {subnet && (
        <>
          <label>
            Network prefix /{prefix}
            <input
              type="range"
              min={24}
              max={30}
              value={prefix}
              onChange={(e) => choose(+e.target.value)}
            />
          </label>
          <p>
            Network .{start} · Usable .{start + 1} to .{start + block - 2} · Broadcast .
            {start + block - 1}
          </p>
        </>
      )}
    </div>
  )
}
function Comparison({ day }: { day: number }) {
  const table = (tables as Record<string, { caption: string; rows: string[][] }>)[day]
  if (!table) return null
  const [head, ...rows] = table.rows
  return (
    <table className="comparison">
      <caption>{table.caption}</caption>
      <thead>
        <tr>
          {head.map((label) => (
            <th key={label} scope="col">
              {label}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map(([name, a, b]) => (
          <tr key={name + a}>
            <th scope="row">{name}</th>
            <td>{a}</td>
            <td>{b}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
function TopicBody({ t, index, select }: { t: Topic; index: number; select: OpenMedia }) {
  const n = t.day,
    videos = videosFor(n)
  const terms = Object.entries(glossary).filter(([key]) =>
    new RegExp('\\b' + key + '\\b', 'i').test(
      [
        t.lead,
        t.detail,
        t.idea,
        t.why,
        t.example,
        t.result,
        units[n - 1].title,
        ...t.types.flat(),
      ].join(' '),
    ),
  )
  return (
    <article id={'topic-' + n}>
      <h2>
        <span>{two(index + 1)}</span>
        {titleFor(n)}
      </h2>
      <p>{t.lead}</p>
      <Figure day={n} open={select} />
      <dl className="keyterms">
        {t.types.map(([k, d]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{d}</dd>
          </div>
        ))}
      </dl>
      {t.detail && <p>{t.detail}</p>}
      <Comparison day={n} />
      <p>
        {n === 1
          ? 'These three goals are often called the CIA triad. Confidentiality means only authorised people can read the grades. Integrity means grades stay accurate and changes are authorised. Availability means the people who need the file can reach it when they need it. A working backup helps restore access, while file permissions help keep the grades private.'
          : t.why}
      </p>
      {(n === 10 || n === 11) && <Binary subnet={n === 11} />}
      <div className="example">
        <h3>Worked example</h3>
        <p>{t.example}</p>
        <p>{t.result}</p>
      </div>
      <CaseAid day={n} />
      <h3>A second example</h3>
      <p>{t.problem}</p>
      <p>
        <strong>
          {t.answer}
          {/[.!?]$/.test(t.answer) ? '' : '.'}
        </strong>{' '}
        {t.method}
      </p>
      {n >= 176 &&
        n <= 178 &&
        capstone.slice((n - 176) * 2, (n - 175) * 2).map(([scene, task, answer], i) => (
          <div key={scene} className="example">
            <h3>Case study · {(n - 176) * 2 + i + 1}</h3>
            <p>{scene}</p>
            <p>{task}</p>
            <p>{answer}</p>
          </div>
        ))}
      <div className="takeaway">
        <Lightbulb size={21} />
        <div>
          <strong>Remember</strong>
          <p>{t.cue}</p>
        </div>
      </div>
      <details className="terms">
        <summary>Quick recap in Hinglish</summary>
        <p lang="hi-Latn">{t.recap}</p>
      </details>
      {!!terms.length && (
        <details className="terms">
          <summary>Terms in this topic</summary>
          {terms.map(([k, v]) => (
            <p key={k}>
              <b>{k}</b> · {v}
            </p>
          ))}
        </details>
      )}
      <h3>Watch and read</h3>
      {videos.map((v, i) => (
        <button className="lectureLink" key={v.id} onClick={() => select(v)}>
          <CirclePlay size={19} />
          <span>
            {shortTitle(v.title)}
            <small>
              {v.channel} ·{' '}
              {v.fit === 'Background'
                ? 'Background lecture'
                : i
                  ? 'Related lecture'
                  : 'Recommended lecture'}{' '}
              {length(v.duration)}
            </small>
            {!i && <span className="reason">{v.reason}</span>}
          </span>
        </button>
      ))}
      {readingsFor(n).map((r) => (
        <a className="resource" key={r.url} target="_blank" rel="noreferrer" href={r.url}>
          <BookMarked size={17} />
          {r.title}
          <ArrowUpRight size={15} />
        </a>
      ))}
      {n === 154 && (
        <>
          <p>
            For education only. For a real case, get qualified legal advice and check current
            official notices.
          </p>
          {resourceLeads.map((r) => (
            <a className="resource" key={r.url} href={r.url} target="_blank" rel="noreferrer">
              {r.label} <ArrowUpRight size={15} />
            </a>
          ))}
        </>
      )}
    </article>
  )
}
function ChapterPage({ c, n, select }: { c: Chapter; n?: number; select: OpenMedia }) {
  const { key } = useLocation()
  const [topics, set] = useState<Topic[]>([]),
    [failed, fail] = useState(false)
  useEffect(() => {
    let active = true
    chapterText(c)
      .then((t) => {
        if (active) set(t)
      })
      .catch(() => fail(true))
    return () => {
      active = false
    }
  }, [c])
  useEffect(() => {
    if (n && topics.length) document.getElementById('topic-' + n)?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [n, topics, key])
  return (
    <div className="columns">
      <div className="intro">
        <div className="crumb">
          <Link to={'/module/' + (c.mod + 1)}>Module {two(c.mod + 1)}</Link>
          <span>/</span> Chapter {two(c.num)}
        </div>
        <h1>{c.title}</h1>
        <p>{openings[c.num - 1]}</p>
        <div className="contents">
          {c.units.map((u, i) => (
            <Link to={lessonUrl(u.day)} key={u.id}>
              {two(i + 1)} · {titleFor(u.day)}
            </Link>
          ))}
        </div>
      </div>
      <Lectures c={c} select={select} />
      <div className="reading">
        {failed ? (
          <p>
            Unable to open the chapter.{' '}
            <button onClick={() => location.reload()}>Reload notes</button>
          </p>
        ) : !topics.length ? (
          'Opening notes…'
        ) : (
          topics.map((t, i) => <TopicBody t={t} key={t.day} index={i} select={select} />)
        )}
        <div className="next">
          {c.num > 1 && (
            <Link to={address(chapters[c.num - 2])}>
              <ArrowLeft />
              Previous chapter
            </Link>
          )}
          <Link to={c.num === chapters.length ? '/course' : address(chapters[c.num])}>
            {chapters[c.num]?.title ?? 'Course outline'}
            <ArrowRight />
          </Link>
        </div>
      </div>
    </div>
  )
}
function CourseIndex({ mod, select }: { mod?: number; select: OpenMedia }) {
  return (
    <div className="outline">
      <div className="crumb">
        <BookOpen size={18} />
        Cybersecurity Engineering
      </div>
      <h1>{mod === undefined ? 'Course outline' : moduleNames[mod]}</h1>
      {mod === undefined && (
        <p>
          Start with the first chapter or choose a subject. Every topic includes notes, examples and
          a lecture.
        </p>
      )}
      {moduleNames.map((name, i) => {
        if (mod !== undefined && i !== mod) return null
        const group = chapters.filter((c) => c.mod === i),
          v = videosFor([1, 28, 47, 71, 111, 131, 174][i])[0]
        return (
          <section key={name}>
            {mod === undefined && (
              <h2>
                <Link to={'/module/' + (i + 1)}>
                  {two(i + 1)} · {name}
                </Link>
              </h2>
            )}
            <button className="lectureLink" onClick={() => select(v)}>
              <CirclePlay size={20} />
              <span>
                Featured lecture · {shortTitle(v.title)}
                <small>{v.channel}</small>
              </span>
            </button>
            {group.map((c) => (
              <Link className="chapterLink" key={c.num} to={address(c)}>
                <span>{two(c.num)}</span>
                <div>
                  {c.title}
                  <small>{c.units.map((u) => titleFor(u.day)).join(' · ')}</small>
                </div>
                <ArrowRight size={18} />
              </Link>
            ))}
          </section>
        )
      })}
    </div>
  )
}

function Book() {
  const { pathname, key } = useLocation()
  const [panel, show] = useState<'find' | 'menu' | Lecture | number>(),
    [dark, theme] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches)
  const day = Number(pathname.match(/^\/lesson\/(\d+)/)?.[1] ?? 0)
  const moduleIndex = Number(pathname.match(/^\/module\/(\d+)/)?.[1] ?? 0) - 1
  const mod = moduleNames[moduleIndex] ? moduleIndex : undefined
  const chapterNum = Number(pathname.match(/^\/chapter\/(\d+)/)?.[1] ?? 0)
  const c =
    atLesson(day) ?? chapters[chapterNum - 1] ?? chapters.find((c) => c.mod === mod) ?? chapters[0]
  const index = pathname === '/course' || mod !== undefined
  useEffect(() => {
    if (index) window.scrollTo(0, 0)
    document.title =
      (index ? (mod === undefined ? 'Course outline' : moduleNames[mod]) : c.title) +
      ' · CyberAcademy'
  }, [key, index, mod, c.title])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        show('find')
      }
    }
    const onHistoryChange = () => show(undefined)
    window.addEventListener('keydown', onKey)
    window.addEventListener('popstate', onHistoryChange)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('popstate', onHistoryChange)
    }
  }, [])
  if (pathname !== '/' && !index && !atLesson(day) && !chapters[chapterNum - 1])
    return <Navigate to="/" replace />
  return (
    <div className="tutorial" data-mode={dark ? 'dark' : 'light'}>
      <a className="skip" href="#notes">
        Skip to notes
      </a>
      <header>
        <div className="bar">
          <button className="icon mobile" onClick={() => show('menu')} aria-label="Chapters">
            <Menu />
          </button>
          <Link to="/" className="logo">
            <ShieldCheck />
            <span>
              Cyber<b>Academy</b>
            </span>
          </Link>
          <button className="search" aria-label="Search" onClick={() => show('find')}>
            <Search size={18} />
            <span>Search tutorials</span>
            <kbd>Ctrl K</kbd>
          </button>
          <button className="icon" onClick={() => theme(!dark)} aria-label="Switch theme">
            {dark ? <Sun /> : <Moon />}
          </button>
        </div>
      </header>
      <div className="book">
        <div className="rail">
          <Outline key={c.mod} active={c} />
        </div>
        <main id="notes">
          {index ? (
            <CourseIndex mod={mod} select={show} />
          ) : (
            <ChapterPage key={c.num} c={c} n={day} select={show} />
          )}
        </main>
      </div>
      {panel && (
        <Dialog
          name={
            typeof panel === 'number'
              ? titleFor(panel)
              : panel === 'find'
                ? 'Find a topic'
                : panel === 'menu'
                  ? 'Chapters'
                  : 'Video lecture'
          }
          close={() => show(undefined)}
        >
          {panel === 'find' ? (
            <Find />
          ) : panel === 'menu' ? (
            <Outline active={c} />
          ) : typeof panel === 'number' ? (
            <Figure day={panel} />
          ) : (
            <Video video={panel} />
          )}
        </Dialog>
      )}
    </div>
  )
}
createRoot(document.getElementById('root')!).render(
  <BrowserRouter>
    <Book />
  </BrowserRouter>,
)
if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => {})
