import { useVS } from '../data/store'

const GITHUB_PANEL_PATH = 'GitHub'

function Icon({ label, children, onClick, active = false }) {
  return (
    <button
      title={label}
      onClick={onClick}
      className={`
        relative
        w-14 h-14
        flex items-center justify-center
        rounded
        ${active
          ? 'text-white bg-white/10'
          : 'text-neutral-400 hover:text-white hover:bg-white/5'}
      `}
    >
      {active && (
        <span
          className="absolute left-0 h-10 w-[3px] rounded-r bg-[#007acc]"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  )
}

export default function ActivityBar({
  setSection,
  section,
  sidebarVisible,
  toggleSidebar,
}) {
  const vs = useVS()
  const { activePath, paletteOpen } = vs

  const isGithubActive  = activePath === GITHUB_PANEL_PATH
  const isContactActive = activePath === 'yoels-portfolio/contact-me.sh'
  const isSearchActive  = paletteOpen
  const isExplorerActive =
    sidebarVisible && !isGithubActive && !isContactActive && !isSearchActive

  // size to use for all activity bar icons (px)
  const ICON_SIZE = 26

  return (
    <aside className="activitybar select-none flex flex-col items-center py-2">
      {/* explorer / search / github / contact */}
      <div className="flex flex-col items-center gap-2">
        <Icon
          label="Explorer"
          onClick={() => {
            setSection('explorer')
            toggleSidebar()
          }}
          active={isExplorerActive}
        >
          <span
            className="codicon codicon-files"
            style={{ fontSize: ICON_SIZE }}
          />
        </Icon>

        <Icon
          label="Search"
          onClick={() => vs.setPaletteOpen(true)}
          active={isSearchActive}
        >
          <span
            className="codicon codicon-search"
            style={{ fontSize: ICON_SIZE }}
          />
        </Icon>

        <Icon
          label="GitHub"
          onClick={() => vs.openSpecial(GITHUB_PANEL_PATH)}
          active={isGithubActive}
        >
          <span
            className="codicon codicon-mark-github"
            style={{ fontSize: ICON_SIZE }}
          />
        </Icon>

        <Icon
          label="Contact"
          onClick={() => vs.openFile('yoels-portfolio/contact-me.sh')}
          active={isContactActive}
        >
          <span
            className="codicon codicon-comment-discussion"
            style={{ fontSize: ICON_SIZE }}
          />
        </Icon>
      </div>

      {/* hint in bar */}
      <div className="mt-auto mb-1 text-[10px] text-neutral-400 text-center opacity-60">
        <button
          onClick={() => vs.setPaletteOpen(true)}
          className="underline hover:opacity-100"
        >
          ⌘P
        </button>
      </div>
    </aside>
  )
}
