import { useEffect, useRef, useState, type FormEvent } from 'react'
import { experience, leetcodeStats, profile, projects, skills } from './data'

const commands = ['about', 'projects', 'skills', 'experience', 'leetcode', 'contact', 'theme', 'clear']

function run(command: string): string {
  switch (command) {
    case 'help': return `Commands: ${commands.join(', ')}`
    case 'about':
    case 'whoami': return `${profile.name}: ${profile.roles.join(' | ')}\n${profile.summary}`
    case 'projects': return projects.map((p) => `> ${p.title}: ${p.tagline}`).join('\n')
    case 'skills': return skills.map((g) => `${g.title}: ${g.items.join(', ')}`).join('\n')
    case 'experience': return experience.map((e) => `${e.period}  ${e.role}, ${e.company}`).join('\n')
    case 'leetcode': return `${leetcodeStats.total} solved (easy ${leetcodeStats.easy}, medium ${leetcodeStats.medium}, hard ${leetcodeStats.hard}), ${leetcodeStats.updated}`
    case 'contact': return `${profile.email}\n${profile.linkedin}\n${profile.github}\n${profile.instagram}`
    default: return `command not found: ${command}. Type "help".`
  }
}

export default function Terminal({ onToggleTheme }: { onToggleTheme: () => void }) {
  const [history, setHistory] = useState<{ command: string; output: string }[]>([])
  const [input, setInput] = useState('')
  const body = useRef<HTMLDivElement>(null)

  useEffect(() => { if (body.current) body.current.scrollTop = body.current.scrollHeight }, [history])

  function execute(raw: string) {
    const command = raw.trim().toLowerCase()
    if (!command) return
    if (command === 'clear') { setHistory([]); return }
    if (command === 'theme') onToggleTheme()
    setHistory((items) => [...items, { command, output: command === 'theme' ? 'Theme switched.' : run(command) }])
  }

  function submit(event: FormEvent) {
    event.preventDefault()
    execute(input)
    setInput('')
  }

  return <div className="terminal">
    <div className="terminal-bar"><span className="dots"><i /><i /><i /></span><span>prateek@portfolio: ~</span></div>
    <div className="terminal-body" ref={body} aria-live="polite">
      <p className="terminal-hint">Type "help" or pick a command below.</p>
      {history.map((item, i) => <div key={i}><p><span className="prompt">$</span> {item.command}</p><pre>{item.output}</pre></div>)}
      <form onSubmit={submit}><span className="prompt">$</span><input aria-label="Terminal command" value={input} onChange={(e) => setInput(e.target.value)} autoComplete="off" spellCheck={false} placeholder="help" /></form>
    </div>
    <div className="terminal-chips">{commands.map((c) => <button type="button" key={c} onClick={() => execute(c)}>{c}</button>)}</div>
  </div>
}
