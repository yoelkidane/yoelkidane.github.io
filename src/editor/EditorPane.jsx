// src/components/EditorPane.jsx
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { useVS } from '../data/store'

import GithubPanel from '../components/GithubPanel'
import ContactPanel from '../components/ContactPanel'
import AboutPage from '../components/AboutPage'
import ResumePage from '../components/ResumePage'
import WikiLinkPage from '../components/WikiLinkPage'
import RLAgentPage from '../components/RLAgentPage'
import VSPortfolioPage from '../components/VSPortfolioPage'
import AirportSimulatorPage from '../components/AirportSimulatorPage'
import SentenceBuilderPage from '../components/SentenceBuilderPage'
import FrontierBrainPage from '../components/FrontierBrainPage'
import LePredictPage from '../components/LePredictPage'
import ExperiencePage from '../components/ExperiencePage'

const GITHUB_PANEL_PATH = 'GitHub'      // must match ActivityBar label
const CONTACT_PANEL_PATH = 'Contact Me' // must match ActivityBar label

// Maps page templates to their React components
const TEMPLATE_COMPONENTS = {
  about: AboutPage,
  resume: ResumePage,
  wikilink: WikiLinkPage,
  rlagent: RLAgentPage,
  vsportfolio: VSPortfolioPage,
  airport: AirportSimulatorPage,
  sentencebuilder: SentenceBuilderPage,
  frontierbrain: FrontierBrainPage,
  lepredict: LePredictPage,
  contactme: ContactPanel,
  experience: ExperiencePage,
}

function MarkdownView({ file }) {
  return (
    <div className="editor-markdown prose prose-invert max-w-none">
      <ReactMarkdown
        components={{
          code({ node, inline, className, children, ...props }) {
            const match = /language-(\w+)/.exec(className || '')

            if (!inline && match) {
              return (
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  showLineNumbers
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              )
            }

            return (
              <code className={className} {...props}>
                {children}
              </code>
            )
          },
        }}
      >
        {file.content}
      </ReactMarkdown>
    </div>
  )
}

function CodeView({ file }) {
  return (
    <div className="prose prose-invert max-w-none">
      <SyntaxHighlighter
        language={file.lang || 'tsx'}
        style={vscDarkPlus}
        customStyle={{
          margin: 0,
          background: 'transparent',
          fontSize: 13,
          padding: 16,
        }}
        showLineNumbers
      >
        {file.content}
      </SyntaxHighlighter>
    </div>
  )
}

function AssetView({ file }) {
  const label = file.path.split('/').pop()

  return (
    <div className="p-6">
      <a
        href={file.href}
        className="underline text-blue-400"
        target="_blank"
        rel="noreferrer"
      >
        Open {label}
      </a>
    </div>
  )
}

export default function EditorPane() {
  const { files, activePath } = useVS()
  const file = files.find((f) => f.path === activePath) || null

  // Special virtual tabs (not backed by FILES entries)
  if (activePath === GITHUB_PANEL_PATH) {
    return (
      <div className="h-full overflow-auto">
        <GithubPanel username="yoelkidane" />
      </div>
    )
  }

  if (activePath === CONTACT_PANEL_PATH) {
    return (
      <div className="h-full overflow-auto">
        <ContactPanel />
      </div>
    )
  }

  const isPage = file && file.kind === 'page'
  const PageComponent =
    isPage && file.template
      ? TEMPLATE_COMPONENTS[file.template]
      : null

  return (
    <div className="h-full overflow-auto p-4 md:p-6">
      {!file && (
        <div className="text-neutral-400 text-sm">
          Open a file from the Explorer or press <kbd>Ctrl</kbd>+
          <kbd>P</kbd> to search.
        </div>
      )}

      {/* Template-aware pages */}
      {isPage && PageComponent && <PageComponent file={file} />}

      {/* Markdown files */}
      {file && file.kind === 'md' && <MarkdownView file={file} />}

      {/* Code files */}
      {file && file.kind === 'code' && <CodeView file={file} />}

      {/* Binary / asset files */}
      {file && file.kind === 'asset' && <AssetView file={file} />}
    </div>
  )
}
