const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

const OVERVIEW = [
  { label: 'Project Type', value: 'A new challenge!' },
  { label: 'Focus', value: 'RL for battles' },
  { label: 'Status', value: 'Work in Progress' },
]

export default function FrontierBrainPage({ file }) {
  const {
    title = 'Frontier Brain',
    tagline = 'Training a reinforcement learning agent to play full Pokémon battles, not just suggest moves.',
    stack = [],
  } = file

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <PokeHeader title={title} tagline={tagline} stack={stack} />
      <WhatImBuildingSection />
      <AgentDesignSection />
      <RoadmapSection />
      <FooterNoteSection />
    </div>
  )
}

/* Subcomponents */

function PokeHeader({ title, tagline, stack }) {
  return (
    <header className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      {/* Left side: title, tagline, stack */}
      <div className="space-y-3">
        <h1 className="text-3xl font-semibold text-neutral-50">
          {title}
        </h1>

        {tagline && (
          <p className="text-[15px] text-neutral-200">
            {tagline}
          </p>
        )}

        {/* colorful stack badges */}
        {stack.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {stack.map((tech, i) => {
              const color = badgeColorClasses[i % badgeColorClasses.length]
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

      {/* overview box */}
      <div className="mt-2 md:mt-0 w-full max-w-[320px] md:justify-self-end rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-neutral-200">
        <h2 className="text-[13px] uppercase tracking-wide text-neutral-400 mb-1">
          Project Overview
        </h2>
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

function WhatImBuildingSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>What I am building</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Frontier Brain started as a small idea for a battle assistant, but the goal now is more
        ambitious. I want a{' '}
        <span className="font-medium text-emerald-300">
          full reinforcement learning agent that can play Pokémon battles end to end
        </span>{' '}
        instead of just suggesting moves to a human.
      </p>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        The agent takes in the current battle state, chooses actions like moves or switches, and
        learns from the result of the match. Over time, it should learn patterns like{' '}
        <span className="font-medium text-cyan-300">
          when to pivot, when to sack, and when to commit to a win condition
        </span>
        , all from self play and curated scenarios.
      </p>
      <p className="text-[13px] leading-relaxed text-neutral-400 italic">
        The project is still early. Right now I am focused on getting the environment and state
        representation right before chasing big performance numbers.
      </p>
    </section>
  )
}

function AgentDesignSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Agent design</SectionHeading>

      <div className="space-y-2 text-[15px] leading-relaxed text-neutral-200">
        <p>
          Under the hood, the project revolves around three pieces:{' '}
          <span className="font-medium text-emerald-300">how the state is encoded</span>,{' '}
          <span className="font-medium text-emerald-300">what actions the agent can take</span>,
          and{' '}
          <span className="font-medium text-emerald-300">
            how reward is defined over an entire battle
          </span>
          .
        </p>
      </div>

      <ul className="space-y-2 text-[15px] text-neutral-200">
        <li className="flex gap-2">
          <span className="mt-[6px] text-[10px] text-cyan-300">●</span>
          <div>
            <span className="font-medium text-cyan-300">State.</span>{' '}
            Encode the active Pokémon on each side, remaining team members, hazards, items, and
            key status information in a compact numeric format the agent can train on.
          </div>
        </li>

        <li className="flex gap-2">
          <span className="mt-[6px] text-[10px] text-cyan-300">●</span>
          <div>
            <span className="font-medium text-cyan-300">Actions.</span>{' '}
            Model the action space as moves, switches, and sometimes intentional sacks, while
            keeping the interface simple enough for an early agent to learn from without getting
            lost in combinatorics.
          </div>
        </li>

        <li className="flex gap-2">
          <span className="mt-[6px] text-[10px] text-cyan-300">●</span>
          <div>
            <span className="font-medium text-cyan-300">Reward.</span>{' '}
            Combine a clear match level signal, like win or loss, with softer rewards for
            meaningful progress such as preserving HP, taking favorable trades, and avoiding
            obviously losing sequences.
          </div>
        </li>
      </ul>
    </section>
  )
}

function RoadmapSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Roadmap</SectionHeading>
      <p className="text-[13px] text-neutral-400">
        A small snapshot of what is in place already and what I want to hit for the first real
        version.
      </p>

      <div className="space-y-3 text-[13px] text-neutral-200">
        <div>
          <div className="mb-1 flex justify-between">
            <span>Battle environment and state encoder</span>
            <span className="font-medium text-emerald-300">Completed</span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div className="h-full w-full bg-emerald-400" />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span>First training loop and simple reward shaping</span>
            <span className="font-medium text-cyan-300">In progress</span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div className="h-full w-[45%] bg-cyan-400" />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span>Baselines and stronger opponents</span>
            <span className="font-medium text-amber-300">Planned</span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div className="h-full w-[15%] bg-amber-400" />
          </div>
        </div>

        <div>
          <div className="mb-1 flex justify-between">
            <span>Replay viewer and analysis tools</span>
            <span className="font-medium text-purple-300">Planned</span>
          </div>
          <div className="h-1.5 rounded-full bg-neutral-800 overflow-hidden">
            <div className="h-full w-[5%] bg-purple-400" />
          </div>
        </div>
      </div>
    </section>
  )
}

function FooterNoteSection() {
  return (
    <section className="space-y-2">
      <p className="text-[13px] text-neutral-500 italic">
        Once the agent is stable enough to beat simple baselines, I plan to log full battles,
        visualize decision points, and compare its choices to how I would have played the same
        positions.
      </p>
    </section>
  )
}

function SectionHeading({ children }) {
  return (
    <h2 className="text-[17px] font-semibold uppercase tracking-[0.12em] text-neutral-400">
      {children}
    </h2>
  )
}
