import Reveal from './Reveal.jsx'
export default function Section({ id, title, children }) {
  return (
    <section id={id} className="mx-auto max-w-6xl px-5 py-20">
      <Reveal><h2 className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2></Reveal>
      <Reveal>{children}</Reveal>
    </section>
  )
}
