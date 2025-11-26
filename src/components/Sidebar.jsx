import { useMemo, useState } from 'react'
import Fuse from 'fuse.js'
import { useVS } from '../data/store'
import { iconForFile } from '../data/icons'

function buildTree(files) {
  const root = {}

  for (const file of files) {
    const parts = file.path.split('/')
    let node = root

    parts.forEach((part, index) => {
      const isFile = index === parts.length - 1

      if (isFile) {
        node[part] = { __file: file }
      } else {
        node[part] = node[part] || {}
        node = node[part]
      }
    })
  }

  return root
}

function ExplorerTree({ node, prefix = [], onOpen, expanded, setExpanded }) {
  return (
    <div>
      {Object.entries(node).map(([name, value]) => {
        const path = [...prefix, name].join('/')
        const isFile = !!value.__file

        if (!isFile) {
          const isOpen = expanded[path] ?? true

          return (
            <div key={path}>
              <div
                className="file-item"
                onClick={() =>
                  setExpanded({ ...expanded, [path]: !isOpen })
                }
              >
                <span
                  className={
                    'codicon ' +
                    (isOpen
                      ? 'codicon-chevron-down'
                      : 'codicon-chevron-right')
                  }
                />
                <span className="codicon codicon-folder" />
                <span className="truncate">{name}</span>
              </div>

              {isOpen && (
                <div className="ml-4">
                  <ExplorerTree
                    node={value}
                    prefix={[...prefix, name]}
                    onOpen={onOpen}
                    expanded={expanded}
                    setExpanded={setExpanded}
                  />
                </div>
              )}
            </div>
          )
        }

        const file = value.__file

        return (
          <div
            key={path}
            className="file-item"
            onClick={() => onOpen(file.path)}
          >
            <span
              className={`codicon ${iconForFile(file)}`}
            />
            <span className="truncate">{name}</span>
          </div>
        )
      })}
    </div>
  )
}

function SearchSidebar({ files, openFile }) {
  const [query, setQuery] = useState('')

  const fuse = useMemo(
    () =>
      new Fuse(files, {
        keys: ['path', 'content'],
        threshold: 0.3,
      }),
    [files]
  )

  const results = useMemo(
    () => (query ? fuse.search(query).map((r) => r.item) : files),
    [query, fuse, files]
  )

  return (
    <aside className="sidebar pane">
      <div className="explorer-title">Search</div>
      <div className="p-3 space-y-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search..."
          className="input-like w-full"
        />

        <div className="max-h-[calc(100vh-200px)] overflow-auto pr-1">
          {results.map((file) => (
            <div
              key={file.path}
              className="file-item"
              onClick={() => openFile(file.path)}
            >
              <span
                className={`codicon ${iconForFile(file)}`}
              />
              <span className="truncate">{file.path}</span>
            </div>
          ))}

          {results.length === 0 && (
            <div className="px-3 py-2 text-sm text-neutral-400">
              No matches.
            </div>
          )}
        </div>
      </div>
    </aside>
  )
}

function ExplorerSidebar({ files, openFile }) {
  const [expanded, setExpanded] = useState({})
  const tree = useMemo(() => buildTree(files), [files])

  return (
    <aside className="sidebar pane">
      <div className="explorer-title">Explorer</div>
      <div className="max-h-[calc(100vh-90px)] overflow-auto py-1">
        <ExplorerTree
          node={tree}
          onOpen={openFile}
          expanded={expanded}
          setExpanded={setExpanded}
        />
      </div>
    </aside>
  )
}

export default function Sidebar({ section }) {
  const { files, openFile } = useVS()

  if (section === 'search') {
    return <SearchSidebar files={files} openFile={openFile} />
  }

  return <ExplorerSidebar files={files} openFile={openFile} />
}
