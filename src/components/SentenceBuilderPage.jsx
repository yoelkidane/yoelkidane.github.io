const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
,
]

// Panels in the JavaFX workbench
const WORKBENCH_SECTIONS = [
  {
    label: 'Import Data',
    body: 'Upload raw text files, clean them, and stream them into the database-backed corpus.',
  },
  {
    label: 'Database Viewer',
    body: 'Browse tables for words, n-grams, and frequency stats to see exactly what the model is learning.',
  },
  {
    label: 'Sentence Generator',
    body: 'Choose an algorithm, seed word, and max length; generate sentences from the n-gram model.',
  },
  {
    label: 'Autocomplete',
    body: 'Type a partial phrase and get ranked suggestions based on bigram/next-word probabilities.',
  },
  {
    label: 'Analytics',
    body: 'Visualize top tokens, n-gram distributions, and comparison across different corpora.',
  },
  {
    label: 'Settings',
    body: 'Configure database connection, and tweak algorithm parameters for generation and autocomplete.',
  },
]

// Pipeline steps: raw text -> tokens -> n-grams -> features
const PIPELINE_STEPS = [
  {
    title: 'Ingest',
    body: 'Raw .txt files are imported from disk through the Import pane and stored in the database.',
  },
  {
    title: 'Tokenize',
    body: 'A tokenizer splits text into lowercase word tokens, stripping punctuation and normalizing whitespace.',
  },
  {
    title: 'Build n-grams',
    body: 'Background jobs compute bigrams (and other n-grams) and persist counts plus transition probabilities.',
  },
  {
    title: 'Generate & suggest',
    body: 'Sentence and autocomplete algorithms consume the n-gram tables to produce fluent output.',
  },
]

const LAB_OVERVIEW = [
  {
    label: 'Project Type',
    value: 'Senior capstone',
  },
  {
    label: 'Team',
    value: '6-person group',
  },
  {
    label: 'Role',
    value: 'Algorithm + Backend Engineer',
  },
]

