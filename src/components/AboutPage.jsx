const languages = [
  'Java',
  'C++',
  'Python',
  'SQL',
  'JavaScript',
  'HTML/CSS',
  'Shell Scripting',
]

const tools = [
  'Git',
  'React',
  'Tailwind',
  'Node.js',
  'Flask',
  'Fast API',
  'AWS',
  'Pandas',
  'NumPy',
  'PyTorch',
  'MongoDB',
  'Docker',
  'Vite',
  'Agile',
  'Scrum',
  'Figma',
]

const badgeColors = {
  // LANGUAGES
  Java: 'border-orange-500/40 bg-orange-500/10 text-orange-100',
  'C++': 'border-blue-500/40 bg-blue-500/10 text-blue-100',
  Python: 'border-yellow-500/40 bg-yellow-500/10 text-yellow-100',
  SQL: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-100',
  JavaScript: 'border-yellow-400/40 bg-yellow-400/10 text-yellow-100',
  'HTML/CSS': 'border-orange-400/40 bg-orange-400/10 text-orange-100',
  'Shell Scripting':
    'border-teal-400/40 bg-teal-400/10 text-teal-100',

  // TOOLS / LIBS
  React: 'border-cyan-400/40 bg-cyan-400/10 text-cyan-100',
  Tailwind: 'border-sky-400/40 bg-sky-400/10 text-sky-100',
  'Node.js': 'border-green-500/40 bg-green-500/10 text-green-100',
  Flask: 'border-zinc-400/40 bg-zinc-400/10 text-zinc-100',
  'Fast API':
    'border-emerald-400/40 bg-emerald-400/10 text-emerald-100',
  AWS: 'border-orange-500/40 bg-orange-500/10 text-orange-100',
  Pandas: 'border-purple-400/40 bg-purple-400/10 text-purple-100',
  NumPy: 'border-indigo-400/40 bg-indigo-400/10 text-indigo-100',
  PyTorch: 'border-red-400/40 bg-red-400/10 text-red-100',
  MongoDB: 'border-green-500/40 bg-green-500/10 text-green-100',
  Docker: 'border-blue-400/40 bg-blue-400/10 text-blue-100',
  Vite: 'border-violet-400/40 bg-violet-400/10 text-violet-100',
  Git: 'border-orange-400/40 bg-orange-400/10 text-orange-100',

  // OTHER
  Agile: 'border-lime-400/40 bg-lime-400/10 text-lime-100',
  Scrum: 'border-amber-400/40 bg-amber-400/10 text-amber-100',
  Figma: 'border-fuchsia-400/40 bg-fuchsia-400/10 text-fuchsia-100',
}

export default function AboutPage({ file }) {
  const name = file?.name || 'Your Name'
  const photo = file?.photo || '/headshot.jpg'
  const roleLine =
    file?.roleLine ||
    'Computer Science @ UT Dallas • MLT • NSBE • ColorStack'

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <Hero name={name} photo={photo} roleLine={roleLine} />

      {/* Divider */}
      <div className="my-2 h-px bg-gradient-to-r from-cyan-500/60 via-purple-500/40 to-transparent" />

      <main className="space-y-8">
        <AboutSection />
        <HighlightsSection />
        <BeyondCodeSection />
      </main>
    </div>
  )
}

/* Subcomponents */

