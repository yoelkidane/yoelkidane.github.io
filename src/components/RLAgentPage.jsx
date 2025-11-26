const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

const EXPERIMENT_LOG = [
  {
    label: 'v1 – Naive reward shaping',
    summary:
      'Dense “chase the ball” rewards only. Agent quickly learns to drive at the ball but rarely scores.',
    highlight:
      'Good at closing distance, no attempt at converting possessions into goals.',
  },
  {
    label: 'v2 – Goal-aware rewards',
    summary:
      'Introduce terminal rewards. Added velocity-ball-to-goal and hit quality bonuses. Agent starts taking more meaningful shots.',
    highlight:
      'Improvement in shot selection and clear intent of pushing ball toward the net. Understands saving the ball from own-goals.',
  },
  {
    label: 'v3 – Long-run PPO with logging',
    summary:
      'Longer training runs, tuned PPO hyperparameters understood from previous sessions.',
    highlight:
      'Learned to shoot the ball with power and accuracy. Understands boost conservation and positioning, leading to consistent wins against dev bots.',
  },
]

const LAB_OVERVIEW = [
  {
    label: 'Project Type',
    value: 'Deep RL • PPO',
  },
  {
    label: 'Environment',
    value: 'Rocket League / RLGym',
  },
  {
    label: 'Role',
    value: 'Solo dev / researcher',
  },
]

// Training setup cards data
const TRAINING_CARDS = [
  {
    title: 'Observation space',
    body: (
      <>
        Stacked{' '}
        <span className="text-cyan-300">
          car &amp; ball state vectors
        </span>{' '}
        (position, velocity, orientation).
      </>
    ),
  },
  {
    title: 'Action space',
    body: (
      <>
        Discrete{' '}
        <span className="text-emerald-300">
          throttle, steer, jump, boost
        </span>{' '}
        combinations.
      </>
    ),
  },
  {
    title: 'Algorithm',
    body: (
      <>
        <span className="text-purple-300">
          Proximal Policy Optimization (PPO)
        </span>{' '}
        with clipped objectives and GAEs.
      </>
    ),
  },
  {
    title: 'Training scale',
    body: (
      <>
        ~
        <span className="text-amber-300">
          1.13B environment steps
        </span>{' '}
        across multiple runs.
      </>
    ),
  },
]

const REWARD_BULLETS = [
  {
    highlight: (
      <span className="text-cyan-300 font-medium">
        +Δ(ball-to-goal distance)
      </span>
    ),
    text: 'for moving the ball toward the opponent’s net with intention.',
  },
  {
    highlight: (
      <span className="text-emerald-300 font-medium">
        +Touch quality bonuses
      </span>
    ),
    text: (
      <>
        that reward{' '}
        <span className="text-emerald-300">
          controlled dribbles over random hits
        </span>
        .
      </>
    ),
  },
  {
    highlight: (
      <span className="text-purple-300 font-medium">
        +Smart boost usage
      </span>
    ),
    text: 'for conserving boost until valuable moments (shots, saves, aerial recovery).',
  },
  {
    highlight: (
      <span className="text-amber-300 font-medium">
        +Terminal rewards
      </span>
    ),
    text: 'for goals, and penalties for own-goals.',
  },
]

const PROBLEM_GOAL_PARAGRAPHS = [
  <>
    This project started as a question I couldn’t shake:{' '}
    <span className="text-cyan-300 font-medium">
      “Howfar can a policy-gradient agent get in a real Rocket League
      match without any scripted behavior?”
    </span>
  </>,
  <>
    The goal was to train an agent using{' '}
    <span className="text-emerald-300 font-medium">raw game state</span>,{' '}
    <span className="text-purple-300 font-medium">reward shaping</span>,
    and <span className="text-amber-300 font-medium">PPO</span>, then
    evaluate whether it could{' '}
    <span className="text-emerald-300 font-medium">
      control the ball with intention
    </span>
    , maintain useful positioning, and{' '}
    <span className="text-cyan-300 font-medium">actually score goals</span>{' '}
    instead of just chasing the ball.
  </>,
  <>
    The challenge isn’t just learning mechanics; it’s learning to make
    decisions in a{' '}
    <span className="text-amber-300 font-medium">
      chaotic, high-velocity environment
    </span>{' '}
    where small mistakes snowball quickly.
  </>,
]

