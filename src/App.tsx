import React, { useEffect, useMemo, useState } from 'react'

const brand = {
  name: 'The EIR Method — Aging Well',
  colors: { bg: '#f7f8f8', text: '#222222', primary: '#004C54', accent: '#C8A356', espresso: '#4B3621', sage: '#A7B8A8' },
  fonts: { heading: 'ui-serif, EB Garamond, Georgia, serif', body: 'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Arial, Noto Sans, Helvetica Neue, sans-serif' },
  logoUrl: '/logo.png',
}

type Res = { label: string; url?: string }
type Week = { id: number; title: string; theme: string; outcomes?: string[]; activity?: string; resources?: Res[] }

const WEEKS: Week[] = [
  { id: 1, title: 'Week 1 — SMART Goals & Baseline', theme: 'Clarity & Commitment', outcomes: [
    'Set 1–3 SMART goals with realistic timelines.',
    'Establish baseline metrics (weight, waist, sleep, stress).',
    'Create accountability plan (buddy/coach/check-ins).',
  ], activity: 'Complete the SMART Goals Worksheet + Daily Tracker.', resources: [
    { label: 'SMART Goals Worksheet + Tracker (Google Doc)', url: '' },
    { label: 'Daily Check-In Template', url: '' },
  ]},
  { id: 2, title: 'Week 2 — The Balanced Plate', theme: 'Nutrition Foundations', outcomes: [
    'Macro balance across meals (protein, fiber-rich carbs, healthy fats).',
    'Plate method for meals & snacks.',
    'Hydration & timing habits.',
  ], activity: 'Build 3 example plates + grocery list.', resources: [
    { label: 'Balanced Plate Guide (Google Doc)', url: ''},
    { label: 'Shopping List Template', url: ''},
  ]},
  { id: 3, title: 'Week 3 — Stress Toolkit', theme: 'Nervous System Basics', outcomes: [
    'Identify top stressors & coping patterns.',
    'Assemble a personalized 10-minute stress reset routine.',
    'Learn breathwork basics (physiological sigh/box breathing).',
  ], activity: 'Practice your 10-minute reset 5 days this week.', resources: [
    { label: 'Stress Toolkit (Google Doc)', url: ''},
    { label: 'Breathwork One-Pagers', url: ''},
  ]},
  { id: 4, title: 'Week 4 — Endocrine Disruptors & Household Toxins', theme: 'Reduce Hidden Roadblocks', outcomes: [
    'Spot common endocrine disruptors in food & home.',
    'Swap 3 products using the Obesogens Product Guide.',
    'Set up a simple water/food storage plan.',
  ], activity: '30-minute kitchen/bath audit; list 5 swaps.', resources: [
    { label: 'Avoid the Obesogens — Product Guide', url: ''},
    { label: 'Plastics & Microplastics Quick Reference', url: ''},
  ]},
  { id: 5, title: 'Week 5 — Sleep for Slimming', theme: 'Recovery & Rhythm', outcomes: [
    'Consistent bedtime/wake time & light hygiene.',
    'Create a 20-minute wind-down routine.',
    'Track sleep quality and morning energy.',
  ], activity: '3-night wind-down experiment + morning light habit.', resources: [
    { label: 'Sleep for Slimming Handout', url: ''},
    { label: 'Sleep Tracker (fillable)', url: ''},
  ]},
  { id: 6, title: 'Week 6 — Meal Planning Made Easy', theme: 'Systems that Stick', outcomes: [
    'Use a 2×2 meal matrix (fast vs. batch; solo vs. family).',
    'Pre-prep proteins/veg and starch base.',
    'Automate grocery list.',
  ], activity: 'Plan 5 dinners + 2 breakfasts; block 90-minute prep.', resources: [
    { label: 'Meal Plan Template (fillable)', url: ''},
    { label: 'Batch Cooking Guide', url: ''},
  ]},
  { id: 7, title: 'Week 7 — NEAT: Daily Movement', theme: 'Move More Without the Gym', outcomes: [
    '+2k steps/day average.',
    'Add 2–3 movement snacks per day (3–10 min).',
    'Desk ergonomics & mobility basics.',
  ], activity: 'Pick 5 of the 15 NEAT ideas and schedule them.', resources: [
    { label: 'NEAT Practice Ideas (editable PDF)', url: ''},
    { label: 'Desk Mobility Mini-Routine', url: ''},
  ]},
  { id: 8, title: 'Week 8 — Gut Health Foundations (5R)', theme: 'Repair from the Inside', outcomes: [
    'Learn the 5R’s (Remove, Replace, Reinoculate, Repair, Rebalance).',
    'Add fiber goals & probiotic foods.',
    'Track digestion markers.',
  ], activity: '2 new fermented foods + fiber ramp plan.', resources: [
    { label: 'Gut Health Tracker', url: ''},
    { label: 'Probiotic Species Cheat-Sheet', url: ''},
  ]},
  { id: 9, title: 'Week 9 — Mindful Eating', theme: 'Awareness & Satiety', outcomes: [
    'Practice 10 mindful bites each meal.',
    'Reduce distracted eating.',
    'Identify hunger/satiety cues.',
  ], activity: 'Mindful meal experiment + reflection notes.', resources: [
    { label: 'Mindful Eating Handout (Google Doc)', url: ''},
    { label: 'Awareness Journal Page', url: ''},
  ]},
  { id: 10, title: 'Week 10 — Stress Resilience & the Vagus Nerve', theme: 'Body-Brain Connection', outcomes: [
    'Polyvagal basics in plain language.',
    'Add 1 vagal toning practice (gargle, hum, cold splash).',
    'Use the 60-second calm reset.',
  ], activity: 'Daily 3-minute vagal practice + track stress.', resources: [
    { label: 'Vagus Nerve Visual (PNG)', url: ''},
    { label: 'Stress Reset Cards', url: ''},
  ]},
  { id: 11, title: 'Week 11 — Microplastics & Home Detox', theme: 'Sustainable Habits', outcomes: [
    'Reduce microplastic exposure (kitchen + water).',
    'Choose safer cookware/containers.',
    'Create a 3-item ongoing swap list.',
  ], activity: 'Laundry + kitchen audit (microfiber capture, filters).', resources: [
    { label: 'Microplastics Handout', url: ''},
    { label: 'Safer Product List', url: ''},
  ]},
  { id: 12, title: 'Week 12 — Maintenance, Relapse-Proofing & Healthspan', theme: 'Your Long Game', outcomes: [
    'Consolidate keystone habits (Top 3).',
    'Make a 4-week sustain plan.',
    'Define early-warning signs + course-correct steps.',
  ], activity: 'Draft your Maintenance Plan + Buddy check-ins.', resources: [
    { label: 'Maintenance Plan Template', url: ''},
    { label: 'Celebrate Wins Worksheet', url: ''},
  ]},
]

