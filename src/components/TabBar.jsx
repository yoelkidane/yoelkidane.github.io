import { useVS } from '../data/store'
import { iconForFile } from '../data/icons'
import { useRef, useCallback, useEffect } from 'react'

const GITHUB_PANEL_PATH = 'GitHub'

export default function TabBar() {
  const { openTabs, activePath, setActive, closeTab, files } = useVS()

  const scrollRef = useRef(null)
  const activeTabRef = useRef(null)

  const handleWheel = useCallback((e) => {
    const el = scrollRef.current
    if (!el) return

    if (el.scrollWidth <= el.clientWidth) return

    if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
      e.preventDefault()
      el.scrollLeft += e.deltaY
    }
  }, [])

  useEffect(() => {
    const container = scrollRef.current
    const activeEl = activeTabRef.current
    if (!container || !activeEl) return

    const containerRect = container.getBoundingClientRect()
    const activeRect = activeEl.getBoundingClientRect()

    if (activeRect.left < containerRect.left) {
      const delta = containerRect.left - activeRect.left + 24
      container.scrollLeft -= delta
    } else if (activeRect.right > containerRect.right) {
      const delta = activeRect.right - containerRect.right + 24
      container.scrollLeft += delta
    }
  }, [activePath, openTabs.length])

  return (
    <div
      ref={scrollRef}
      onWheel={handleWheel}
      className="tabs"
    >
      {openTabs.map((t) => {
        const file = files.find((f) => f.path === t.path)
        const isActive = t.path === activePath

        let iconClass = 'codicon codicon-file'
        if (file) {
          iconClass = iconForFile(file)
        } else if (t.kind === 'special' && t.path === GITHUB_PANEL_PATH) {
          iconClass = 'codicon codicon-mark-github'
        }

        const label =
          file?.tabLabel ||
          file?.title ||
          (file?.path ? file.path.split('/').slice(-1)[0] : t.path)

        return (
          <div
            key={t.path}
            ref={isActive ? activeTabRef : null}
            className={`tab ${isActive ? 'tab-active with-bar' : 'tab-inactive'}`}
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
