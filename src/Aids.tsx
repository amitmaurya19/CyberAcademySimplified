import { useState } from 'react'
function Choice({
  title,
  items,
  value,
  change,
}: {
  title: string
  items: string[]
  value: string
  change: (s: string) => void
}) {
  return (
    <label>
      {title}
      <select value={value} onChange={(e) => change(e.target.value)}>
        {items.map((k) => (
          <option key={k}>{k}</option>
        ))}
      </select>
    </label>
  )
}
function Predict({
  question,
  options,
  answer,
  why,
}: {
  question: string
  options: string[]
  answer: string
  why: string
}) {
  const [pick, set] = useState('')
  return (
    <>
      <p>{question}</p>
      <div className="line">
        {options.map((s) => (
          <button key={s} aria-pressed={pick === s} onClick={() => set(s)}>
            {s}
          </button>
        ))}
      </div>
      {pick && (
        <p role="status">
          <strong>{pick === answer ? 'Correct' : 'Look again'}</strong> · {why}
        </p>
      )}
    </>
  )
}
export function CaseAid({ day }: { day: number }) {
  const [choice, change] = useState(''),
    [other, select] = useState(''),
    [toggle, set] = useState(false),
    [n, number] = useState(20)
  const id = [choice, other, toggle, n].join('.')
  if ([13, 21, 32].includes(day)) {
    const view = choice || 'All frames'
    return (
      <div className="aid">
        <h3>Packet timeline</h3>
        <Choice
          title="Capture"
          items={['All frames', 'Missing reply', 'Missing final ACK']}
          value={view}
          change={change}
        />
        <label>
          Starting sequence · {n}
          <input
            type="range"
            min={10}
            max={90}
            value={n}
            onChange={(e) => number(+e.target.value)}
          />
        </label>
        <pre>
          {[
            '0 ms   A → B   SYN    seq ' + n,
            view === 'Missing reply'
              ? '8 ms   [gap]'
              : '8 ms   B → A   SYN ACK   seq 80   ack ' + (n + 1),
            view === 'All frames'
              ? '12 ms  A → B   ACK    seq ' + (n + 1) + '   ack 81'
              : '12 ms  [gap]',
          ].join('\n')}
        </pre>
        <Predict
          key={id}
          question="Does this capture demonstrate the full handshake?"
          options={['Complete', 'Incomplete evidence']}
          answer={view === 'All frames' ? 'Complete' : 'Incomplete evidence'}
          why={
            'SYN consumes one position, so B expects ' +
            (n + 1) +
            '. The final ACK should acknowledge 81. ' +
            (view === 'All frames'
              ? 'Both confirmations are visible.'
              : 'Missing frames can also reflect loss at the collector.')
          }
        />
      </div>
    )
  }
  if ([46, 48, 65, 66, 67, 83, 85, 167].includes(day)) {
    const role = choice || 'Editor',
      act = other || 'Edit',
      allow = role === 'Editor' || (role === 'Reader' && act === 'Read')
    return (
      <div className="aid">
        <h3>Effective permissions</h3>
        <pre>{'Reader → Read\nEditor → Read + Edit\nVisitor → No grant\nSuspended → Deny all'}</pre>
        <Choice
          title="Inherited role"
          value={role}
          change={change}
          items={['Editor', 'Reader', 'Visitor']}
        />
        <Choice title="Requested action" value={act} change={select} items={['Read', 'Edit']} />
        <label>
          <input type="checkbox" checked={toggle} onChange={(e) => set(e.target.checked)} />{' '}
          Suspended · deny takes precedence
        </label>
        <Predict
          key={id}
          question="What will this policy decide?"
          options={['Allow', 'Deny']}
          answer={allow && !toggle ? 'Allow' : 'Deny'}
          why={
            toggle
              ? 'Suspension overrides every grant.'
              : allow
                ? role + ' includes ' + act + ' and no denial applies.'
                : 'There is no ' + act + ' grant. This policy denies by default.'
          }
        />
      </div>
    )
  }
  if ([111, 112, 113, 126, 156, 159].includes(day)) {
    const src = choice || 'Guest',
      dst = other || 'Docs',
      policy = [
        { text: 'Deny Guest → Docs', match: src === 'Guest' && dst === 'Docs', action: 'Deny' },
        { text: 'Allow any → Docs', match: dst === 'Docs', action: 'Allow' },
      ]
    if (toggle) policy.reverse()
    policy.push({ text: 'Default deny', match: true, action: 'Deny' })
    const i = policy.findIndex((r) => r.match)
    return (
      <div className="aid">
        <h3>First matching firewall rule</h3>
        <Choice title="Source zone" value={src} change={change} items={['Guest', 'Staff']} />
        <Choice title="Destination" value={dst} change={select} items={['Docs', 'Finance']} />
        <ol>
          {policy.map((r) => (
            <li key={r.text}>{r.text}</li>
          ))}
        </ol>
        <button onClick={() => set(!toggle)}>Swap first two rules</button>
        <Predict
          key={id}
          question="Which result does this order produce?"
          options={['Allow', 'Deny']}
          answer={policy[i].action}
          why={
            'Stop at rule ' +
            (i + 1) +
            ' · ' +
            policy[i].text +
            '. ' +
            (toggle && src === 'Guest' && dst === 'Docs'
              ? 'The general allow masks the guest denial.'
              : 'Compare the result after swapping the rules.')
          }
        />
      </div>
    )
  }
  if ([124, 125, 133, 134, 136, 142, 172].includes(day)) {
    const req = choice || 'Q7',
      limit = other || '2',
      diff = Math.floor(n / 10)
    return (
      <div className="aid">
        <h3>Join a pair of logs</h3>
        <p>
          Match the request ID and a delay of at most the selected window. IST is five hours and
          thirty minutes ahead of UTC.
        </p>
        <Choice title="Application event" items={['Q7', 'Q9']} value={req} change={change} />
        <Choice title="Window in minutes" items={['1', '2', '5']} value={limit} change={select} />
        <label>
          Application time
          <input
            type="range"
            min="0"
            max="60"
            step="10"
            value={n}
            onChange={(e) => number(+e.target.value)}
          />
        </label>
        <pre>{'Gateway   Q7   09:00 UTC\nApp       ' + req + '   14:' + (30 + diff) + ' IST'}</pre>
        <Predict
          key={id}
          question="Should these records be grouped?"
          options={['Join', 'Keep separate']}
          answer={diff <= +limit && req === 'Q7' ? 'Join' : 'Keep separate'}
          why={
            'The second event is 09:0' +
            diff +
            ' UTC. ' +
            (req !== 'Q7'
              ? 'IDs differ.'
              : diff > +limit
                ? 'It falls outside the window.'
                : 'Both conditions pass. Correlation alone cannot establish cause.')
          }
        />
      </div>
    )
  }
  return null
}
