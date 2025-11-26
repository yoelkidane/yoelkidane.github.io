import { useVS } from '../data/store'
import { iconForFile } from '../data/icons'

const GITHUB_PANEL_PATH = 'GitHub'

export default function TabBar() {
  const { openTabs, activePath, setActive, closeTab, files } = useVS()

  return (
    <div className="tabs">
      {openTabs.map((t) => {
        const file = files.find((f) => f.path === t.path)
        const isActive = t.path === activePath

        // pick icon class
        let iconClass = 'codicon codicon-file'
        if (file) {
          iconClass = iconForFile(file)
        } else if (t.kind === 'special' && t.path === GITHUB_PANEL_PATH) {
          // for github panel
          iconClass = 'codicon codicon-mark-github'
        }

        // pick label to show
        const label =
          file?.tabLabel ||
          file?.title ||
          (file?.path ? file.path.split('/').slice(-1)[0] : t.path)

        return (
          <div
            key={t.path}
            className={`tab ${
              isActive ? 'tab-active with-bar' : 'tab-inactive'
            }`}
            onClick={() => setActive(t.path)}
          >
            <span className={`${iconClass} mr-2`} />
            <span className="truncate max-w-[140px]">{label}</span>

            <button
              className="ml-3 text-xs opacity-60 hover:opacity-100"
              onClick={(e) => {
                e.stopPropagation()
                closeTab(t.path)
              }}
            >
              ✕
            </button>
          </div>
        )
      })}

      {openTabs.length === 0 && (
        <div className="tab tab-inactive text-neutral-400">Welcome</div>
      )}
    </div>
  )
}
