const TITLE = 'Work Experience'

const TOYOTA_STACK = [
  'GitHub Actions',
  'DevOps',
  'CI/CD',
  'AWS WAF',
  'AEM / AEMaaCS',
  'QA Testing',
  'Jira',
  'Confluence',
  'Scrum',
]

const OUTAMATION_STACK = [
  'Python',
  'PyMuPDF',
  'Surya OCR',
  'LlamaIndex',
  'RAG',
  'NLP',
  'BM25',
]

export default function ExperiencePage({ file }) {
  return (
    <div className="max-w-5xl mx-auto space-y-4">
      <HeaderSection title={TITLE} />
      <TimelineSection />
    </div>
  )
}

/* Subcomponents */

function HeaderSection({ title }) {
  return (
    <section className="space-y-1">
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-50">
        {title}
      </h1>
    </section>
  )
}

function TimelineSection() {
  return (
    <section className="space-y-3">
      <h2 className="text-[17px] font-semibold uppercase tracking-[0.1em] text-neutral-400">
        Timeline
      </h2>

      <div className="relative ml-1 border-l border-neutral-800 pl-6 space-y-2">
        <ToyotaExperience />
        <OutamationExperience />
      </div>
    </section>
  )
}

function ToyotaExperience() {
  return (
    <article className="relative">
      {/* timeline dot */}
      <span className="absolute -left-[7px] top-6 inline-flex h-3.5 w-3.5 rounded-full border border-blue-300 bg-blue-500/70 shadow shadow-blue-500/40" />

      {/* card */}
      <div className="rounded-md border border-neutral-800 bg-neutral-900/70 p-4 shadow-sm shadow-black/30">
        <header className="mb-3 flex flex-col gap-1 text-[14px] text-neutral-200">
          <p className="font-semibold text-neutral-50">
            Toyota Motor North America
          </p>
          <p className="text-[13.5px] text-blue-200">
            Software Engineer Co-op
          </p>
          <div className="flex flex-wrap gap-3 text-[12.5px] text-neutral-400">
            <span>May 2025 - Aug 2025</span>
            <span>Plano, TX</span>
          </div>
        </header>

        {/* Written */}
        <div className="space-y-2 text-[14px] leading-[1.5] text-neutral-200">
          <p>
            During my co-op at Toyota, I created a workflow that controls asset
            visibility across Toyota and Lexus websites. What once took{' '}
            <span className="font-medium text-cyan-300">
              two developers an hour
            </span>{' '}
            of manual work now runs as a fully automated{' '}
            <span className="font-medium text-emerald-300">
              GitHub Actions pipeline
            </span>{' '}
            in{' '}
            <span className="font-medium text-cyan-300">
              under 15 seconds
            </span>
            .
          </p>

          <p>
            I helped lead Toyota&apos;s cloud migration from AEM to{' '}
            <span className="font-medium text-emerald-300">
              AEM as a Cloud Service
            </span>
            , coordinating timelines, goals, and blockers across{' '}
            <span className="font-medium text-cyan-300">20+ teams</span>. I also
            served as the{' '}
            <span className="font-medium text-emerald-300">
              Scrum Master
            </span>{' '}
            for the migration program, gathering updates, aligning priorities,
            and keeping the development, DevOps, and support teams in sync.
          </p>

          <p>
            On the product side, I resolved{' '}
            <span className="font-medium text-cyan-300">
              15+ critical QA issues
            </span>{' '}
            during a major redesign of Toyota&apos;s{' '}
            <span className="font-medium text-blue-200">
              largest customer-facing platform
            </span>
            . I reproduced failures, traced root causes, and worked with
            application teams to quickly ship reliable fixes.
          </p>
        </div>

        {/* Stack badges */}
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          {TOYOTA_STACK.map((item) => (
            <span
              key={item}
              className="rounded-full border border-blue-500/40 bg-blue-500/10 px-2.5 py-1 text-blue-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}

function OutamationExperience() {
  return (
    <article className="relative">
      {/* timeline dot */}
      <span className="absolute -left-[7px] top-6 inline-flex h-3.5 w-3.5 rounded-full border border-purple-300 bg-purple-500/70 shadow shadow-purple-500/40" />

      {/* card */}
      <div className="rounded-md border border-neutral-800 bg-neutral-900/70 p-4 shadow-sm shadow-black/30">
        <header className="mb-3 flex flex-col gap-1 text-[14px] text-neutral-200">
          <p className="font-semibold text-neutral-50">
            Outamation
          </p>
          <p className="text-[13.5px] text-purple-200">
            AI Workflow Automation Extern
          </p>
          <div className="flex flex-wrap gap-3 text-[12.5px] text-neutral-400">
            <span>March 2025 - May 2025</span>
            <span>Remote</span>
          </div>
        </header>

        {/* Written */}
        <div className="space-y-2 text-[14px] leading-[1.5] text-neutral-200">
          <p>
            At Outamation, I built AI workflows that turned messy mortgage PDFs into
            structured and reliable data. I designed a{' '}
            <span className="font-medium text-emerald-300">RAG pipeline</span> with{' '}
            <span className="font-medium text-emerald-300">LlamaIndex</span> that
            combined{' '}
            <span className="font-medium text-cyan-300">
              MiniLM embeddings
            </span>
            ,{' '}
            <span className="font-medium text-cyan-300">
              BM25 keyword search
            </span>
            , and a{' '}
            <span className="font-medium text-cyan-300">
              cross encoder reranker
            </span>
            . This improved document query accuracy by{' '}
            <span className="font-medium text-cyan-300">
              {' '}
              nearly 30 percent
            </span>{' '}
            and helped the system handle both native and scanned files
            consistently.
          </p>

          <p>
            I improved text extraction using{' '}
            <span className="font-medium text-emerald-300">PyMuPDF</span> and{' '}
            <span className="font-medium text-emerald-300">Surya OCR</span>, pushing
            capture accuracy to{' '}
            <span className="font-medium text-cyan-300">
              90 percent or better
            </span>
            . I also created validation tests that reduced field level extraction
            errors by{' '}
            <span className="font-medium text-emerald-300"> 40 percent</span>.
          </p>
        </div>

        {/* Stack badges */}
        <div className="mt-3 flex flex-wrap gap-2 text-[11px]">
          {OUTAMATION_STACK.map((item) => (
            <span
              key={item}
              className="rounded-full border border-purple-500/40 bg-purple-500/10 px-2.5 py-1 text-purple-100"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
