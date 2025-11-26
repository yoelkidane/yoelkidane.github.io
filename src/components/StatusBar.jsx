import { useVS } from '../data/store'

const LANGUAGE_LABELS = {
  md: 'Markdown',
  pdf: 'PDF',
  json: 'JSON',
  sh: 'Shell Script',
}

function getLanguageLabel(path) {
  if (!path) return 'Plain Text'

  const fileName = path.split('/').pop() || ''
  const ext = fileName.includes('.')
    ? fileName.split('.').pop().toLowerCase()
    : ''

  return LANGUAGE_LABELS[ext] || 'Project Overview'
}

export default function StatusBar() {
  const { activePath } = useVS()

  const fileName = activePath ? activePath.split('/').pop() : 'No file'
  const language = getLanguageLabel(activePath)

  return (
    <footer className="statusbar">
      {/* Left side – git / problems / file */}
      <div className="flex items-center gap-3 overflow-hidden text-[11px]">
        {/* Git branch */}
        <button className="flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-source-control text-[14px]" />
          <span className="opacity-90">main</span>
        </button>

        {/* Problems: errors / warnings */}
        <div className="flex items-center gap-2">
          <button className="flex items-center gap-1 px-1 rounded hover:bg-white/5">
            <span className="codicon codicon-error text-[13px] text-red-400" />
            <span>0</span>
          </button>
          <button className="flex items-center gap-1 px-1 rounded hover:bg-white/5">
            <span className="codicon codicon-warning text-[13px] text-amber-300" />
            <span>0</span>
          </button>
        </div>

        {/* Current file name */}
        <span className="hidden sm:inline-flex items-center gap-1 px-1 rounded">
          <span className="codicon codicon-file-text text-[13px]" />
          <span className="truncate max-w-[180px] opacity-80">
            {fileName}
          </span>
        </span>
      </div>

      {/* Right side – position, encoding, language */}
      <div className="flex items-center gap-3 text-[11px]">
        {/* Cursor position */}
        <span className="flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-selection text-[13px]" />
          <span>Ln 1, Col 1</span>
        </span>

        {/* Spaces */}
        <span className="hidden sm:flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-whitespace text-[13px]" />
          <span>Spaces: 2</span>
        </span>

        {/* Encoding */}
        <span className="hidden sm:flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-encoding text-[13px]" />
          <span>UTF-8</span>
        </span>

        {/* EOL */}
        <span className="hidden sm:flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-symbol-keyword text-[13px]" />
          <span>LF</span>
        </span>

        {/* Language mode */}
        <span className="flex items-center gap-1 px-1 rounded hover:bg-white/5">
          <span className="codicon codicon-symbol-variable text-[13px]" />
          <span>{language}</span>
        </span>
      </div>
    </footer>
  )
}
