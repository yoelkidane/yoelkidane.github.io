import Shot from './Shot'

const LAB_OVERVIEW = [
  {
    label: 'Project Type',
    value: 'Browser game',
  },
  {
    label: 'Inspiration',
    value: '6 degrees of separation',
  },
  {
    label: 'Role',
    value: 'Lead Full-stack developer',
  },
]

const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

export default function WikiLinkPage({ file }) {
  const {
    title = 'Wiki-Link',
    tagline = 'A fast-paced Wikipedia navigation game.',
    stack = [],
    links = [],
    meta = [],
    shots = [],
    snippet,
    state = {},
  } = file

  const repoLink = links.find((l) =>
    /repo/i.test((l.label || '').toLowerCase())
  )

  const playLink =
    links.find((l) => /play|demo/i.test((l.label || '').toLowerCase())) ||
    null

  const secondaryLinks = (playLink ? links.filter((l) => l !== playLink) : links)
    .filter((l) => !(l.label && /repo/i.test(l.label)))

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <WikiLinkHeader
        title={title}
        tagline={tagline}
        stack={stack}
        repoLink={repoLink}
        secondaryLinks={secondaryLinks}
      />

      <OverviewAndSnapshot
        playLink={playLink}
        meta={meta}
        state={state}
      />

      <GameplayAndImplementation />

      {shots && shots.length > 0 && (
        <ScreenshotsSection shots={shots} />
      )}

      <RulesSection />
    </div>
  )
}

/* Subcomponents */