function Hero({ name, photo, roleLine }) {
  return (
    <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <div className="flex items-center gap-4">
        {/* Headshot */}
        <div className="relative h-44 w-44 flex-shrink-0">
          <img
            src={photo}
            alt={name}
            className="h-full w-full rounded-full border border-neutral-700 object-cover shadow-lg"
          />
          <span className="pointer-events-none absolute -inset-[3px] rounded-full border border-cyan-500/40 opacity-60 blur-[1px]" />
        </div>

        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            {name}
          </h1>

          {/* Short heading */}
          <p className="mt-1 max-w-xl text-[15px] text-neutral-300">
            {roleLine}
          </p>

          {/* Badges */}
          <div className="mt-3 space-y-1.5 text-[12px]">
            <div className="flex flex-wrap gap-1.5 mt-3">
              {[...languages, ...tools].map((skill) => (
                <span
                  key={skill}
                  className={`rounded-full border px-2.5 py-0.5 text-[12px] ${
                    badgeColors[skill] ||
                    'border-purple-500/40 bg-purple-500/10 text-purple-100'
                  }`}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function AboutSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-[17px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        About
      </h2>

      <p className="text-[15px] text-neutral-200">
        I&apos;m a{' '}
        <span className="text-emerald-300">software engineer</span> and{' '}
        <span className="text-blue-300">CS student</span> at the{' '}
        <span className="text-orange-300">
          University of Texas at Dallas
        </span>
        . When I&apos;m programming, I like building things that teach me new
        skills while providing{' '}
        <span className="text-emerald-300">real value</span> to the people
        around me.
      </p>

      <p className="text-[15px] text-neutral-200">
        I spend a lot of my time in{' '}
        <span className="text-cyan-300">VS Code</span>, like many engineers
        do, and I wanted this portfolio to reflect that. The result is a site
        that feels like the editor we all know. Taking on challenges like
        this and the projects in the{' '}
        <span className="text-cyan-300">Explorer</span> has helped me grow
        into a{' '}
        <span className="text-purple-300">full-stack developer</span> who&apos;s
        comfortable owning features{' '}
        <span className="text-emerald-300">from start to finish</span>.
      </p>

      <p className="text-[15px] text-neutral-200">
        I learn best through building{' '}
        <span className="text-cyan-300">tools</span>,{' '}
        <span className="text-purple-300">ML experiments</span>, and
        hands-on projects. For example, I trained{' '}
        <span className="text-emerald-300">reinforcement learning agents</span>{' '}
        to play some of my favorite games. Past that, I&apos;ve even created
        games inspired by things my friends and I used to do when we were
        bored. Projects like these help me{' '}
        <span className="text-cyan-300">explore ideas</span> and pick up new
        techniques in a way that feels natural.
      </p>

      <p className="text-[15px] text-neutral-200">
        Outside of tech, I enjoy{' '}
        <span className="text-emerald-300">sports</span>, discovering{' '}
        <span className="text-purple-300">new music</span>, and spending time
        with <span className="text-cyan-300">family and friends</span>. These
        things help me stay grounded and recharge.
      </p>

      <p className="text-[15px] text-neutral-200">
        You can view my resume and other projects in the{' '}
        <span className="text-cyan-300">Explorer</span>, check out my{' '}
        <span className="text-cyan-300">GitHub</span>, or reach out via the{' '}
        <span className="text-cyan-300">Contact</span> form. Thanks for
        visiting, and safe travels as you click around.{' '}
        <span role="img" aria-label="waving hand">
          👋
        </span>
      </p>
    </section>
  )
}

function HighlightsSection() {
  return (
    <section className="grid gap-4 md:grid-cols-3">
      {/* Education card */}
      <div className="rounded-md border border-neutral-800 bg-neutral-900/70 p-4">
        <h3 className="mb-1 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
          <span className="text-emerald-300">●</span> Education
        </h3>
        <p className="text-[17px] text-neutral-100">
          BS in Computer Science @{' '}
          <span className="text-orange-300">UT Dallas</span>
        </p>
        <p className="mt-2 text-[15px] text-neutral-300">
          Departmental GPA:{' '}
          <span className="font-medium text-emerald-300">3.91</span>
        </p>
        <p className="mt-2 text-[13.5px] text-neutral-400">
          Coursework in Data Structures and Algorithms, Operating Systems,
          Databases, Linear Algebra, Statistics, and more.
        </p>
      </div>

      {/* Experience card */}
      <div className="rounded-md border border-neutral-800 bg-neutral-900/70 p-4 flex flex-col">
        <div className="flex-grow">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            <span className="text-blue-300">●</span> Experience
          </h3>

          <ul className="mt-2 space-y-1.5 text-[17px] text-neutral-200">
            {/* Toyota */}
            <li className="space-y-0.5">
              <p>
                <span className="font-medium text-red-300">
                  Toyota Motor North America
                </span>
              </p>
              <p className="text-neutral-300 text-[15px]">
                Software Engineering Co-op
              </p>
            </li>

            <li className="text-neutral-300 text-[14px]">
              Scrum Master, built CI/CD pipelines, coordinated cloud
              migration for 20+ teams.
            </li>

            {/* Outamation */}
            <li className="mt-2 space-y-0.5">
              <p>
                <span className="font-medium text-purple-200">
                  Outamation
                </span>
              </p>
              <p className="text-neutral-300 text-[15px]">
                AI Automation Workflow Extern
              </p>
            </li>

            <li className="text-neutral-300 text-[14px]">
              Turned messy mortgage documents into actionable data using OCR
              and NLP
            </li>
          </ul>
        </div>

        <p className="mt-3 text-[11px] text-neutral-400">
          You can find a deeper breakdown of each role on the{' '}
          <span className="text-cyan-300">Work Experience</span> page.
        </p>
      </div>

      {/* Projects card */}
      <div className="rounded-md border border-neutral-800 bg-neutral-900/70 p-4 flex flex-col">
        <div className="flex-grow">
          <h3 className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-neutral-400">
            <span className="text-purple-300">●</span> Project Highlights
          </h3>

          <ul className="mt-2 space-y-4 text-[17px] text-neutral-200">
            {/* RL Agent */}
            <li className="space-y-0.5">
              <p>
                🤖{' '}
                <span className="font-medium text-emerald-300">
                  Autonomous RL Agent
                </span>
              </p>
              <p className="text-neutral-300 text-[15px]">
                A ML Agent that plays Rocket League!
              </p>
            </li>

            {/* Wiki-Link */}
            <li className="space-y-0.5">
              <p>
                🌐{' '}
                <span className="font-medium text-cyan-300">
                  Wiki-Link
                </span>
              </p>
              <p className="text-neutral-300 text-[15px]">
                A Wikipedia navigation game!
              </p>
            </li>

            {/* VS Portfolio */}
            <li className="space-y-0.5">
              <p>
                💻{' '}
                <span className="font-medium text-purple-300">
                  VS Portfolio
                </span>
              </p>
              <p className="text-neutral-300 text-[15px]">
                This VS Code themed portfolio!
              </p>
            </li>
          </ul>
        </div>

        <p className="mt-3 text-[11px] text-neutral-400">
          Each of these along with others have their own page in the{' '}
          <span className="text-cyan-300">Projects folder</span>.
        </p>
      </div>
    </section>
  )
}

function BeyondCodeSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-[17px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        Beyond Code
      </h2>

      <p className="text-[15px] text-neutral-200">
        I&apos;m part of{' '}
        <span className="text-emerald-300">
          Management Leadership for Tomorrow&apos;s Career Prep Fellowship
          (MLT)
        </span>
        , an 18-month program that has helped me grow as a leader and think
        more intentionally about how I show up in teams.
      </p>

      <p className="text-[15px] text-neutral-200">
        I&apos;m also active in my school&apos;s{' '}
        <span className="text-emerald-300">NSBE chapter</span>, which has
        given me a strong community and opportunities to support other
        students navigating tech.
      </p>

      <p className="text-[15px] text-neutral-200">
        Before UTD, I served as a mentor and organizer at{' '}
        <span className="text-emerald-300">Dallas College</span>, helping
        onboard over 125 students and creating events that built connection
        on campus.
      </p>

      <p className="text-[15px] text-neutral-200">
        Experiences like these taught me the importance of community,
        mentorship, and giving people the support I benefited from along the
        way!
      </p>
    </section>
  )
}
