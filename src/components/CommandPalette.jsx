import { useEffect, useMemo, useRef, useState } from 'react'
import Fuse from 'fuse.js'
import { useVS } from '../data/store'
import { iconForFile } from '../data/icons'

export default function CommandPalette() {
  const { paletteOpen, setPaletteOpen, files, openFile } = useVS()
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef(null)

  // Fuzzy search index over file path + content
  const fuse = useMemo(
    () =>
      new Fuse(files, {
        keys: ['path', 'content'],
        threshold: 0.3,
      }),
    [files]
  )

  // Filtered results for current query
  const items = useMemo(
    () => (query ? fuse.search(query).map((r) => r.item) : files),
    [query, fuse, files]
  )

  // Reset selection when palette opens or query changes
  useEffect(() => {
    if (paletteOpen) setSelectedIndex(0)
  }, [query, paletteOpen])

  // Focus input when opening; clear query when closing
  useEffect(() => {
    if (paletteOpen) {
      if (inputRef.current) {
        inputRef.current.focus()
        inputRef.current.select()
      }
    } else {
      setQuery('')
    }
  }, [paletteOpen])

  // Global keyboard shortcuts: open, navigate, confirm, close
  useEffect(() => {
    const onKey = (e) => {
      const meta = e.ctrlKey || e.metaKey
      const key = e.key.toLowerCase()

      // Ctrl/Cmd + P opens the palette
      if (meta && key === 'p') {
        e.preventDefault()
        setPaletteOpen(true)
        return
      }

      if (!paletteOpen) return

      if (e.key === 'Escape') {
        e.preventDefault()
        setPaletteOpen(false)
        return
      }

      if (e.key === 'ArrowDown') {
        e.preventDefault()
        if (items.length === 0) return
        setSelectedIndex((i) => (i + 1) % items.length)
        return
      }

      if (e.key === 'ArrowUp') {
        e.preventDefault()
        if (items.length === 0) return
        setSelectedIndex((i) => (i - 1 + items.length) % items.length)
        return
      }

      if (e.key === 'Enter') {
        if (items.length === 0) return
        e.preventDefault()
        const target = items[selectedIndex] || items[0]
        openFile(target.path)
        setPaletteOpen(false)
      }
    }

    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paletteOpen, items, selectedIndex, openFile, setPaletteOpen])

  if (!paletteOpen) return null

  return (
    // Backdrop closes the palette when clicked
    <div
      className="fixed inset-0 z-40 bg-black/40 flex items-start justify-center pt-24"
      onClick={() => setPaletteOpen(false)}
    >
      {/* Clicks inside the panel are ignored by the backdrop */}
      <div
        className="bg-vsc-editor border border-vsc-border rounded-md shadow-xl w-full max-w-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-3 py-2 border-b border-vsc-border">
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to fuzzy-find a file…"
            className="input-like w-full"
          />
        </div>

        <div className="max-h-[50vh] overflow-auto">
          {items.map((f, idx) => {
            const isActive = idx === selectedIndex
            const iconClass = iconForFile(f)

            return (
              <div
                key={f.path}
                className={
                  'file-item ' + (isActive ? 'bg-white/10' : '')
                }
                onClick={() => {
                  openFile(f.path)
                  setPaletteOpen(false)
                }}
              >
                <span className={iconClass} />
                <span className="truncate">{f.path}</span>
              </div>
            )
          })}

          {items.length === 0 && (
            <div className="px-3 py-4 text-sm text-neutral-400">
              No matches.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
