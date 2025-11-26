import { useEffect, useState } from 'react'
import Titlebar from '../components/Titlebar'
import ActivityBar from '../components/ActivityBar'
import Sidebar from '../components/Sidebar'
import TabBar from '../components/TabBar'
import StatusBar from '../components/StatusBar'
import CommandPalette from '../components/CommandPalette'
import EditorPane from '../editor/EditorPane'
import { useVS } from '../data/store'
import { FILES } from '../data/files'

export default function App() {
  const { setFiles, openFile, cycleTab } = useVS()
  const [section, setSection] = useState('explorer')
  const [sidebarVisible, setSidebarVisible] = useState(true)

  // create file tree and open the README on first load
  useEffect(() => {
    setFiles(FILES)
    openFile('yoels-portfolio/README.md')
  }, [])

  // global keybindings: toggle sidebar (Ctrl/Cmd+B), cycle tabs (Ctrl+Q)
  useEffect(() => {
    function handleKeydown(e) {
      const isMac = navigator.platform.toUpperCase().includes('MAC')
      const modKey = isMac ? e.metaKey : e.ctrlKey
      const key = e.key.toLowerCase()

      if (modKey && key === 'b') {
        e.preventDefault()
        setSidebarVisible((v) => !v)
        return
      }

      if (modKey && key === 'q') {
        e.preventDefault()
        cycleTab(1)
      }
    }

    window.addEventListener('keydown', handleKeydown)
    return () => window.removeEventListener('keydown', handleKeydown)
  }, [cycleTab])

  const gridCols = sidebarVisible
    ? 'grid-cols-[70px_280px_1fr]'
    : 'grid-cols-[70px_1fr]'

  return (
    <div className="vscode-frame">
      <Titlebar />

      <div className={`grid ${gridCols} min-h-0`}>
        <ActivityBar
          section={section}
          setSection={setSection}
          sidebarVisible={sidebarVisible}
          toggleSidebar={() => setSidebarVisible((v) => !v)}
        />

        {sidebarVisible && <Sidebar section={section} />}

        <div className="pane">
          <TabBar />
          <EditorPane />
        </div>
      </div>

      <StatusBar />
      <CommandPalette />
    </div>
  )
}
