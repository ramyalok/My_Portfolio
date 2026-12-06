import { nav, profile, social } from '../data/portfolio.js'
export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-10 text-sm text-muted">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 md:flex-row md:justify-between">
        <div><p className="font-semibold text-fg">{profile.name}</p><p>{profile.title}</p></div>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">{nav.map((n) => <li key={n}><a className="hover:text-fg" href={`#${n.toLowerCase()}`}>{n}</a></li>)}</ul>
        <ul className="flex gap-5">
          {social.github && <li><a className="hover:text-fg" href={social.github}>GitHub</a></li>}
          {social.linkedin && <li><a className="hover:text-fg" href={social.linkedin}>LinkedIn</a></li>}
          <li><a className="hover:text-fg" href={`mailto:${profile.email}`}>Email</a></li>
        </ul>
      </div>
      <p className="mx-auto mt-8 max-w-6xl">© {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}