const key = (suffix: string) => `eir-app:${suffix}`
const loadJSON = <T,>(k: string, fallback: T): T => {
  try { const raw = localStorage.getItem(k); return raw ? JSON.parse(raw) as T : fallback } catch { return fallback }
}
const saveJSON = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v))

function ProgressBar({ value }: { value: number }) {
  return (
    <div className="w-full h-3 bg-black/5 rounded-full overflow-hidden">
      <div className="h-full rounded-full transition-all" style={{ width: `${value}%`, background: brand.colors.accent }} />
    </div>
  )
}
function Chip({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center rounded-full border border-black/10 bg-white/60 px-2 py-0.5 text-xs">{children}</span>
}

export default function App() {
  const [search, setSearch] = useState('')
  const [completed, setCompleted] = useState<Record<number, boolean>>(() => loadJSON(key('completed'), {}))
  const [notes, setNotes] = useState<Record<number, string>>(() => loadJSON(key('notes'), {}))
  const [links, setLinks] = useState<Record<number, { label: string; url: string }[]>>(() => loadJSON(key('links'), {}))
  const [active, setActive] = useState<number | null>(null)
  const [editMode, setEditMode] = useState<boolean>(() => loadJSON(key('editMode'), false))

  useEffect(() => saveJSON(key('completed'), completed), [completed])
  useEffect(() => saveJSON(key('notes'), notes), [notes])
  useEffect(() => saveJSON(key('links'), links), [links])
  useEffect(() => saveJSON(key('editMode'), editMode), [editMode])

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase()
    if (!q) return WEEKS
    return WEEKS.filter((w) =>
      [w.title, w.theme, ...(w.outcomes || []), w.activity, ...(w.resources || []).map(r => r.label)]
        .filter(Boolean)
        .some((t) => (t as string).toLowerCase().includes(q))
    )
  }, [search])

  const totalDone = Object.values(completed).filter(Boolean).length
  const progressPct = Math.round((totalDone / WEEKS.length) * 100)

  return (
    <div className="min-h-screen" style={{ background: brand.colors.bg, color: brand.colors.text, fontFamily: brand.fonts.body }}>
      <header className="sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 border-b border-black/5">
        <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl flex items-center justify-center shadow-sm overflow-hidden" style={{ background: brand.colors.primary }} aria-hidden>
              {brand.logoUrl ? (
                <img src={brand.logoUrl} alt="EIR logo" className="h-9 w-9 object-contain" />
              ) : (
                <span className="text-white font-semibold">E</span>
              )}
            </div>
            <div>
              <h1 className="text-xl font-semibold" style={{ fontFamily: brand.fonts.heading }}>{brand.name}</h1>
              <p className="text-xs text-black/60">12‑Week Lifestyle Program • Aging Well</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full max-w-md">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search weeks, goals, activities…"
              className="w-full rounded-xl border border-black/10 bg-white/80 px-3 py-2 text-sm outline-none focus:ring-2"
              style={{ boxShadow: 'inset 0 1px 0 rgba(0,0,0,0.03)' as any, ['--tw-ring-color' as any]: brand.colors.accent }}
            />
          </div>

          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={() => setEditMode((v) => !v)}
              className={`rounded-full border px-3 py-1 text-xs ${editMode ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-white border-black/10 text-black/70 hover:bg-black/5'}`}
              title="Toggle edit mode to update resource links"
            >
              {editMode ? 'Edit mode: ON' : 'Edit links'}
            </button>
            <div className="w-40">
              <Chip>Progress: {progressPct}%</Chip>
              <div className="mt-1"><ProgressBar value={progressPct} /></div>
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((w) => {
            const done = !!completed[w.id]
            return (
              <article key={w.id} className="group relative rounded-2xl border border-black/10 bg-white/80 shadow-sm hover:shadow-md transition overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h2 className="text-base font-semibold" style={{ fontFamily: brand.fonts.heading }}>{w.title}</h2>
                      <p className="text-xs mt-0.5" style={{ color: brand.colors.primary }}>{w.theme}</p>
                    </div>
                    <button
                      onClick={() => setCompleted((c) => ({ ...c, [w.id]: !c[w.id] }))}
                      className={`shrink-0 rounded-full border px-3 py-1 text-xs transition ${done ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-black/10 text-black/70 hover:bg-black/5'}`}
                      aria-pressed={done}
                    >
                      {done ? 'Completed' : 'Mark complete'}
                    </button>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm text-black/80">
                    {w.outcomes?.map((o, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="mt-1 h-1.5 w-1.5 rounded-full" style={{ background: brand.colors.accent }} />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 text-sm">
                    <div className="text-black/60">Activity</div>
                    <div className="font-medium">{w.activity}</div>
                  </div>

                  {(links[w.id]?.length || w.resources?.length) ? (
                    <div className="mt-3">
                      <div className="text-xs uppercase tracking-wide text-black/50">Resources</div>
                      <div className="mt-1 flex flex-wrap gap-2">
                        {(links[w.id]?.length ? links[w.id] : w.resources!).map((r: any, i: number) => (
                          r.url ? (
                            <a key={i} href={r.url} className="text-xs underline decoration-dotted underline-offset-4 hover:decoration-solid" target="_blank" rel="noreferrer" style={{ color: brand.colors.primary }}>
                              {r.label}
                            </a>
                          ) : (
                            <span key={i} className="text-xs text-black/50">{r.label}</span>
                          )
                        ))}
                      </div>
                    </div>
                  ) : null}

                  <div className="mt-3">
                    <button onClick={() => setActive(w.id)} className="w-full rounded-xl px-3 py-2 text-sm font-medium text-white shadow-sm hover:brightness-105" style={{ background: brand.colors.primary }}>
                      Open notes & checklist
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>

        {filtered.length === 0  && (
          <div className="text-center py-20 text-black/60">No weeks match “{search}”. Try a different search.</div>
        )}
      </main>

      {active !== null && (
        <Sheet onClose={() => setActive(null)}>
          <WeekDetail
            week={WEEKS.find((w) => w.id === active)!}
            notes={notes[active!] || ''}
            onSaveNotes={(txt) => setNotes((n) => ({ ...n, [active!]: txt }))}
            done={!!completed[active!]}
            toggleDone={() => setCompleted((c) => ({ ...c, [active!]: !c[active!] }))}
            editMode={editMode}
            links={links[active!]}
            onSaveLinks={(items) => setLinks((m) => ({ ...m, [active!]: items }))}
          />
        </Sheet>
      )}
    </div>
  )
}

function WeekDetail({ week, notes, onSaveNotes, done, toggleDone, editMode, links, onSaveLinks } : {
  week: Week
  notes: string
  onSaveNotes: (text: string) => void
  done: boolean
  toggleDone: () => void
  editMode: boolean
  links?: { label: string; url: string }[]
  onSaveLinks: (items: { label: string; url: string }[]) => void
}) {
  const [draft, setDraft] = useState(notes)
  const [linkDrafts, setLinkDrafts] = useState<{ label: string; url: string }[]>(
    links && links.length ? links : (week.resources || []).map((r: any) => ({ label: r.label, url: r.url || '' }))
  )

  useEffect(() => setDraft(notes), [week.id])
  useEffect(() => {
    setLinkDrafts(links && links.length ? links : (week.resources || []).map((r: any) => ({ label: r.label, url: r.url || '' })))
  }, [week.id, editMode])

  return (
    <div className="p-4 space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg font-semibold" style={{ fontFamily: brand.fonts.heading }}>{week.title}</h3>
          <p className="text-sm" style={{ color: brand.colors.primary }}>{week.theme}</p>
        </div>
        <button onClick={toggleDone} className={`shrink-0 rounded-full border px-3 py-1 text-xs transition ${done ? 'bg-emerald-50 border-emerald-200 text-emerald-700' : 'bg-white border-black/10 text-black/70 hover:bg-black/5'}`}>
          {done ? 'Completed' : 'Mark complete'}
        </button>
      </div>

      <section>
        <div className="text-xs uppercase tracking-wide text-black/50 mb-1">Key outcomes</div>
        <ul className="space-y-1.5 text-sm text-black/80">
          {week.outcomes?.map((o, i) => (
            <li key={i} className="flex gap-2">
              <span className="mt-1 h-1.5 w-1.5 rounded-full" style={{ background: brand.colors.accent }} />
              <span>{o}</span>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <div className="text-xs uppercase tracking-wide text-black/50 mb-1">This week’s activity</div>
        <div className="text-sm font-medium">{week.activity}</div>
      </section>

      <section>
        <div className="text-xs uppercase tracking-wide text-black/50 mb-1">Your notes</div>
        <textarea
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Plan, reflections, obstacles, wins…"
          className="w-full min-h-[140px] rounded-xl border border-black/10 bg-white/80 px-3 py-2 text-sm outline-none focus:ring-2"
          style={{ ['--tw-ring-color' as any]: brand.colors.accent, boxShadow: 'inset 0 1px 0 rgba(0,0,0,0.03)' as any }}
        />
        <div className="mt-2 flex gap-2">
          <button onClick={() => onSaveNotes(draft)} className="rounded-xl px-3 py-2 text-sm font-medium text-white shadow-sm hover:brightness-105" style={{ background: brand.colors.primary }}>Save notes</button>
          <button onClick={() => setDraft('')} className="rounded-xl px-3 py-2 text-sm font-medium border border-black/10 bg-white hover:bg-black/5">Clear</button>
        </div>
      </section>

      {(editMode || (links && links.length) || (week.resources && week.resources.length)) ? (
        <section>
          <div className="text-xs uppercase tracking-wide text-black/50 mb-1">Resources</div>
          {!editMode ? (
            <ul className="text-sm space-y-1">
              {(links && links.length ? links : (week.resources || [])).map((r: any, i: number) => (
                <li key={i}>
                  {r.url ? (
                    <a href={r.url} target="_blank" rel="noreferrer" className="underline decoration-dotted underline-offset-4 hover:decoration-solid" style={{ color: brand.colors.primary }}>
                      {r.label}
                    </a>
                  ) : (
                    <span className="text-black/50">{r.label} (add link)</span>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <div className="space-y-2">
              {linkDrafts.map((it, i) => (
                <div key={i} className="flex gap-2 items-center">
                  <input className="w-40 rounded border border-black/10 px-2 py-1 text-sm" value={it.label} onChange={(e) => setLinkDrafts((arr) => arr.map((x, idx) => idx === i ? { ...x, label: e.target.value } : x))} placeholder="Label" />
                  <input className="flex-1 rounded border border-black/10 px-2 py-1 text-sm" value={it.url} onChange={(e) => setLinkDrafts((arr) => arr.map((x, idx) => idx === i ? { ...x, url: e.target.value } : x))} placeholder="https://..." />
                  <button onClick={() => setLinkDrafts((arr) => arr.filter((_, idx) => idx !== i))} className="rounded border border-black/10 px-2 py-1 text-xs hover:bg-black/5">Remove</button>
                </div>
              ))}
              <div className="flex gap-2">
                <button onClick={() => setLinkDrafts((arr) => [...arr, { label: 'New resource', url: '' }])} className="rounded-xl px-3 py-2 text-xs border border-black/10 bg-white hover:bg-black/5">Add resource</button>
                <button onClick={() => onSaveLinks(linkDrafts)} className="rounded-xl px-3 py-2 text-xs text-white" style={{ background: brand.colors.primary }}>Save</button>
              </div>
            </div>
          )}
        </section>
      ) : null}
    </div>
  )
}

function Sheet({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="fixed inset-0 z-40">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full sm:w-[520px] bg-white shadow-xl rounded-l-2xl overflow-auto">
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-white/90 px-4 py-3 backdrop-blur">
          <div className="font-semibold" style={{ fontFamily: brand.fonts.heading, color: brand.colors.espresso }}>Week Details</div>
          <button onClick={onClose} className="rounded-full border border-black/10 px-3 py-1 text-xs hover:bg-black/5">Close</button>
        </div>
        {children}
      </div>
    </div>
  )
}
