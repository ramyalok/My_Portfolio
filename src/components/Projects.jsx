import { useEffect, useState } from 'react'
import { ExternalLink, Github, X } from 'lucide-react'
import Section from './Section.jsx'
import { projects } from '../data/portfolio.js'

function LinkBtn({ href, Icon, children }) {
  return href
    ? <a href={href} target="_blank" rel="noreferrer" className="btn-ghost" onClick={(e) => e.stopPropagation()}><Icon size={15} />{children}</a>
    : <span className="btn-ghost cursor-not-allowed opacity-50" aria-disabled="true"><Icon size={15} />{children}</span>
}
function Modal({ p, onClose }) {
  useEffect(() => {
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4" onClick={onClose} role="dialog" aria-modal="true" aria-label={p.title}>
      <div className="glass max-h-[90vh] w-full max-w-xl overflow-y-auto !bg-bg p-6" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-semibold">{p.title}</h3>
          <button onClick={onClose} aria-label="Close" className="btn-ghost !p-2"><X size={16} /></button>
        </div>
        <p className="mt-3 text-muted">{p.summary}</p>
        <h4 className="mt-5 text-sm font-medium">Features</h4>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-muted">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <ul className="mt-5 flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="badge text-sm sm:text-base">{t}</li>)}</ul>
        <div className="mt-6 flex gap-3"><LinkBtn href={p.github} Icon={Github}>GitHub</LinkBtn><LinkBtn href={p.demo} Icon={ExternalLink}>Live Demo</LinkBtn></div>
      </div>
    </div>
  )
}
export default function Projects() {
  const [sel, setSel] = useState(null)
  return (
    <Section id="projects" title="Projects">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => (
          <article
            key={p.title}
            className="glass cursor-pointer overflow-hidden transition hover:border-accent"
            onClick={() => setSel(p)}
          >
            <div className="grid aspect-video place-items-center bg-gradient-to-br from-accent/20 to-violet/20">
              {p.image ? (
                <img
                  src={p.image}
                  alt={`${p.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              ) : (
                <span className="text-sm text-muted">
                  Add screenshot in projects data
                </span>
              )}
            </div>
            <div className="p-5">
              <h3 className="font-semibold">
                <button className="text-left" onClick={() => setSel(p)}>
                  {p.title}
                </button>
              </h3>
              <p className="mt-2 text-sm text-muted">{p.summary}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {p.tech.slice(0, 5).map((t) => (
                  <li key={t} className="badge text-sm sm:text-base">
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex gap-3">
                <LinkBtn href={p.github} Icon={Github}>
                  GitHub
                </LinkBtn>
                <LinkBtn href={p.demo} Icon={ExternalLink}>
                  Live Demo
                </LinkBtn>
              </div>
            </div>
          </article>
        ))}
      </div>
      {sel && <Modal p={sel} onClose={() => setSel(null)} />}
    </Section>
  );
}
