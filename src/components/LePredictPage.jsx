import CodeBlock from './CodeBlock'
import Shot from './Shot'

const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

// What LePredict is trying to forecast
const PREDICTION_TARGETS = [
  {
    label: 'Team outcomes',
    body: 'Season and game level win or loss tendencies, based on roster context, schedule strength, and recent form.',
  },
  {
    label: 'Box score stats',
    body: 'Per game points, rebounds, assists and other core stats for players and teams.',
  },
  {
    label: 'Efficiency metrics',
    body: 'Percentages like field goal, three point, and free throw rates that capture shooting quality.',
  },
  {
    label: 'Advanced indicators',
    body: 'Composite metrics and custom features that roll multiple stats into a single signal.',
  },
]

// How data flows through the system
const SIGNAL_STACK = [
  {
    title: 'Data layer',
    body: 'Historical NBA data aggregated from public sources, then cleaned into consistent tables for teams, players, and games.',
  },
  {
    title: 'Feature layer',
    body: 'Engineered variables such as rolling averages, usage indicators, opponent adjusted stats, and schedule context.',
  },
  {
    title: 'Model layer',
    body: 'scikit learn models like regression and tree based methods compared with simple baselines through validation splits.',
  },
  {
    title: 'Delivery layer',
    body: 'Predictions surfaced through a web UI and lightweight bots so they are easy to use on game day.',
  },
]

const OVERVIEW = [
  { label: 'Project type', value: 'Collaborative' },
  { label: 'Domain', value: 'NBA stats and outcomes' },
  { label: 'Status', value: 'Work in Progress' },
]

export default function LePredictPage({ file }) {
  const {
    title = 'LePredict',
    tagline = 'Machine learning experiments for NBA stat and outcome prediction.',
    stack = [],
    links = [],
    shots = [],
    snippet,
  } = file

  const repoLink = links.find((l) =>
    /repo/i.test((l.label || '').toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <LePredictHeader
        title={title}
        tagline={tagline}
        stack={stack}
        repoLink={repoLink}
      />

      <WhatIsItSection />

      <PredictionTargetsSection />

      <InterfacesSection />

      <WipNoteSection />

      {shots && shots.length > 0 && (
        <ScreensSection shots={shots} />
      )}

      {snippet && (
        <ModelingSnippetSection snippet={snippet} />
      )}
    </div>
  )
}

/* Subcomponents */

function LePredictHeader({ title, tagline, stack, repoLink }) {
  return (
    <header className="md:flex md:items-start md:justify-between md:gap-6 space-y-4 md:space-y-0">
      {/* Left side: title, tagline, meta, stack */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="text-3xl font-semibold text-neutral-50">
            {title}
          </h1>
        </div>

        {tagline && (
          <p className="text-[15px] text-neutral-200">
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

      {/* small overview box */}
      <div className="mt-2 md:mt-0 w-full max-w-[320px] md:justify-self-end rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-neutral-200">
        <h3 className="text-[13px] uppercase tracking-wide text-neutral-400 mb-1">
          Project Overview
        </h3>
        <div className="space-y-1.5">
          {OVERVIEW.map((item) => (
            <div
              key={item.label}
              className="flex items-center justify-between gap-2"
            >
              <span className="text-[12px] text-neutral-400">
                {item.label}
              </span>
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

function WhatIsItSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>What is it?</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        LePredict is an{' '}
        <span className="text-cyan-300 font-medium">
          NBA focused prediction sandbox
        </span>{' '}
        that I am building with a friend. The goal is to see how far classic{' '}
        <span className="text-emerald-300 font-medium">
          machine learning models
        </span>{' '}
        can go for basketball questions before reaching for heavier deep learning stacks.
      </p>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        The system combines{' '}
        <span className="text-purple-300 font-medium">
          historical box score data, engineered features, and simple ensembles
        </span>{' '}
        to estimate things like team performance, player stat lines, and efficiency metrics. On
        top of that, lightweight interfaces make it easy to pull predictions while talking about
        games instead of digging through a notebook.
      </p>
      <p className="text-[13px] leading-relaxed text-neutral-400 italic">
        Current status: data and features are in active iteration, and the modeling layer
        is being tuned alongside the first interfaces.
      </p>
    </section>
  )
}

function PredictionTargetsSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>What LePredict tries to forecast</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        The project is less about a single headline accuracy number and more about a flexible
        surface for different basketball questions.
      </p>

      <div className="grid gap-3 md:grid-cols-2">
        {PREDICTION_TARGETS.map((item, i) => (
          <div
            key={i}
            className="space-y-1.5 rounded-lg border border-white/10 bg-black/30 p-3"
          >
            <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
              {item.label}
            </div>
            <p className="text-[13px] text-neutral-300 leading-relaxed">
              {item.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function InterfacesSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Interfaces</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Predictions are not meant to live only in notebooks. The long term plan is to put them
        where basketball conversations already happen.
      </p>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/30 p-3">
          <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
            Web app
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            A small interface to browse upcoming games, see predicted stats, and compare teams
            side by side.
          </p>
        </div>
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/30 p-3">
          <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
            Discord bot
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            Commands like <span className="text-cyan-300">/game-lp</span> or{' '}
            <span className="text-cyan-300">/player-prop</span> that reply with model output
            directly in a server.
          </p>
        </div>
        <div className="space-y-1.5 rounded-lg border border-white/10 bg-black/30 p-3">
          <div className="text-[12px] font-semibold uppercase tracking-wide text-neutral-300">
            Social bot
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            Automated posts for highlighted matchups or interesting calls on busy slates so the
            system feels live instead of static.
          </p>
        </div>
      </div>
    </section>
  )
}

function WipNoteSection() {
  return (
    <section className="space-y-2">
      <p className="text-[13px] text-neutral-500 italic">
        This is still early. Most of the work so far has gone into data cleanup, feature ideas,
        and getting a few baseline models to behave before layering on more complexity.
      </p>
    </section>
  )
}

function ScreensSection({ shots }) {
  return (
    <section className="space-y-2">
      <SmallHeading>Screens</SmallHeading>
      <p className="text-[13px] text-neutral-400">
        Early views for LePredict once the interface is further along.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        {shots.map((s, i) => (
          <Shot key={i} src={s.src} caption={s.caption} />
        ))}
      </div>
    </section>
  )
}

function ModelingSnippetSection({ snippet }) {
  return (
    <section className="space-y-2">
      <SmallHeading>Modeling stub</SmallHeading>
      <p className="text-[13px] text-neutral-400">
        A small example of the type of scikit learn pipeline used for training and evaluation
        on the NBA dataset.
      </p>
      <CodeBlock
        lang={snippet.lang || 'python'}
        code={snippet.code || ''}
        filename={snippet.filename || 'train_model.py'}
        highlight={snippet.highlight || []}
      />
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

function SmallHeading({ children }) {
  return (
    <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
      {children}
    </h2>
  )
}
