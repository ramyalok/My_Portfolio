import { Award, Brain, GraduationCap } from 'lucide-react'
import Section from './Section.jsx'
import { ai, education, experience, highlights, skills } from '../data/portfolio.js'

export function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 text-muted">
          <p>I hold a Bachelor of Computer Applications (BCA) from Ethiraj College for Women, Chennai, where my interest in web development began. Since then I have built MERN Stack projects with React.js, Node.js, Express.js, and MongoDB, including authentication, CRUD operations, and REST API integration.</p>
          <p>I am also exploring AI-powered applications and enjoy learning new technologies. My goal is to grow into a skilled Full Stack Developer who builds scalable, useful products.</p>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {highlights.map((h) => <li key={h} className="glass p-4 text-sm font-medium">{h}</li>)}
        </ul>
      </div>
    </Section>
  )
}
export function Skills() {
  return (
    <Section id="skills" title="Technical Skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.group} className="glass p-5">
            <h3 className="mb-3 font-medium">{g.group}</h3>
            <ul className="flex flex-wrap gap-2">{g.items.map((i) => <li key={i} className="badge">{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
export function Experience() {
  return (
    <Section id="experience" title="Professional Experience">
      <ol className="relative ml-3 border-l border-line">
        {experience.map((e) => (
          <li key={e.role} className="pb-2 pl-8">
            <span className="absolute -left-[7px] mt-1.5 h-3.5 w-3.5 rounded-full bg-accent" aria-hidden />
            <h3 className="font-semibold">{e.role}</h3>
            <p className="mb-3 text-sm text-accent">{e.period}</p>
            <ul className="list-disc space-y-1.5 pl-5 text-muted">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}
      </ol>
    </Section>
  )
}
export function AISection() {
  return (
    <Section id="ai" title={ai.title}>
      <p className="max-w-3xl text-muted">{ai.text}</p>
      <ul className="mt-6 flex flex-wrap gap-3">
        {ai.learning.map((l) => <li key={l} className="glass flex items-center gap-2 px-4 py-2 text-sm"><Brain size={15} className="text-violet" />{l}</li>)}
      </ul>
      <p className="mt-6 text-sm text-muted">These are active learning areas. AI project showcase coming soon.</p>
    </Section>
  )
}
export function Education() {
  const { degree, certs } = education
  return (
    <Section id="education" title="Education & Certifications">
      <div className="grid gap-5 md:grid-cols-3">
        <div className="glass p-5">
          <GraduationCap className="mb-3 text-accent" />
          <h3 className="font-medium">{degree.name}</h3>
          <p className="text-sm text-muted">{degree.school}</p>
          <p className="mt-2 text-sm text-muted">{degree.period} · GPA {degree.gpa}</p>
        </div>
        {certs.map((c) => (
          <div key={c.name} className="glass flex flex-col p-5">
            <Award className="mb-3 text-violet" />
            <h3 className="font-medium">{c.name}</h3>
            <p className="text-sm text-muted">{c.issuer}</p>
            <p className="mt-2 text-sm text-muted">{c.period}</p>
            {c.url
              ? <a href={c.url} target="_blank" rel="noreferrer" className="btn-ghost mt-4 self-start">View certificate</a>
              : <span className="btn-ghost mt-4 cursor-not-allowed self-start opacity-50" aria-disabled="true">View certificate</span>}
          </div>
        ))}
      </div>
    </Section>
  )
}
