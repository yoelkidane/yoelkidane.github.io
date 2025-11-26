const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

const KEYBINDINGS = [
  {
    keys: 'Ctrl + P',
    action: 'Fuzzy-open any page in the portfolio by name.',
  },
  {
    keys: 'Ctrl + B',
    action: 'Toggle the Explorer sidebar.',
  },
  {
    keys: 'Ctrl + Q',
    action: 'Cycle between the open tabs.',
  },
]

const LAB_OVERVIEW = [
  {
    label: 'Project Type',
    value: 'Personal portfolio',
  },
  {
    label: 'Environment',
    value: 'VS Code themed workspace',
  },
  {
    label: 'Role',
    value: 'Lead developer & designer',
  },
]

export default function VSPortfolioPage({ file }) {
  const {
    title = 'VS Portfolio',
    tagline = 'A VS Code themed interactive portfolio.',
    stack = [],
    links = [],
  } = file

  const repoLink = links.find((l) =>
    /repo/i.test((l.label || '').toLowerCase())
  )
  const liveLink = links.find((l) =>
    /live|demo|site|portfolio/i.test((l.label || '').toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <VSPortfolioHeader
        title={title}
        tagline={tagline}
        stack={stack}
        repoLink={repoLink}
        liveLink={liveLink}
      />

      <ConceptAndArchitecture />
      <WhyVSCode />
      <DesignPhilosophy />
      <KeybindingCheatsheet />
    </div>
  )
}

/* Subcomponents */

function VSPortfolioHeader({ title, tagline, stack, repoLink, liveLink }) {
  return (
    <header className="md:flex md:items-start md:justify-between md:gap-6 space-y-4 md:space-y-0">
      {/* Left: title / tagline / badges / links */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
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

        {/* colorful tech badges under title */}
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

        {/* links row */}
        {(repoLink || liveLink) && (
          <div className="flex flex-wrap gap-3 text-sm mt-1">
            {liveLink && (
              <a
                href={liveLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-cyan-500/90 px-3 py-1.5 text-[11px] font-semibold text-black shadow shadow-cyan-500/40 hover:bg-cyan-400"
              >
                <i className="codicon codicon-globe text-[13px]" />
                <span>{liveLink.label || 'Open live site'}</span>
              </a>
            )}
            {repoLink && (
              <a
                href={repoLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 underline decoration-accent/40 underline-offset-4 hover:decoration-accent"
              >
                <i
                  className="codicon codicon-github text-[14px] leading-none"
                  aria-hidden="true"
                />
                <span>{repoLink.label}</span>
              </a>
            )}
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

function ConceptAndArchitecture() {
  return (
    <section className="space-y-3">
      <SectionHeading>Concept &amp; Architecture</SectionHeading>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        This portfolio is built as a{' '}
        <span className="text-cyan-300 font-medium">
          single-page VS Code shell
        </span>{' '}
        with the{' '}
        <span className="text-purple-300 font-medium">
          Activity Bar, Explorer, tabs, and editor
        </span>{' '}
        all rendered inside a single React layout. A lightweight{' '}
        <span className="text-emerald-300 font-medium">state store</span>{' '}
        manages focus, open tabs, and layout changes so navigation stays{' '}
        <span className="text-cyan-300 font-medium">instant</span>.
      </p>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        A small{' '}
        <span className="text-purple-300 font-medium">file registry</span>{' '}
        acts as the source of truth for the workspace, mapping paths to
        components and metadata. The editor uses it to determine which
        view to mount, how to label tabs, and how to generate breadcrumbs.
        This registry design keeps the SPA{' '}
        <span className="text-cyan-300 font-medium">scalable</span> and
        makes adding new sections{' '}
        <span className="text-amber-300 font-medium">simple</span>.
      </p>
    </section>
  )
}

function WhyVSCode() {
  return (
    <section className="space-y-3">
      <SectionHeading>Why a VS Code Portfolio?</SectionHeading>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        I wanted something that felt{' '}
        <span className="text-emerald-300 font-medium">
          instantly familiar
        </span>{' '}
        to other developers. Most of my time is already spent inside an
        editor, so turning the portfolio into a{' '}
        <span className="text-emerald-300 font-medium">
          VS Code style workspace
        </span>{' '}
        was a natural way to show how I think and work.
      </p>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        VS Code already solves important UX problems developers care
        about, like{' '}
        <span className="text-cyan-300 font-medium">
          discoverability
        </span>{' '}
        and{' '}
        <span className="text-cyan-300 font-medium">
          high information density
        </span>
        . Borrowing those patterns makes the portfolio quick to scan,
        easy to move through, and intuitive even on a first visit.
      </p>
    </section>
  )
}

function DesignPhilosophy() {
  return (
    <section className="space-y-3">
      <SectionHeading>Design Philosophy</SectionHeading>

      <p className="text-[15px] text-neutral-200">
        The goal wasn’t just to mimic VS Code visually, it was to recreate the feeling 
        of working inside a real editor. The tab behavior, activity bar, status bar, and 
        layout spacing all follow the same interaction patterns developers rely on daily. 
        These details make the portfolio feel familiar and intuitive without needing explanation.
      </p>
    </section>
  )
}

function KeybindingCheatsheet() {
  return (
    <section className="space-y-3">
      <SectionHeading>Keybinding Cheatsheet</SectionHeading>

      <p className="text-[15px] text-neutral-200">
        For your convenience, here are some handy keyboard shortcuts I implemented
        to navigate the portfolio like a true VS Code power user.
      </p>

      <div className="rounded-lg border border-white/10 bg-black/40 text-[11px] font-mono overflow-hidden">
        <div className="border-b border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-neutral-400">
          bindings.json
        </div>

        <div className="divide-y divide-white/5">
          {KEYBINDINGS.map((kb, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-3 py-2 gap-1"
            >
              <div className="flex flex-wrap gap-1">
                {kb.keys.split('+').map((part, j) => (
                  <kbd
                    key={j}
                    className="rounded border border-white/20 bg-white/5 px-1.5 py-[1px] text-[10px]"
                  >
                    {part.trim()}
                  </kbd>
                ))}
              </div>
              <span className="text-neutral-300">{kb.action}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function SectionHeading({ children }) {
  return (
    <h2 className="text-[17px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
      {children}
    </h2>
  )
}