export default function RLAgentPage({ file }) {
  const {
    title = 'Autonomous RL Agent',
    tagline = 'A Rocket League-playing agent trained with PPO and RLGym.',
    stack = [],
    // links = [],
    // shots = [],
    // snippet,
  } = file

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <RLHeader title={title} tagline={tagline} stack={stack} />

      <main className="space-y-8">
        <ProblemAndGoal />
        <TrainingSetup />
        <RewardDesign />
        <EvaluationAndInsights />
        <ExperimentLogSection />
        <CreditSection />
      </main>
    </div>
  )
}

/* Subcomponents */

function RLHeader({ title, tagline, stack }) {
  return (
    <header className="md:flex md:items-start md:justify-between md:gap-6 space-y-4 md:space-y-0">
      {/* Left: title / tagline / badges */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl font-semibold text-neutral-50">
            {title}
          </h1>
        </div>

        {tagline && (
          <p className="text-[15px] text-neutral-200">{tagline}</p>
        )}

        {/* colorful stack badges under title */}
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

function ProblemAndGoal() {
  return (
    <section className="space-y-3">
      <SectionHeading>Problem &amp; Goal</SectionHeading>

      {PROBLEM_GOAL_PARAGRAPHS.map((node, i) => (
        <p
          key={i}
          className="text-[15px] leading-relaxed text-neutral-200"
        >
          {node}
        </p>
      ))}
    </section>
  )
}

function TrainingSetup() {
  return (
    <section className="space-y-4">
      <div className="space-y-3">
        <SectionHeading>Training Setup</SectionHeading>

        <p className="text-[15px] leading-relaxed text-neutral-200">
          The agent is trained in{' '}
          <span className="text-cyan-300 font-medium">RLGym</span>, a
          Rocket League environment built on top of{' '}
          <span className="text-emerald-300 font-medium">
            Gym-compatible interfaces
          </span>
          , using{' '}
          <span className="text-purple-300 font-medium">
            Proximal Policy Optimization (PPO)
          </span>{' '}
          for stability.
        </p>

        <dl className="grid gap-2 text-[15px] text-neutral-200 sm:grid-cols-2">
          {TRAINING_CARDS.map((card) => (
            <div
              key={card.title}
              className="rounded-md border border-white/10 bg-black/30 px-2 py-1.5"
            >
              <dt className="text-[12px] uppercase tracking-wide text-neutral-400">
                {card.title}
              </dt>
              <dd className="mt-0.5">{card.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

function RewardDesign() {
  return (
    <section className="space-y-3">
      <SectionHeading>Reward Design</SectionHeading>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        Rocket League is full of chaotic physics, so the reward function
        needed to teach the agent{' '}
        <span className="text-emerald-300 font-medium">
          how to control the ball
        </span>{' '}
        while still pushing it to{' '}
        <span className="text-purple-300 font-medium">
          actually try to score
        </span>{' '}
        instead of dribbling in circles. The final reward blend mixes{' '}
        <span className="text-emerald-300 font-medium">
          dense control signals
        </span>{' '}
        with{' '}
        <span className="text-amber-300 font-medium">
          sparse success metrics
        </span>
        :
      </p>

      <ul className="space-y-1.5 text-[15px] text-neutral-200">
        {REWARD_BULLETS.map((item, i) => (
          <li key={i} className="flex gap-2">
            <span className="mt-[3px] text-[10px] text-cyan-300">
              ▸
            </span>
            <span>
              {item.highlight}{' '}
              {typeof item.text === 'string' ? item.text : item.text}
            </span>
          </li>
        ))}
      </ul>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        The goal wasn’t to script a strategy, but to give the agent just enough{' '}
        <span className="text-emerald-300 font-medium">structure</span>{' '}
        to discover real mechanics on its own. With this shaping, it began to learn
        techniques real players use, enabling{' '}
        <span className="text-cyan-300 font-medium">efficient movement</span>,{' '}
        <span className="text-purple-300 font-medium">better striking power</span>, and{' '}
        <span className="text-amber-300 font-medium">more controlled ball carries</span>.
      </p>
    </section>
  )
}

function EvaluationAndInsights() {
  return (
    <section className="space-y-3">
      <SectionHeading>Evaluation &amp; Insights</SectionHeading>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        All training runs are logged to{' '}
        <span className="text-emerald-300 font-medium">
          Weights &amp; Biases
        </span>
        , tracking{' '}
        <span className="text-cyan-300 font-medium">
          episode returns, reward components, and action entropy
        </span>
        .
      </p>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        Early experiments showed a very typical RL progression: first the
        agent simply chases the ball, then it starts discovering{' '}
        <span className="text-amber-300 font-medium">
          controlled touches
        </span>
        ,{' '}
        <span className="text-purple-300 font-medium">
          dribble approaches
        </span>
        , and eventually (with enough training){' '}
        <span className="text-emerald-300 font-medium">
          proper shooting power
        </span>{' '}
        and less wasted boost.
      </p>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        With this setup, the agent began consistently beating the{' '}
        <span className="text-cyan-300 font-medium">in-game developer bots</span>{' '}
        and even some{' '}
        <span className="text-purple-300 font-medium">lower-ranked human players</span>{' '}
        in full matches. Hitting this milestone confirmed that with the right{' '}
        <span className="text-emerald-300 font-medium">reward structure</span> and enough{' '}
        <span className="text-amber-300 font-medium">training time</span>, a 
        policy-gradient agent can learn to play Rocket League at a basic, functional level 
        without any scripted behavior.
      </p>

      <p className="text-[15px] leading-relaxed text-neutral-200">
        The next steps I'm working on now include{' '}
        <span className="text-cyan-300 font-medium">scaling up training</span>,{' '}
        refining the reward function even further, 
        and eventually pushing the agent toward performance capable of competing with the{' '}
        <span className="text-amber-300 font-medium">top percentage of the player base</span>.
      </p>
    </section>
  )
}

function ExperimentLogSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Experiment Log</SectionHeading>

      <p className="text-[15px] text-neutral-400">
        A condensed timeline of iterations, from early reward shaping
        experiments to longer PPO runs.
      </p>

      <ol className="relative border-l border-neutral-700/70 pl-3 space-y-4">
        {EXPERIMENT_LOG.map((exp, i) => (
          <li key={i} className="relative pl-3">
            <span className="absolute -left-[7px] mt-1 h-3 w-3 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.7)]" />
            <div className="space-y-1.5 rounded-md bg-white/[0.02] px-2 py-1.5 border border-white/5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-[15px] font-semibold text-neutral-100">
                  {exp.label}
                </div>
                <span className="text-[10px] text-neutral-500">
                  v{i + 1}
                </span>
              </div>
              <p className="text-[15px] text-neutral-200 leading-relaxed">
                {exp.summary}
              </p>
              <p className="text-[15px] text-neutral-400">
                <span className="text-emerald-300 font-medium">
                  Takeaway:
                </span>{' '}
                {exp.highlight}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}

function CreditSection() {
  return (
    <section className="space-y-2">
      <SectionHeading>Credit</SectionHeading>
      <p className="text-sm text-neutral-200">
        This project was made possible thanks to{' '}
        <span className="text-cyan-300 font-medium">RLGym</span>, an
        open-source framework for Rocket League reinforcement learning. It
        provides the environment backbone that makes experiments like this
        realistic to run.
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