function WikiLinkHeader({
  title,
  tagline,
  stack,
  repoLink,
  secondaryLinks,
}) {
  return (
    <header className="space-y-4 md:space-y-0 md:grid md:grid-cols-[minmax(0,2.1fr)_minmax(0,1.1fr)] md:items-start md:gap-6">
      {/* Left side: title, tagline, stack, secondary links */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-semibold text-neutral-50">
            {title}
          </h1>

          {repoLink && (
            <a
              href={repoLink.href}
              target="_blank"
              rel="noreferrer"
              className="text-neutral-400 hover:text-neutral-200 transition-colors"
              aria-label="GitHub Repository"
            >
              <i className="codicon codicon-github text-[18px]" />
            </a>
          )}
        </div>

        {tagline && (
          <p className="text-[15px] text-neutral-200 max-w-md">
            {tagline}
          </p>
        )}

        {/* colorful stack badges */}
        {stack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {stack.map((tech, i) => {
              const color =
                badgeColorClasses[i % badgeColorClasses.length]
              return (
                <span
                  key={i}
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium tracking-tight ${color}`}
                >
                  {tech}
                </span>
              )
            })}
          </div>
        )}

        {secondaryLinks.length > 0 && (
          <div className="flex flex-wrap gap-3 text-sm">
            {secondaryLinks.map(({ href, label, icon }, i) => (
              <a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                {icon && (
                  <i
                    className={`${icon} text-[14px] leading-none`}
                    aria-hidden="true"
                  />
                )}
                <span>{label}</span>
              </a>
            ))}
          </div>
        )}
      </div>

      {/* right: project overview box */}
      <div className="mt-2 md:mt-0 w-full max-w-[320px] md:justify-self-end rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-neutral-200">
        <h3 className="text-[13px] uppercase tracking-wide text-neutral-400 mb-1">
          Project Overview
        </h3>

        <div className="space-y-1.5">
          {LAB_OVERVIEW.map((item, i) => (
            <div
              key={i}
              className="text-[12px] flex items-center justify-between gap-2"
            >
              <span className="text-neutral-400">{item.label}</span>
              <span className="text-[12px] font-medium text-cyan-200 text-right">
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  )
}

function OverviewAndSnapshot({ playLink, meta, state }) {
  return (
    <section className="grid gap-8 md:grid-cols-[minmax(0,2.1fr)_minmax(0,1.1fr)] items-start">
      {/* Left column: overview only */}
      <div className="space-y-8 pr-1">
        <div className="space-y-3">
          <SectionHeading>Overview</SectionHeading>

          <p className="text-[15px] leading-relaxed text-neutral-200">
            Wiki-Link started as a game between my friends and me, where we would race
            across Wikipedia&apos;s articles to see who could jump between two{' '}
            <span className="text-cyan-300 font-medium">random articles</span> the
            fastest. After enough{' '}
            <span className="text-amber-300 font-medium">questionable routes</span> and{' '}
            <span className="text-purple-300 font-medium">heated debates</span>, I
            decided to turn the idea into an actual game with{' '}
            <span className="text-emerald-300 font-medium">structure</span>,{' '}
            <span className="text-emerald-300 font-medium">rules</span>, and{' '}
            <span className="text-cyan-300 font-medium">sharable game-states</span>.
          </p>

          <p className="text-[15px] leading-relaxed text-neutral-200">
            The result is Wiki-Link, a browser-based game that challenges
            players to navigate from a{' '}
            <span className="text-cyan-300 font-medium">
              random starting Wikipedia article
            </span>{' '}
            to a{' '}
            <span className="text-cyan-300 font-medium">
              random target article
            </span>{' '}
            using only in-page links. No search bar or shortcuts, just pure
            clicking and intuition.
          </p>

          <p className="text-[15px] leading-relaxed text-neutral-200">
            Each run is{' '}
            <span className="text-emerald-300 font-medium">
              seeded so friends can share the exact same challenge
            </span>{' '}
            with each other, allowing for friendly racing competition.
          </p>

          {/* colorful highlight bullets */}
          <ul className="mt-3 grid gap-2 text-[15px] text-neutral-200 sm:grid-cols-2">
            <li className="flex items-start gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
              <span className="mt-[3px] text-[10px] text-cyan-300">
                ●
              </span>
              <span>
                <span className="text-emerald-300 font-medium">
                  Flask-backend
                </span>{' '}
                to power all article gathering and{' '}
                <span className="text-cyan-300">
                  state management
                </span>
                .
              </span>
            </li>
            <li className="flex items-start gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
              <span className="mt-[3px] text-[10px] text-cyan-300">
                ●
              </span>
              <span>
                <span className="text-amber-300 font-medium">
                  Efficient click-tracking and timing logic
                </span>{' '}
                power the{' '}
                <span className="text-emerald-300">
                  scoring system
                </span>
                .
              </span>
            </li>
            <li className="flex items-start gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
              <span className="mt-[3px] text-[10px] text-cyan-300">
                ●
              </span>
              <span>
                <span className="text-purple-300 font-medium">
                  HTML sanitization and link-whitelisting
                </span>{' '}
                keep players{' '}
                <span className="text-cyan-300">
                  safely inside valid Wikipedia articles
                </span>
                .
              </span>
            </li>
            <li className="flex items-start gap-2 rounded-md bg-white/[0.03] px-2 py-1.5">
              <span className="mt-[3px] text-[10px] text-cyan-300">
                ●
              </span>
              <span>
                <span className="text-cyan-300 font-medium">
                  SQLite database
                </span>{' '}
                for game codes to be saved for{' '}
                <span className="text-emerald-300">
                  fast, repeatable runs
                </span>{' '}
                between friends.
              </span>
            </li>
          </ul>
        </div>
      </div>

      {/* Right column: Play button + game snapshot widget */}
      <div className="w-full max-w-[320px] md:ml-auto space-y-7">
        {playLink && (
          <a
            href={playLink.href}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 text-[15px] font-semibold text-black shadow-lg shadow-cyan-500/40 bg-gradient-to-r from-cyan-400 to-emerald-400 transition-transform duration-150 hover:scale-[1.03] hover:bg-cyan-400"
          >
            <i className="codicon codicon-play text-sm" />
            <span>Play Here!</span>
          </a>
        )}

        <div className="rounded-lg border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 via-sky-500/10 to-purple-500/15 p-4 md:p-5 space-y-3 shadow-glow">
          <div className="text-[10px] uppercase tracking-[0.18em] text-cyan-200/80">
            Game Snapshot
          </div>
          <div className="rounded-md border border-white/15 bg-black/40 p-3 text-[11px] font-mono leading-relaxed space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-neutral-200">
                difficulty:{' '}
                <span className="text-cyan-300">
                  {state.difficulty || 'hard'}
                </span>
              </span>
              <span
                className={
                  state.has_won ? 'text-emerald-300' : 'text-neutral-400'
                }
              >
                {state.has_won ? 'won' : 'in progress'}
              </span>
            </div>

            <div className="text-neutral-100">
              start:{' '}
              <span className="text-cyan-300">
                "{state.start || 'LeBron James'}"
              </span>
            </div>

            <div className="text-neutral-100">
              end:{' '}
              <span className="text-purple-300">
                "{state.end || 'Software Engineering'}"
              </span>
            </div>

            <div className="text-neutral-200">
              clicks:{' '}
              <span className="text-emerald-300">
                {state.clicks ?? 5}
              </span>
            </div>

            <div className="text-neutral-200">
              elapsed:{' '}
              <span className="text-amber-300">
                {(state.elapsed ?? 51.3) + 's'}
              </span>
            </div>

            <div className="text-neutral-400">
              back_rule:{' '}
              <span className="text-neutral-200">
                {state.back_rule || 'once'}
              </span>
              {' · '}
              used:{' '}
              <span className="text-neutral-200">
                {state.back_used ?? 0}
              </span>
            </div>

            <div className="text-neutral-400">
              peek_rule:{' '}
              <span className="text-neutral-200">
                {state.peek_rule || 'on'}
              </span>
            </div>

            <div className="text-neutral-400">
              toc:{' '}
              <span className="text-neutral-200">
                {state.toc || 'on'}
              </span>
            </div>

            <div className="text-neutral-400">
              visited:{' '}
              <span className="text-neutral-200">
                {(state.visited || ['Article1', 'Article2']).length} articles
              </span>
            </div>
          </div>

          {meta.length > 0 && (
            <dl className="grid gap-2 text-[11px] text-neutral-200 sm:grid-cols-2">
              {meta.map((item, i) => (
                <div
                  key={i}
                  className="rounded-md border border-white/10 bg-black/30 px-2 py-1.5"
                >
                  <dt className="text-[10px] uppercase tracking-wide text-neutral-400">
                    {item.label}
                  </dt>
                  <dd className="mt-0.5 text-[11px] text-neutral-100">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </div>
    </section>
  )
}

function GameplayAndImplementation() {
  return (
    <section className="grid gap-8 md:grid-cols-2">
      {/* Gameplay flow */}
      <div>
        <SectionHeading extraClasses="mb-2">
          Gameplay Flow
        </SectionHeading>
        <p className="mb-3 text-[15px] text-neutral-200">
          Designed as a{' '}
          <span className="text-cyan-300 font-medium">
            fast, replayable challenge
          </span>
          : get from a random start article to a random target using only
          in-article links with your chosen ruleset.
        </p>
        <ol className="space-y-1.5 text-[15px] text-neutral-200 list-decimal list-inside">
          <li>
            Generate a new run to receive a{' '}
            <span className="text-emerald-300 font-medium">
              random start and target pair
            </span>
            .
          </li>
          <li>
            Traverse only using{' '}
            <span className="text-cyan-300 font-medium">
              links inside the article body
            </span>
            ; each click increases your path length.
          </li>
          <li>
            Reach the target article to{' '}
            <span className="text-amber-300 font-medium">
              lock in your score
            </span>{' '}
            and share a{' '}
            <span className="text-purple-300 font-medium">
              run URL with friends
            </span>
            .
          </li>
        </ol>
      </div>

      {/* Implementation details */}
      <div>
        <SectionHeading extraClasses="mb-2">
          Implementation
        </SectionHeading>
        <p className="mb-3 text-[15px] text-neutral-200">
          Under the hood, Wiki-Link builds a{' '}
          <span className="text-purple-300 font-medium">
            constrained subgraph of the Wikipedia link network
          </span>{' '}
          and exposes it through a{' '}
          <span className="text-cyan-300 font-medium">
            slim Flask API
          </span>
          .
        </p>
        <ul className="space-y-1.5 text-[15px] text-neutral-200">
          <li className="flex gap-2">
            <span className="mt-[3px] text-[10px] text-cyan-300">
              ▸
            </span>
            <span>
              <span className="text-emerald-300 font-medium">
                Flask backend
              </span>{' '}
              orchestrating calls to the{' '}
              <span className="text-cyan-300">
                Wikipedia REST API
              </span>{' '}
              and caching article metadata.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[3px] text-[10px] text-cyan-300">
              ▸
            </span>
            <span>
              <span className="text-purple-300 font-medium">
                Custom parsing layer
              </span>{' '}
              (e.g., BeautifulSoup) to{' '}
              <span className="text-emerald-300">
                sanitize HTML and extract whitelisted links
              </span>
              .
            </span>
          </li>
          <li className="flex gap-2">
            <span className="mt-[3px] text-[10px] text-cyan-300">
              ▸
            </span>
            <span>
              <span className="text-cyan-300 font-medium">
                Lightweight front-end JavaScript
              </span>{' '}
              that consumes a{' '}
              <span className="text-amber-300 font-medium">
                JSON API for fast, snappy navigation
              </span>
              .
            </span>
          </li>
        </ul>
      </div>
    </section>
  )
}

function ScreenshotsSection({ shots }) {
  return (
    <section className="space-y-2">
      <SectionHeading>Screenshots!</SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, i) => (
          <Shot key={i} src={s.src} caption={s.caption} />
        ))}
      </div>
    </section>
  )
}

function RulesSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-[17px] font-semibold text-neutral-200">
        Game Rules
      </h2>

      <p className="text-[15px] leading-relaxed text-neutral-300 max-w-1xl">
        Wiki-Link includes a set of{' '}
        <span className="text-emerald-300 font-medium">customizable rules</span> that 
        shape how{' '}
        <span className="text-cyan-300 font-medium">difficult</span> or{' '}
        <span className="text-cyan-300 font-medium">forgiving</span> your run feels.
        These came directly from how my friends and I{' '}
        <span className="text-amber-300 font-medium">argued about playing</span>{' '}
        the real Wikipedia version. Rather than hardcoding a single way to play,
        Wiki-Link lets players pick their own{' '}
        <span className="text-emerald-300 font-medium">preferred style</span> and{' '}
        <span className="text-cyan-300 font-medium">ruleset</span>.
      </p>

      <div className="rounded-lg border border-white/10 bg-white/[0.02] p-4 md:p-6">
        <div className="grid gap-6 md:grid-cols-4 text-[14px] text-neutral-200">
          {/* Column 1: Back Button */}
          <div className="space-y-2">
            <h3 className="font-semibold text-cyan-300 mb-1">
              Back Button
            </h3>
            <ul className="space-y-1">
              <li>
                <span className="text-emerald-300 font-medium">Unlimited:</span> go back anytime.
              </li>
              <li>
                <span className="text-amber-300 font-medium">Once:</span> one safety click.
              </li>
              <li>
                <span className="text-red-400 font-medium">Disabled:</span> cannot backtrack.
              </li>
            </ul>
          </div>

          {/* Column 2: Peek Button */}
          <div className="space-y-2">
            <h3 className="font-semibold text-cyan-300 mb-1">
              Peek Button
            </h3>
            <ul className="space-y-1">
              <li>
                <span className="text-emerald-300 font-medium">On:</span> view the target anytime.
              </li>
              <li>
                <span className="text-red-400 font-medium">Off:</span> no peeking allowed.
              </li>
            </ul>
          </div>

          {/* Column 3: Table of Contents */}
          <div className="space-y-2">
            <h3 className="font-semibold text-cyan-300 mb-1">
              Table of Contents
            </h3>
            <ul className="space-y-1">
              <li>
                <span className="text-emerald-300 font-medium">On:</span> show the article section list.
              </li>
              <li>
                <span className="text-red-400 font-medium">Off:</span> hide it for a cleaner challenge.
              </li>
            </ul>
          </div>

          {/* Column 4: Article Randomness */}
          <div className="space-y-2">
            <h3 className="font-semibold text-cyan-300 mb-1">
              Article Randomness
            </h3>
            <ul className="space-y-1">
              <li>
                <span className="text-emerald-300 font-medium">Easy:</span> picks from well-linked, popular pages.
              </li>
              <li>
                <span className="text-red-400 font-medium">Hard:</span> picks fully random Wikipedia articles.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ children, extraClasses = '' }) {
  return (
    <h2
      className={`text-[17px] font-semibold uppercase tracking-[0.1em] text-neutral-400 ${extraClasses}`}
    >
      {children}
    </h2>
  )
}
