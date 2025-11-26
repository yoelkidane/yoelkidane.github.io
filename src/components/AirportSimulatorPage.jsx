import CodeBlock from './CodeBlock'
import Shot from './Shot'

const badgeColorClasses = [
  'bg-cyan-500/15 text-cyan-200 border-cyan-400/50',
  'bg-emerald-500/15 text-emerald-200 border-emerald-400/50',
  'bg-purple-500/15 text-purple-200 border-purple-400/50',
  'bg-amber-500/15 text-amber-200 border-amber-400/50',
]

// Simple step data for the unique element
const REQUEST_FLOW = [
  {
    step: '1',
    title: 'Client',
    body: 'React + Vite front-end renders forms and tables for airport data.',
  },
  {
    step: '2',
    title: 'API',
    body: 'FastAPI receives JSON requests, validates payloads, and routes them to resource-specific handlers.',
  },
  {
    step: '3',
    title: 'Database',
    body: 'Handlers read and write rows in the MySQL database using parameterized SQL queries.',
  },
  {
    step: '4',
    title: 'Response',
    body: 'The API returns structured JSON, which the UI uses to update tables, filters, and status messages.',
  },
]

// High-level “ops overview” box in header
const OPS_OVERVIEW = [
  {
    label: 'Project Type',
    value: 'Passenger Service System',
  },
  {
    label: 'Team',
    value: '5-person group',
  },
  {
    label: 'Role',
    value: 'Lead full-stack developer',
  },
]

// Sample “flight operations” board
const FLIGHT_OPERATIONS = [
  {
    code: 'AA172',
    route: 'DFW → LAX',
    status: 'Boarding',
    type: 'Write',
    detail: 'Insert new departure row and gate assignment.',
  },
  {
    code: 'UA392',
    route: 'ORD → DFW',
    status: 'Landed',
    type: 'Read',
    detail: 'Query arrivals table with basic filters.',
  },
  {
    code: 'WN820',
    route: 'AUS → HOU',
    status: 'Gate Change',
    type: 'Update',
    detail: 'Update an existing row with a new gate and time.',
  },
  {
    code: 'DL451',
    route: 'ATL → SEA',
    status: 'Cancelled',
    type: 'Delete',
    detail: 'Mark a flight as cancelled or remove it from the schedule.',
  },
]

export default function AirportSimulatorPage({ file }) {
  const {
    title = 'Airport Simulator',
    tagline = 'Passenger Service System simulation showcasing full-stack CRUD operations.',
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
      <AirportHeader
        title={title}
        tagline={tagline}
        stack={stack}
        repoLink={repoLink}
      />

      <ProjectContextSection />
      <ArchitectureSection />
      <CoreFlowsSection />
      <FlightOperationsBoard />
      <RequestLifecycleSection />
      <DatabaseDesignSection shots={shots} />

      {snippet && <CodeSnippetSection snippet={snippet} />}
    </div>
  )
}

/* ---------- Subcomponents ---------- */

function AirportHeader({ title, tagline, stack, repoLink }) {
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

      {/* Right: Project Overview box */}
      <div className="mt-2 md:mt-0 rounded-md border border-white/10 bg-white/[0.02] px-3 py-2 text-[11px] text-neutral-200 w-full max-w-[320px] md:self-start">
        <h3 className="text-[13px] uppercase tracking-wide text-neutral-400 mb-1">
          Project Overview
        </h3>

        <div className="space-y-1.5">
          {OPS_OVERVIEW.map((item, i) => (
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

function ProjectContextSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Project Context</SectionHeading>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Airport Simulator is a{' '}
        <span className="text-cyan-300 font-medium">
          full-stack Passenger Service System
        </span>{' '}
        that our team built for a database-focused course. It models a
        small airport domain using a{' '}
        <span className="text-emerald-300 font-medium">
          React front-end
        </span>{' '}
        and a{' '}
        <span className="text-purple-300 font-medium">
          FastAPI backend
        </span>
        , orchestrated with{' '}
        <span className="text-cyan-300 font-medium">Docker Compose</span>{' '}
        and a MySQL database.
      </p>
      <p className="text-[15px] leading-relaxed text-neutral-200">
        Behind the UI is a{' '}
        <span className="text-emerald-300 font-medium">
          12-table relational schema
        </span>{' '}
        (airlines, flights, passengers, tickets, terminals, gates, luggage,
        and more) and{' '}
        <span className="text-amber-300 font-medium">
          almost 30 FastAPI endpoints
        </span>{' '}
        spread across resource routers like{' '}
        <span className="text-cyan-300 font-medium">
          flights, passengers, tickets, terminals, and users
        </span>
        . The goal was to keep the project small enough to manage as a
        group, but real enough that each screen drives actual CRUD against
        the schema.
      </p>
    </section>
  )
}

function ArchitectureSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Architecture</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        The project is split into a front-end and back-end, with a
        <span className="text-cyan-300 font-medium"> docker-compose</span>{' '}
        setup for local development and one-command startup.
      </p>

      <div className="grid gap-3 md:grid-cols-3 text-neutral-200">
        <div className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
            Front-end
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            React + Vite UI with Tailwind for styling. Renders forms and
            tables for airport entities and calls the API via fetch/axios
            for operations like flight search, booking, and basic edits.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
            Back-end
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            FastAPI service with separate routers for flights, passengers,
            tickets, luggage, terminals, airlines, employees, and users.
            Each router exposes focused endpoints for listing, searching,
            and mutating rows.
          </p>
        </div>
        <div className="rounded-lg border border-white/10 bg-black/30 p-3 space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
            Data &amp; Infra
          </div>
          <p className="text-[13px] text-neutral-300 leading-relaxed">
            A MySQL container plus app containers are managed through
            Docker Compose. Schema creation lives in a dedicated SQL file,
            so spinning up a fresh environment is as simple as{' '}
            <span className="text-amber-300 font-medium">
              docker compose up
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  )
}

function CoreFlowsSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Core Flows</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        The UI focuses on a few simple but representative operations over the
        airport schema, keeping the project small but realistic.
      </p>
      <ul className="space-y-1.5 text-[13px] text-neutral-200">
        <li className="flex gap-2">
          <span className="mt-[3px] text-[10px] text-cyan-300">▸</span>
          <span>
            Display lists of{' '}
            <span className="text-emerald-300 font-medium">
              airport-related records
            </span>{' '}
            (flights, tickets, passengers, terminals) in sortable and
            filterable tables.
          </span>
        </li>
        <li className="flex gap-2">
          <span className="mt-[3px] text-[10px] text-cyan-300">▸</span>
          <span>
            Use React forms to{' '}
            <span className="text-amber-300 font-medium">
              create and update rows
            </span>{' '}
            via FastAPI endpoints, with simple validation and error
            feedback surfaced in the UI.
          </span>
        </li>
        <li className="flex gap-2">
          <span className="mt-[3px] text-[10px] text-cyan-300">▸</span>
          <span>
            Keep client state in sync with the server by refreshing lists
            after successful mutations so the tables always reflect the
            latest database state.
          </span>
        </li>
      </ul>
    </section>
  )
}

function FlightOperationsBoard() {
  return (
    <section className="space-y-3">
      <SectionHeading>Flight Operations Board</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        CRUD flows are framed as an airport operations board, where each
        flight represents a{' '}
        <span className="text-cyan-300 font-medium">
          Create, Read, Update, or Delete
        </span>{' '}
        action against the database.
      </p>

      <div className="grid gap-3 text-[13px] text-neutral-200 sm:grid-cols-2">
        {FLIGHT_OPERATIONS.map((flight, i) => {
          const statusClass =
            flight.status === 'Boarding'
              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/50'
              : flight.status === 'Landed'
              ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
              : flight.status === 'Gate Change'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/50'
              : 'bg-red-500/20 text-red-200 border border-red-400/50'

          const typeClass =
            flight.type === 'Write'
              ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40'
              : flight.type === 'Read'
              ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/40'
              : flight.type === 'Update'
              ? 'bg-amber-500/20 text-amber-200 border border-amber-400/40'
              : 'bg-red-500/20 text-red-200 border border-red-400/40'

          return (
            <div
              key={i}
              className="rounded-lg border border-white/10 bg-white/[0.02] p-3 space-y-2"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[15px] font-semibold text-neutral-50">
                    {flight.code}
                  </span>
                  <span className="text-[12px] text-neutral-400">
                    {flight.route}
                  </span>
                </div>
                <span
                  className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold ${statusClass}`}
                >
                  {flight.status}
                </span>
              </div>
              <div className="flex items-center gap-2 text-[12px] text-neutral-300">
                <span
                  className={`rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wide ${typeClass}`}
                >
                  {flight.type}
                </span>
                <span>{flight.detail}</span>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

function RequestLifecycleSection() {
  return (
    <section className="space-y-3">
      <SectionHeading>Request Lifecycle</SectionHeading>
      <p className="text-[15px] text-neutral-200">
        A typical request flows from the browser through FastAPI and back
        again as JSON, touching each layer of the stack along the way.
      </p>

      <div className="flex flex-col gap-3 md:flex-row md:items-stretch md:gap-4">
        {REQUEST_FLOW.map((step, i) => (
          <div
            key={i}
            className="flex-1 rounded-lg border border-white/10 bg-black/30 p-3 text-neutral-200 space-y-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-cyan-500/80 text-[10px] font-semibold text-black shadow-[0_0_8px_rgba(34,211,238,0.8)]">
                {step.step}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-300">
                {step.title}
              </span>
            </div>
            <p className="text-[13px] text-neutral-300 leading-relaxed">
              {step.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function DatabaseDesignSection({ shots }) {
  return (
    <section className="space-y-3">
      <SectionHeading>Database Design</SectionHeading>

      <p className="text-[15px] text-neutral-200 leading-relaxed">
        The airport domain is modeled using a{' '}
        <span className="text-emerald-300 font-medium">12-table relational schema</span>
        {' '}covering airlines, flights, passengers, tickets, terminals, gates, luggage, and users.
        The ERD below illustrates the core relationships that drive the project’s CRUD operations.
      </p>

      {/* ERD Shot (with spacing) */}
      <div className="mt-3 max-w-5xl">
        {shots.map((s, i) => (
          <Shot key={i} src={s.src} caption={s.caption} />
        ))}
      </div>
    </section>
  )
}

function CodeSnippetSection({ snippet }) {
  return (
    <section className="space-y-2">
      <SectionHeading>Example FastAPI Endpoint</SectionHeading>
      <p className="text-[15px] text-neutral-400">
        The snippet below shows the{' '}
        <span className="text-cyan-300 font-medium">
          flight search endpoint
        </span>{' '}
        in the{' '}
        <span className="text-purple-300 font-medium">
          <code>flights</code> router
        </span>
        , which joins optional query parameters like{' '}
        <span className="text-emerald-300 font-medium">
          arrival_city
        </span>
        ,{' '}
        <span className="text-emerald-300 font-medium">
          depart_city
        </span>
        ,{' '}
        <span className="text-emerald-300 font-medium">
          airline_name
        </span>
        , and{' '}
        <span className="text-emerald-300 font-medium">date</span> into a
        parameterized SQL query and returns JSON results.
      </p>
      <CodeBlock
        lang={snippet.lang || 'python'}
        code={snippet.code || ''}
        filename={snippet.filename || 'routes/flights.py'}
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
