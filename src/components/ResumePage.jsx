export default function ResumePage({ file }) {
  const name = file?.name || 'Yoel Kidane'
  const href = file?.href || '/yoel_kidane_resume.pdf'
  const subtitle =
    'CS @ The University of Texas at Dallas • MLT • NSBE • ColorStack'
  const hasPdf = !!href

  return (
    <div className="h-full max-w-5xl mx-auto flex flex-col gap-4">
      <ResumeHeader name={name} subtitle={subtitle} href={href} hasPdf={hasPdf} />

      <div className="h-px bg-gradient-to-r from-cyan-500/60 via-purple-500/40 to-transparent" />

      <ResumePreview href={href} hasPdf={hasPdf} />

      {/* Small note */}
      {hasPdf && <PreviewNote />}
    </div>
  )
}

/* Subcomponents */

function ResumeHeader({ name, subtitle, href, hasPdf }) {
  return (
    <header className="space-y-3">
      {/* name + subtitle */}
      <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h1 className="text-xl font-semibold tracking-tight">
            {name}
          </h1>
          <p className="text-xs text-neutral-300 max-w-xl">
            {subtitle}
          </p>
        </div>

        {/* download / open in new tab */}
        <div className="flex flex-wrap items-center gap-2">
          {hasPdf && (
            <>
              <a
                href={href}
                download
                className="inline-flex items-center gap-1 rounded-md border border-cyan-500/60 bg-cyan-500/15 px-3 py-1.5 text-xs font-medium text-cyan-100 hover:bg-cyan-500/25 transition-colors"
              >
                <span className="codicon codicon-cloud-download" />
                <span>Download PDF</span>
              </a>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-md border border-neutral-700 bg-neutral-900/80 px-3 py-1.5 text-xs font-medium text-neutral-100 hover:border-purple-400 hover:text-purple-200 transition-colors"
              >
                <span className="codicon codicon-open-preview" />
                <span>Open in new tab</span>
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

function ResumePreview({ href, hasPdf }) {
  return (
    <div className="flex-1 min-h-0">
      <div className="relative h-full min-h-[420px] rounded-md border border-neutral-800 bg-neutral-950/60 overflow-hidden">
        {hasPdf ? (
          <object
            data={`${href}#toolbar=0&navpanes=0&scrollbar=0`}
            type="application/pdf"
            className="w-full h-full"
          >
            {/* Fallback if embedded PDF fails */}
            <div className="p-4 text-xs text-neutral-300">
              Unable to display embedded PDF.{' '}
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="text-cyan-400 underline"
              >
                Open in new tab
              </a>
              .
            </div>
          </object>
        ) : (
          <div className="flex h-full items-center justify-center p-4 text-xs text-neutral-400">
            Add <code className="mx-1 text-neutral-200">href</code> to the
            resume file in <code>FILES.js</code> to show a PDF preview.
          </div>
        )}
      </div>
    </div>
  )
}

function PreviewNote() {
  return (
    <div className="rounded-md border border-neutral-800 bg-neutral-900/70 px-3 py-2 text-[11px] text-neutral-300">
      This view shows a PDF preview of my resume. Feel free to{' '}
      <span className="text-green-400">Download</span> or{' '}
      <span className="text-green-300">Open in new tab</span>.
    </div>
  )
}
