import { useEffect, useMemo, useState } from 'react'
import { GitHubCalendar } from 'react-github-calendar'

function relTime(iso) {
  const d = new Date(iso)
  const secs = Math.floor((Date.now() - d.getTime()) / 1000)
  const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
  const pairs = [
    ['year', 31536000],
    ['month', 2592000],
    ['day', 86400],
    ['hour', 3600],
    ['minute', 60],
  ]
  for (const [unit, sec] of pairs) {
    const v = Math.floor(secs / sec)
    if (Math.abs(v) >= 1) return rtf.format(-v, unit)
  }
  return 'just now'
}

const EVENT_TYPES = [
  'PushEvent',
  'PullRequestEvent',
  'ReleaseEvent',
  'IssuesEvent',
  'CreateEvent',
]

export default function GithubPanel({ username }) {
  const [user, setUser] = useState(null)
  const [repos, setRepos] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [err, setErr] = useState(null)

  useEffect(() => {
    let alive = true

    ;(async () => {
      try {
        setLoading(true)

        const [uRes, rRes, eRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(
            `https://api.github.com/users/${username}/repos?sort=updated&per_page=12`
          ),
          fetch(
            `https://api.github.com/users/${username}/events/public?per_page=100`
          ),
        ])

        if (!uRes.ok) throw new Error('GitHub profile not found')

        const u = await uRes.json()
        const r = await rRes.json()
        const e = await eRes.json()

        if (!alive) return

        setUser(u)
        setRepos(Array.isArray(r) ? r : [])
        setEvents(Array.isArray(e) ? e : [])
        setErr(null)
      } catch (e) {
        if (!alive) return
        setErr(e.message || 'Failed to load GitHub')
      } finally {
        if (alive) setLoading(false)
      }
    })()

    return () => {
      alive = false
    }
  }, [username])

  const niceEvents = useMemo(
    () =>
      events
        .filter((ev) => EVENT_TYPES.includes(ev.type))
        .slice(0, 8)
        .map((ev) => {
          const repo = ev.repo?.name ?? ''

          switch (ev.type) {
            case 'PushEvent':
              return {
                t: 'Pushed commits',
                repo,
                when: ev.created_at,
                desc: `${ev.payload?.size ?? 1} commit(s)`,
              }
            case 'PullRequestEvent': {
              const merged =
                ev.payload?.action === 'closed' &&
                ev.payload?.pull_request?.merged
              return {
                t: merged ? 'Merged PR' : 'Pull request',
                repo,
                when: ev.created_at,
                desc: `#${ev.payload?.number}`,
              }
            }
            case 'ReleaseEvent':
              return {
                t: 'Release',
                repo,
                when: ev.created_at,
                desc: ev.payload?.release?.tag_name ?? '',
              }
            case 'IssuesEvent':
              return {
                t: `Issue ${ev.payload?.action}`,
                repo,
                when: ev.created_at,
                desc: `#${ev.payload?.issue?.number}`,
              }
            case 'CreateEvent':
              return {
                t: `Created ${ev.payload?.ref_type}`,
                repo,
                when: ev.created_at,
                desc: ev.payload?.ref ?? '',
              }
            default:
              return null
          }
        })
        .filter(Boolean),
    [events]
  )

  return (
    <div className="text-[13px]">
      <GithubHeader user={user} loading={loading} err={err} />

      {err && !loading && (
        <div className="p-5 text-red-400 text-sm">Error: {err}</div>
      )}
      {loading && (
        <div className="p-5 opacity-80 text-sm">
          Loading GitHub data…
        </div>
      )}

      {!loading && user && (
        <GithubBody
          username={username}
          repos={repos}
          niceEvents={niceEvents}
        />
      )}
    </div>
  )
}

/* Subcomponents */

