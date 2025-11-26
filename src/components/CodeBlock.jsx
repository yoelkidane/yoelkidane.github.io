import {Prism as SyntaxHighlighter} from 'react-syntax-highlighter'
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism'
import { useState } from 'react'

export default function CodeBlock({ lang='tsx', code='', filename, highlight=[] }) {
  const [copied,setCopied] = useState(false)
  const onCopy = async () => {
    try { await navigator.clipboard.writeText(code); setCopied(true); setTimeout(()=>setCopied(false), 1200) } catch {}
  }
  return (
    <div className="group relative rounded-lg border border-white/10 bg-[#1e1e1e]">
      <div className="flex items-center justify-between border-b border-white/5 px-3 py-1.5 text-xs text-neutral-300">
        <span className="truncate">{filename || 'snippet'}</span>
        <button onClick={onCopy} className="rounded px-2 py-0.5 text-[11px] hover:bg-white/5">
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      <SyntaxHighlighter
        language={lang}
        style={vscDarkPlus}
        showLineNumbers
        wrapLines
        lineProps={(lineNumber)=> highlight.includes(lineNumber) ? {style:{background:'rgba(61,157,246,.12)'}} : {}}
        customStyle={{margin:0, background:'transparent', fontSize:13, padding:16}}
      >
        {code.trim()}
      </SyntaxHighlighter>
    </div>
  )
}