export default function SentenceBuilderPage({ file }) {
  const {
    title = 'Sentence Builder',
    tagline = 'A JavaFX workbench for corpus-backed sentence generation and autocomplete.',
    stack = [],
    links = [],
  } = file

  const repoLink = links.find((l) =>
    /repo/i.test((l.label || '').toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <SentenceBuilderHeader
        title={title}
        tagline={tagline}
        stack={stack}
        repoLink={repoLink}
      />

      <WhatWeBuilt />
      <WorkbenchLayout />
      <LanguagePipeline />
      <AlgorithmsSection />
      <DatabaseAndSchemaSection />
    </div>
  )
}

/* Subcomponents */

function SentenceBuilderHeader({ title, tagline, stack, repoLink }) {
  return (
    <header className="md:flex md:items-start md:justify-between md:gap-6 space-y-4 md:space-y-0">
      {/* Left: title / tagline / stack / links */}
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
          <p className="text-[15px] text-neutral-200 max-w-xl">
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
      </div>

      {/* project overview box */}
      <div className="mt-2 md:mt-0 rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-neutral-200 w-full max-w-[320px] md:self-start">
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

function WhatWeBuilt() {
  return (
    <section className="space-y-3">
      <SectionHeading>What We Built</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Sentence Builder is a{' '}
        <span className="text-cyan-300 font-medium">
          JavaFX desktop workbench
        </span>{' '}
        that my team and I built as part of a{' '}
        <span className="text-purple-300 font-medium">
          six person senior capstone project
        </span>
        . It focuses on{' '}
        <span className="text-emerald-300 font-medium">
          corpus-backed sentence generation and autocomplete
        </span>
        , using a{' '}
        <span className="text-cyan-300 font-medium">MySQL database</span>{' '}
        as the source of truth for tokens, n-grams, and frequency
        statistics so experiments stay{' '}
        <span className="text-emerald-300 font-medium">
          repeatable and inspectable
        </span>
        .
      </p>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Instead of hard-coding toy examples, we designed the app around{' '}
        <span className="text-amber-300 font-medium">
          import, visualization, and algorithm panels
        </span>{' '}
        so the group could iterate on generation strategies{' '}
        <span className="text-purple-300 font-medium">
          without touching the database by hand
        </span>
        . In practice, it feels closer to a small language workbench than
        a single demo screen.
      </p>
    </section>
  )
}

function WorkbenchLayout() {
  return (
    <section className="space-y-3">
      <SectionHeading>Workbench Layout</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        The UI is organized into panes that mirror a{' '}
        <span className="text-purple-300 font-medium">
          practical text processing workflow
        </span>
        : ingest text, inspect what the model sees, generate output, and
        analyze how it behaves.
      </p>

      <div className="grid gap-3 md:grid-cols-3 text-[13px] text-neutral-200">
        {WORKBENCH_SECTIONS.map((item, i) => (
          <div
            key={i}
            className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5"
          >
            <div className="text-[14px] font-semibold uppercase tracking-wide text-neutral-200">
              {item.label}
            </div>
            <p className="text-[13px] text-neutral-200 leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function LanguagePipeline() {
  return (
    <section className="space-y-3">
      <SectionHeading>Language Pipeline</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        Under the hood, Sentence Builder pushes every corpus through a
        small but explicit{' '}
        <span className="text-cyan-300 font-medium">
          text processing pipeline
        </span>
        . Each stage is visible in the UI so you can connect the text you
        import to the sentences you generate.
      </p>

      <div className="flex flex-col gap-3 md:flex-row md:gap-4">
        {PIPELINE_STEPS.map((step, i) => (
          <div
            key={i}
            className="flex-1 rounded-lg border border-white/10 bg-black/30 p-3 text-neutral-200 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/80 text-[10px] font-semibold text-black shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                {i + 1}
              </span>
              <span className="text-[14px] font-semibold uppercase tracking-wide text-neutral-200">
                {step.title}
              </span>
            </div>
            <p className="text-[13px] text-neutral-200 leading-relaxed">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function AlgorithmsSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Algorithms</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Algorithms are plugged in via small interfaces so you can swap
        strategies without rewriting the UI or data access layer. That
        made it easy for the team to start with a simple bigram baseline
        and leave room for more experimental generators later.
      </p>

      <div className="grid gap-3 md:grid-cols-2 text-neutral-200">
        <div className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5">
          <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
            Sentence generation
          </div>
          <p className="text-[14px] text-neutral-200 leading-relaxed">
            The app exposes a{' '}
            <span className="text-purple-300 font-medium">
              <code>SentenceAlgorithm</code>
            </span>{' '}
            interface so implementations like{' '}
            <span className="text-emerald-300 font-medium">
              greedy bigram search
            </span>{' '}
            or{' '}
            <span className="text-emerald-300 font-medium">
              probability based sampling
            </span>{' '}
            can be swapped in behind the same UI controls.
          </p>
        </div>

        <div className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5">
          <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
            Autocomplete
          </div>
          <p className="text-[14px] text-neutral-200 leading-relaxed">
            The{' '}
            <span className="text-purple-300 font-medium">
              <code>AutocompleteAlgorithm</code>
            </span>{' '}
            interface powers next word suggestions given a context token.
            <span>
              {' '}
              Ranking logic surfaces{' '}
              <span className="text-emerald-300 font-medium">
                top-k suggestions
              </span>{' '}
              for display in the UI dropdown.
            </span>
          </p>
        </div>
      </div>
    </section>
  )
}

function DatabaseAndSchemaSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Database &amp; Schema</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        All text is persisted in a{' '}
        <span className="text-cyan-300 font-medium">MySQL database</span>{' '}
        so you can inspect or reuse the corpus from other tools. Tables
        cover{' '}
        <span className="text-emerald-300 font-medium">
          words, n-grams, and import metadata
        </span>
        , making it easier to debug what the model has actually seen.
      </p>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        A small{' '}
        <span className="text-purple-300 font-medium">
          <code>Database</code> utility
        </span>{' '}
        encapsulates JDBC connection details, and schema creation lives in
        a dedicated SQL file so the app can bootstrap a fresh environment
        without manual setup.
      </p>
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