function GithubHeader({ user, loading, err }) {
  return (
    <div className="border-b border-[var(--vsc-border,#2a2a2a)] bg-black/40">
      <div className="px-6 py-4 flex items-center gap-4">
        {user ? (
          <>
            <img
              src={user.avatar_url}
              alt={user.login}
              className="w-14 h-14 rounded-md border border-white/10 shadow-sm"
            />
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-baseline gap-2">
                <div className="text-xl md:text-3xl font-semibold truncate text-neutral-50">
                  {user.name || user.login}
                </div>
                <div className="text-[15px] text-neutral-400 truncate">
                  @{user.login}
                </div>
              </div>
              <div className="mt-2 flex flex-wrap gap-2 text-[12px] text-neutral-400">
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2 py-[2px]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  {user.public_repos} public repos
                </span>
              </div>
            </div>
            <a
              className="inline-flex items-center gap-2 rounded-full border border-cyan-400/70 bg-cyan-500/15 px-4 py-2 text-[12px] font-semibold text-cyan-100 hover:bg-cyan-500/25 hover:border-cyan-300 transition-colors"
              href={user.html_url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="codicon codicon-mark-github text-[16px]" />
              <span>View profile</span>
            </a>
          </>
        ) : (
          <div className="flex-1">
            <div className="font-semibold text-lg">GitHub</div>
            <div className="opacity-70 text-xs">
              {loading
                ? 'Loading…'
                : err
                ? 'Couldn’t load profile'
                : ''}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function GithubBody({ username, repos, niceEvents }) {
  return (
    <div className="p-5 grid gap-5">
      {/* 2-COLUMN LAYOUT: repos + timeline */}
      <div className="grid gap-5 md:grid-cols-2">
        <ReposSection repos={repos} />
        {niceEvents.length > 0 && (
          <ActivitySection niceEvents={niceEvents} />
        )}
      </div>

      <ContributionsSection username={username} />
    </div>
  )
}

function ReposSection({ repos }) {
  return (
    <section>
      <h3 className="mb-2 text-[14px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        Recently updated repositories
      </h3>
      {repos.length === 0 && (
        <p className="text-xs text-neutral-500">
          No public repositories found.
        </p>
      )}
      <div className="space-y-3">
        {repos.slice(0, 6).map((r) => (
          <a
            key={r.id}
            className="group block rounded-lg border border-white/10 bg-black/30 px-3 py-2.5 hover:border-cyan-400/70 hover:bg-cyan-500/5 transition-colors"
            href={r.html_url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 min-w-0">
                <i className="codicon codicon-repo text-[14px] text-cyan-300" />
                <div className="font-medium truncate text-neutral-100 group-hover:text-cyan-100">
                  {r.name}
                </div>
              </div>
              <div className="shrink-0 text-[11px] text-neutral-500">
                {relTime(r.updated_at)}
              </div>
            </div>

            {r.description && (
              <p className="mt-1 text-[12px] text-neutral-300 line-clamp-2">
                {r.description}
              </p>
            )}

            <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px] text-neutral-500">
              {r.language && (
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                  {r.language}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <i className="codicon codicon-star text-[12px]" />
                {r.stargazers_count}
              </span>
              <span className="inline-flex items-center gap-1">
                <i className="codicon codicon-git-branch text-[12px]" />
                {r.forks_count}
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}

function ActivitySection({ niceEvents }) {
  return (
    <section>
      <h3 className="mb-3 text-[14px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        Activity timeline
      </h3>
      <ol className="relative border-l border-neutral-700/80 pl-3 space-y-3">
        {niceEvents.map((e, i) => (
          <li key={i} className="relative pl-3">
            <span className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.9)]" />
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-medium text-neutral-100">
                {e.t}
              </div>
              <div className="text-[11px] text-neutral-500">
                {relTime(e.when)}
              </div>
            </div>
            <div className="mt-0.5 text-[11px] text-neutral-400">
              {e.repo}
              {e.desc ? ` · ${e.desc}` : ''}
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function ContributionsSection({ username }) {
  return (
    <section className="mt-1">
      <h3 className="mb-2 text-[14px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        Contributions
      </h3>

      <div className="flex flex-col items-center gap-3">
        <div className="rounded-lg border border-white/10 bg-black/30 px-4 py-3 inline-block">
          <GitHubCalendar
            username={username}
            hideColorLegend={false}
            hideMonthLabels
            colorScheme="dark"
            className="mx-auto"
          />
        </div>

        <div className="text-xs text-neutral-400 text-center" />
      </div>
    </section>
  )
}
