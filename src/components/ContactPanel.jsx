import { useMemo, useState } from 'react'

const FORMSPREE_ID = 'xblwzwwn'
const endpoint = `https://formspree.io/f/${FORMSPREE_ID}`

function isEmail(s) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)
}

export default function ContactPanel() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const [err, setErr] = useState('')

  const isValid = useMemo(
    () => name.trim() && isEmail(email) && message.trim().length >= 10,
    [name, email, message]
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    setErr('')

    if (!isValid) {
      setErr('name, email, and a message (>= 10 chars) are required.')
      return
    }

    setBusy(true)
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name,
          email,
          message,
          _subject: 'Portfolio Contact',
          _gotcha: '',
        }),
      })

      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        throw new Error(data?.errors?.[0]?.message || 'submission failed')
      }

      setDone(true)
      setName('')
      setEmail('')
      setMessage('')
    } catch (e) {
      setErr(e.message || 'something went wrong. please try again.')
    } finally {
      setBusy(false)
    }
  }

  const handleReset = () => {
    setDone(false)
    setErr('')
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8 text-gray-100">
      <ContactHeader />
      <TerminalPanel
        name={name}
        email={email}
        message={message}
        busy={busy}
        done={done}
        err={err}
        isValid={isValid}
        onSubmit={handleSubmit}
        onReset={handleReset}
        onChangeName={setName}
        onChangeEmail={setEmail}
        onChangeMessage={setMessage}
      />
    </div>
  )
}

/* Subcomponents */

function ContactHeader() {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold text-neutral-50">
        Get in Touch!
      </h1>

      <p className="text-sm text-gray-200 max-w-5xl">
        Thanks for making it this far! If you&apos;d like to connect, discuss a
        project, or just say hi, feel free to drop me a message using the form
        below, send an email, or reach out via LinkedIn.
      </p>

      {/* Social/contact badges */}
      <div className="flex flex-wrap gap-2 mt-2">
        <a
          href="https://github.com/yoelkidane"
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-[#6e40c9] to-[#b35cff] text-white flex items-center gap-2 hover:opacity-90 transition"
        >
          <span className="codicon codicon-github-inverted text-sm" />
          <span>@yoelkidane</span>
        </a>
        <a
          href="https://www.linkedin.com/in/yoelkidane"
          target="_blank"
          rel="noreferrer"
          className="px-3 py-1.5 rounded-full text-xs font-medium bg-gradient-to-r from-[#0a66c2] to-[#33a0ff] text-white flex items-center gap-2 hover:opacity-90 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="opacity-90"
          >
            <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1 4.98 2.12 4.98 3.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.1c.5-1 1.8-2.2 3.7-2.2 4 0 4.8 2.6 4.8 6V24h-4v-7.7c0-1.8 0-4-2.5-4s-2.9 2-2.9 3.9V24h-4V8z" />
          </svg>
          <span>/yoelkidane</span>
        </a>
      </div>
    </section>
  )
}

function TerminalPanel(props) {
  const {
    name,
    email,
    message,
    busy,
    done,
    err,
    isValid,
    onSubmit,
    onReset,
    onChangeName,
    onChangeEmail,
    onChangeMessage,
  } = props

  return (
    <section className="rounded-md border border-[#2f2f2f] bg-[#181818] overflow-hidden">
      {/* Fake terminal box headings */}
      <div className="flex items-center gap-6 px-4 py-1.5 text-xs border-b border-[#2f2f2f]">
        <span className="text-gray-500">PROBLEMS</span>
        <span className="text-gray-500">OUTPUT</span>
        <span className="pb-[3px] border-b-2 border-[#007acc] text-gray-100">
          TERMINAL
        </span>
        <span className="text-gray-500">DEBUG CONSOLE</span>
        <span className="ml-auto text-gray-500 text-[10px]">powershell</span>
      </div>

      {/* Terminal body */}
      <div className="px-4 py-4 font-mono text-xs sm:text-sm space-y-4">
        {!done && (
          <>
            <div className="space-y-1">
              <p className="text-[#4fc1ff]">
                PS C:\portfolio\contact&gt; echo &quot;hi&quot;
              </p>
              <p className="text-gray-300">
                hey there! answer a few prompts to send me a message.
              </p>
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {/* Name */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#4fc1ff]">
                    PS C:\portfolio\contact&gt;
                  </span>
                  <span className="text-[#9cdcfe]">whoami</span>
                  <span className="text-gray-500"># your name</span>
                </div>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => onChangeName(e.target.value)}
                  className="mt-1 w-full bg-transparent border-b border-[#333] px-0 py-1.5 text-gray-100 outline-none focus:border-[#4fc1ff]"
                  placeholder="who are you?"
                />
              </div>

              {/* Email */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#4fc1ff]">
                    PS C:\portfolio\contact&gt;
                  </span>
                  <span className="text-[#9cdcfe]">cat</span>
                  <span className="text-[#ce9178]">email.txt</span>
                  <span className="text-gray-500">
                    # where I can reply
                  </span>
                </div>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => onChangeEmail(e.target.value)}
                  className="mt-1 w-full bg-transparent border-b border-[#333] px-0 py-1.5 text-gray-100 outline-none focus:border-[#4fc1ff]"
                  placeholder="your_email@domain.com"
                />
              </div>

              {/* Message */}
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[#4fc1ff]">
                    PS C:\portfolio\contact&gt;
                  </span>
                  <span className="text-[#9cdcfe]">cat</span>
                  <span className="text-[#ce9178]">message.md</span>
                </div>
                <textarea
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => onChangeMessage(e.target.value)}
                  className="mt-1 w-full bg-transparent border border-[#333] px-2 py-2 text-gray-100 outline-none resize-none focus:border-[#4fc1ff]"
                  placeholder="whats on your mind?"
                />
                <div className="text-[10px] text-gray-500">
                  {message.length}/1000 chars
                </div>
              </div>

              {/* Error output */}
              {err && (
                <div className="space-y-1">
                  <p className="text-[#4fc1ff]">
                    PS C:\portfolio\contact&gt; contact --send
                  </p>
                  <p className="text-[#f44747]">✖ {err}</p>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="submit"
                  disabled={!isValid || busy}
                  className={`inline-flex items-center gap-2 rounded-sm border border-[#3a3a3a] px-3 py-1.5 text-[11px] ${
                    !isValid || busy
                      ? 'opacity-50 cursor-not-allowed'
                      : 'hover:bg-white/5'
                  } transition-colors`}
                >
                  <span className="text-[#4fc1ff]">
                    PS C:\portfolio\contact&gt;
                  </span>
                  <span>
                    {busy ? 'contact --sending…' : 'contact --send'}
                  </span>
                </button>
              </div>
            </form>
          </>
        )}

        {done && (
          <div className="space-y-2">
            <p className="text-[#4fc1ff]">
              PS C:\portfolio\contact&gt; contact --send
            </p>
            <p className="text-[#b5cea8]">
              ✔ message sent successfully
            </p>
            <p className="text-gray-300 mt-3">
              thanks for reaching out! I&apos;ll get back to you soon.
            </p>
            <button
              onClick={onReset}
              className="mt-4 inline-flex items-center gap-2 rounded-sm border border-[#3a3a3a] px-3 py-1.5 text-[11px] hover:bg-white/5 transition-colors"
            >
              <span className="text-[#4fc1ff]">
                PS C:\portfolio\contact&gt;
              </span>
              <span>contact --new</span>
            </button>
          </div>
        )}

        <div className="pt-3 text-[10px] text-gray-500">
          # powered by Formspree
        </div>
      </div>
    </section>
  )
}
